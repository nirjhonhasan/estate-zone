import { getStripe } from "@/lib/stripe";
import { confirmStripePayment, recordRefund } from "@/lib/payments";

// Stripe calls this URL when a payment finishes (even if the customer closed the tab).
// Needs STRIPE_WEBHOOK_SECRET (whsec_...) in .env.
// Local testing: stripe listen --forward-to localhost:3000/api/stripe/webhook
export async function POST(request) {
  const stripe = getStripe();
  const secret = process.env.STRIPE_WEBHOOK_SECRET;
  if (!stripe || !secret) return Response.json({ error: "Stripe is not set up." }, { status: 501 });

  // Stripe signs the raw body, so read it as text (not JSON)
  const body = await request.text();
  const signature = request.headers.get("stripe-signature");

  let event;
  try {
    event = stripe.webhooks.constructEvent(body, signature, secret);
  } catch {
    return Response.json({ error: "Bad signature." }, { status: 400 });
  }

  // The customer paid with the card form on our payment page
  if (event.type === "payment_intent.succeeded") {
    const result = await confirmStripePayment(event.data.object);
    if (!result.ok) console.error("Stripe webhook:", result.error);
  }

  // Money given back from the Stripe Dashboard: take it off the revenue
  if (event.type === "charge.refunded") await recordRefund(event.data.object);

  return Response.json({ received: true });
}
