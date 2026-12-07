import { ObjectId } from "mongodb";
import { db } from "@/lib/db";
import { getPropertyById } from "@/lib/properties";
import { paymentAmount, paymentLabel } from "@/lib/bookingOptions";
import { getStripe, toPoisha } from "@/lib/stripe";

// Server-only Stripe payment helpers.
// The customer types the card into Stripe's Payment Element on our own page
// (Stripe's secure fields, styled dark + gold). Card data never touches our server.

// Amount for an approved booking. Old bookings approved without one get it now.
async function bookingAmount(booking) {
  if (booking.amount) return booking.amount;
  const property = await getPropertyById(booking.property.id);
  if (!property) return 0;
  const amount = paymentAmount(booking.type, property.price, property.purpose);
  await db
    .collection("bookings")
    .updateOne({ _id: booking._id }, { $set: { amount, "property.purpose": property.purpose } });
  booking.property.purpose = property.purpose;
  return amount;
}

// Get (or reuse) the Stripe PaymentIntent for one approved booking of this user.
// Returns { ok, clientSecret, amount } for the payment form.
export async function getPaymentIntent(bookingId, user) {
  const stripe = getStripe();
  if (!stripe) return { ok: false, error: "Online payment is not set up yet. Please contact us." };
  if (!ObjectId.isValid(bookingId)) return { ok: false, error: "Request not found." };

  const _id = new ObjectId(bookingId);
  const bookings = db.collection("bookings");
  const booking = await bookings.findOne({ _id, "user.id": user.id });
  if (!booking) return { ok: false, error: "Request not found." };
  if (booking.status !== "approved")
    return { ok: false, error: "This request can't be paid right now." };

  const amount = await bookingAmount(booking);
  if (!amount) return { ok: false, error: "This request has no amount yet. Please contact us." };

  try {
    // Reuse the open intent so a page refresh doesn't make a new one
    if (booking.stripeIntentId) {
      const old = await stripe.paymentIntents.retrieve(booking.stripeIntentId);
      const open = ["requires_payment_method", "requires_confirmation", "requires_action"].includes(
        old.status,
      );
      if (open && old.amount === toPoisha(amount) && old.currency === "bdt") {
        return { ok: true, clientSecret: old.client_secret, amount };
      }
    }

    const intent = await stripe.paymentIntents.create({
      amount: toPoisha(amount),
      currency: "bdt",
      receipt_email: user.email,
      description: `${paymentLabel(booking.type, booking.property.purpose)} · ${booking.property.title}`,
      metadata: { bookingId, userId: user.id },
    });
    await bookings.updateOne(
      { _id },
      { $set: { stripeIntentId: intent.id, updatedAt: new Date() } },
    );
    return { ok: true, clientSecret: intent.client_secret, amount };
  } catch (error) {
    console.error("Stripe payment intent failed:", error.message);
    return { ok: false, error: "Could not start the payment. Please refresh and try again." };
  }
}

// Turns a succeeded PaymentIntent into a "paid" booking.
// Used by the payment page (after the form) and by the webhook. Safe to call twice.
export async function confirmStripePayment(intent) {
  if (intent?.status !== "succeeded")
    return { ok: false, error: "The payment is not finished yet." };

  const bookingId = intent.metadata?.bookingId;
  if (!bookingId || !ObjectId.isValid(bookingId)) return { ok: false, error: "Unknown booking." };

  const _id = new ObjectId(bookingId);
  const bookings = db.collection("bookings");
  const booking = await bookings.findOne({ _id });
  if (!booking) return { ok: false, error: "Booking not found." };
  if (booking.status === "paid") return { ok: true, already: true };

  // The money Stripe took must match the approved amount
  if (intent.currency !== "bdt" || intent.amount_received !== toPoisha(booking.amount)) {
    return { ok: false, error: "The paid amount does not match. Please contact us." };
  }

  // Stripe's own receipt link (nice to show the customer)
  let receiptUrl = null;
  try {
    const full = await getStripe().paymentIntents.retrieve(intent.id, {
      expand: ["latest_charge"],
    });
    receiptUrl = full.latest_charge?.receipt_url ?? null;
  } catch {
    // no receipt link is fine
  }

  const payment = {
    amount: booking.amount,
    method: "card",
    provider: "stripe",
    transactionId: intent.id,
    receiptUrl,
    paidAt: new Date(),
  };

  // Only an "approved" booking can become "paid" (stops double updates)
  await bookings.updateOne(
    { _id, status: "approved" },
    { $set: { status: "paid", payment, updatedAt: new Date() } },
  );

  // One row per payment, even if this runs twice
  await db.collection("payments").updateOne(
    { transactionId: intent.id },
    {
      $setOnInsert: {
        ...payment,
        bookingId,
        type: booking.type,
        property: booking.property,
        user: booking.user,
      },
    },
    { upsert: true },
  );

  return { ok: true };
}

// A refund made in Stripe: save how much went back, so revenue shows the real total
export async function recordRefund(charge) {
  if (!charge?.payment_intent) return;
  await db
    .collection("payments")
    .updateOne(
      { transactionId: charge.payment_intent },
      { $set: { refunded: charge.amount_refunded / 100 } },
    );
}
