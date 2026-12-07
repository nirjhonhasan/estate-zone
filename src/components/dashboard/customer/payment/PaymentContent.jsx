import Link from "next/link";
import { notFound } from "next/navigation";
import { connection } from "next/server";
import { ArrowLeft } from "lucide-react";
import { requireUser } from "@/lib/session";
import { getUserBooking } from "@/lib/bookings";
import { getPropertyById } from "@/lib/properties";
import { getStripe, isStripeTestMode } from "@/lib/stripe";
import { confirmStripePayment, getPaymentIntent } from "@/lib/payments";
import PageHeader from "../../PageHeader";
import CheckoutView from "./CheckoutView";
import PaymentSuccess from "./PaymentSuccess";
import NotPayable from "./NotPayable";

// Payment page for one approved visit / buy / rent request (only its owner can open it)
export default async function PaymentContent({ params, searchParams }) {
  const { id } = await params;
  const { payment_intent: intentId } = await searchParams;
  await connection();
  const user = await requireUser();

  let booking = await getUserBooking(user.id, id);
  if (!booking) notFound();

  // Just paid: ask Stripe if it really went through, then mark the booking paid
  let confirmError = "";
  if (intentId && booking.status === "approved" && getStripe()) {
    try {
      const intent = await getStripe().paymentIntents.retrieve(String(intentId));
      if (intent.metadata?.bookingId === id && intent.metadata?.userId === user.id) {
        const result = await confirmStripePayment(intent);
        if (result.ok) booking = await getUserBooking(user.id, id);
        else confirmError = result.error;
      }
    } catch {
      confirmError = "We could not check the payment with Stripe. Refresh this page in a moment.";
    }
  }

  // Ready the card form (also fills in the amount for old approved requests)
  const payment = booking.status === "approved" ? await getPaymentIntent(id, user) : null;
  if (payment?.ok) booking = { ...booking, amount: payment.amount };

  const property = await getPropertyById(booking.property.id);
  const details = {
    ...booking,
    image: property?.images?.[0] ?? null,
    place: [property?.area, property?.city].filter(Boolean).join(", "),
    price: property?.price,
    purpose: booking.property.purpose ?? property?.purpose,
  };

  return (
    <>
      <Link
        href="/dashboard/bookings"
        className="mb-6 inline-flex items-center gap-2 text-xs text-muted-foreground hover:text-primary"
      >
        <ArrowLeft className="size-4" /> Back to my bookings
      </Link>

      {booking.status === "paid" ? (
        <PaymentSuccess booking={details} />
      ) : booking.status !== "approved" ? (
        <NotPayable status={booking.status} />
      ) : (
        <>
          <PageHeader
            eyebrow="Secure checkout"
            title="Complete your payment"
            subtitle={
              booking.type === "visit"
                ? "Your visit was approved. Pay the booking money to confirm it."
                : "Your request was approved. Pay now to secure this home."
            }
          />
          <CheckoutView
            booking={details}
            payment={payment}
            publishableKey={process.env.STRIPE_PUBLISHER_KEY}
            testMode={isStripeTestMode()}
            notice={confirmError}
          />
        </>
      )}
    </>
  );
}
