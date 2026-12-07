import { db } from "@/lib/db";
import { toObjectId } from "@/lib/admin";
import { getStripe, isStripeTestMode } from "@/lib/stripe";

// Server-only data for the admin "Transactions" pages (call after requireAdmin()).
// One row in the "payments" collection = one transaction.

const iso = (date) => (date ? new Date(date).toISOString() : null);

// Mongo row -> plain object for the browser
function toTransaction({ _id, paidAt, ...rest }) {
  return { ...rest, id: String(_id), paidAt: iso(paidAt) };
}

// What we really kept from a payment: paid minus anything refunded in Stripe
export const netAmount = (t) => (t.amount || 0) - (t.refunded || 0);
const sum = (list) => list.reduce((total, t) => total + netAmount(t), 0);

// Every payment, newest first
export async function getTransactions() {
  const docs = await db.collection("payments").find().sort({ paidAt: -1 }).toArray();
  return docs.map(toTransaction);
}

// Totals for the cards on top of the list
export function getTransactionStats(list) {
  const total = sum(list);
  // "This month" in Bangladesh time, e.g. "2026-12"
  const month = (d) =>
    new Date(d).toLocaleDateString("en-CA", { timeZone: "Asia/Dhaka" }).slice(0, 7);
  const thisMonth = month(new Date());
  const monthList = list.filter((t) => t.paidAt && month(t.paidAt) === thisMonth);

  return {
    total,
    count: list.length,
    monthTotal: sum(monthList),
    monthCount: monthList.length,
    average: list.length ? Math.round(total / list.length) : 0,
    refunded: list.reduce((total, t) => total + (t.refunded || 0), 0),
    rent: sum(list.filter((t) => t.type === "rent")),
    buy: sum(list.filter((t) => t.type === "buy")),
    visit: sum(list.filter((t) => t.type === "visit")),
  };
}

// One payment with its booking and live details from Stripe (card, fee, refunds)
export async function getTransaction(id) {
  const _id = toObjectId(id);
  const doc = _id && (await db.collection("payments").findOne({ _id }));
  if (!doc) return null;

  const transaction = toTransaction(doc);

  // The request this payment belongs to
  const bookingId = toObjectId(doc.bookingId);
  const booking = bookingId && (await db.collection("bookings").findOne({ _id: bookingId }));
  transaction.booking = booking
    ? {
        id: String(booking._id),
        status: booking.status,
        phone: booking.phone,
        date: booking.date,
        time: booking.time,
        message: booking.message,
        reviewedBy: booking.reviewedBy?.name ?? null,
        createdAt: iso(booking.createdAt),
      }
    : null;

  transaction.stripe = await getStripeDetails(doc);

  // Keep our refund number in step with Stripe (in case a webhook was missed)
  const liveRefund = transaction.stripe?.refunded;
  if (liveRefund !== undefined && liveRefund !== (doc.refunded || 0)) {
    await db.collection("payments").updateOne({ _id }, { $set: { refunded: liveRefund } });
    transaction.refunded = liveRefund;
  }
  return transaction;
}

// Ask Stripe about the payment. Returns null if it isn't a Stripe payment or Stripe can't be reached.
async function getStripeDetails(doc) {
  const stripe = getStripe();
  if (doc.provider !== "stripe" || !stripe || !doc.transactionId?.startsWith("pi_")) return null;

  try {
    const intent = await stripe.paymentIntents.retrieve(doc.transactionId, {
      expand: ["latest_charge.balance_transaction"],
    });
    const charge = intent.latest_charge;
    const card = charge?.payment_method_details?.card;
    const balance = charge?.balance_transaction;

    return {
      status: intent.status, // "succeeded", "processing", ...
      created: new Date(intent.created * 1000).toISOString(),
      card: card
        ? {
            brand: card.brand,
            last4: card.last4,
            expMonth: card.exp_month,
            expYear: card.exp_year,
            country: card.country,
          }
        : null,
      billingName: charge?.billing_details?.name ?? null,
      billingEmail: charge?.billing_details?.email ?? null,
      risk: charge?.outcome?.risk_level ?? null, // "normal", "elevated", "highest"
      refunded: charge?.amount_refunded ? charge.amount_refunded / 100 : 0,
      // What Stripe kept and what reaches your account (in your Stripe account's currency)
      fee: balance
        ? { amount: balance.fee / 100, net: balance.net / 100, currency: balance.currency }
        : null,
      receiptUrl: charge?.receipt_url ?? doc.receiptUrl ?? null,
      dashboardUrl: `https://dashboard.stripe.com/${isStripeTestMode() ? "test/" : ""}payments/${intent.id}`,
      testMode: !intent.livemode,
    };
  } catch (error) {
    console.error("Stripe details failed:", error.message);
    return null;
  }
}
