"use client";

import { useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { loadStripe } from "@stripe/stripe-js";
import { Elements, PaymentElement, useElements, useStripe } from "@stripe/react-stripe-js";
import { Loader2, Lock } from "lucide-react";

// Load Stripe.js once per key (never inside render)
const stripeByKey = {};
function getStripeJs(key) {
  stripeByKey[key] ??= loadStripe(key);
  return stripeByKey[key];
}

// Stripe's card fields, dressed in Estate Zone colors (dark + gold, Geist font)
const appearance = {
  theme: "night",
  variables: {
    colorPrimary: "#fbbf24",
    colorBackground: "#0a0a0a",
    colorText: "#fafafa",
    colorTextSecondary: "#a1a1a1",
    colorTextPlaceholder: "#5c5c5c",
    colorDanger: "#f87171",
    fontFamily: "Geist, system-ui, sans-serif",
    borderRadius: "12px",
    spacingUnit: "4px",
  },
  rules: {
    ".Input": {
      border: "1px solid rgba(255,255,255,0.12)",
      boxShadow: "none",
      padding: "12px 14px",
    },
    ".Input:focus": { border: "1px solid #fbbf24", boxShadow: "0 0 0 3px rgba(251,191,36,0.18)" },
    ".Input--invalid": { border: "1px solid #f87171" },
    ".Label": {
      fontSize: "11px",
      textTransform: "uppercase",
      letterSpacing: "0.12em",
      color: "#a1a1a1",
    },
  },
};
const fonts = [
  { cssSrc: "https://fonts.googleapis.com/css2?family=Geist:wght@400;500;600&display=swap" },
];

// Card form on our own page. Stripe keeps the card data, we only get the result.
export default function StripePaymentForm({ publishableKey, clientSecret, amount }) {
  return (
    <Elements stripe={getStripeJs(publishableKey)} options={{ clientSecret, appearance, fonts }}>
      <CardForm amount={amount} />
    </Elements>
  );
}

function CardForm({ amount }) {
  const stripe = useStripe();
  const elements = useElements();
  const router = useRouter();
  const pathname = usePathname();
  const [ready, setReady] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(event) {
    event.preventDefault();
    if (!stripe || !elements) return;
    setBusy(true);
    setError("");

    // Cards that need a bank check (3D Secure) show it in a pop-up;
    // only redirect-type methods leave the page and come back to return_url.
    const { error: payError, paymentIntent } = await stripe.confirmPayment({
      elements,
      confirmParams: { return_url: window.location.origin + pathname },
      redirect: "if_required",
    });

    if (payError) {
      setError(payError.message || "The payment did not go through. Please try again.");
      setBusy(false);
      return;
    }
    // Paid: the page checks it with Stripe and shows the receipt
    router.replace(`${pathname}?payment_intent=${paymentIntent.id}`);
  }

  return (
    <form onSubmit={handleSubmit} className="mt-5">
      {/* Placeholder while Stripe's fields load */}
      {!ready && (
        <div className="space-y-3" aria-hidden>
          <div className="h-3 w-24 animate-pulse rounded bg-muted" />
          <div className="h-11 animate-pulse rounded-xl bg-muted" />
          <div className="grid grid-cols-2 gap-3">
            <div className="h-11 animate-pulse rounded-xl bg-muted" />
            <div className="h-11 animate-pulse rounded-xl bg-muted" />
          </div>
        </div>
      )}
      <div className={ready ? "animate-in fade-in duration-500" : "h-0 overflow-hidden"}>
        <PaymentElement
          onReady={() => setReady(true)}
          options={{ layout: "tabs", wallets: { link: "never" } }}
        />
      </div>

      {error && (
        <p className="mt-4 rounded-xl border border-red-400/30 bg-red-400/10 px-3 py-2 text-xs text-red-300">
          {error}
        </p>
      )}

      <button
        type="submit"
        disabled={!stripe || !ready || busy}
        className="group relative mt-5 inline-flex h-12 w-full items-center justify-center gap-2 overflow-hidden rounded-xl bg-primary text-sm font-semibold text-primary-foreground shadow-lg shadow-primary/20 transition-all hover:bg-amber-300 hover:shadow-primary/40 disabled:opacity-60"
      >
        {/* Light sweeping across */}
        <span className="pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-white/40 blur-md animate-shine motion-reduce:hidden" />
        {busy ? (
          <Loader2 className="relative size-4 animate-spin" />
        ) : (
          <Lock className="relative size-4" />
        )}
        <span className="relative">{busy ? "Processing payment…" : `Pay ${amount}`}</span>
      </button>
    </form>
  );
}
