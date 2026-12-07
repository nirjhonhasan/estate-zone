import Stripe from "stripe";

// Server-only Stripe client.
// Needs STRIPE_SECRET_KEY in .env (use a sk_test_... key while building).
// Returns null when the key is missing, so pages can show "not set up yet".

let client;

export function getStripe() {
  const key = process.env.STRIPE_SECRET_KEY;
  if (!key) return null;
  client ??= new Stripe(key);
  return client;
}

// true for sk_test_... keys (the payment page then shows the test card)
export function isStripeTestMode() {
  return process.env.STRIPE_SECRET_KEY?.startsWith("sk_test_") ?? false;
}

// Taka -> poisha (Stripe wants the smallest unit)
export const toPoisha = (taka) => Math.round(Number(taka) * 100);
