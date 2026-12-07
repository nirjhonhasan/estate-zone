"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Check, CircleAlert, Loader2, Lock } from "lucide-react";
import { cn } from "@/lib/utils";
import { formatPrice } from "@/lib/format";
import { PAYMENT_METHODS, paymentLabel } from "@/lib/bookingOptions";
import { payForBooking } from "@/lib/actions/payments";

// Pick a method and pay. ⚠️ Demo payment: no real money is charged.
export default function PaymentForm({ booking }) {
  const [method, setMethod] = useState("bkash");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [paid, setPaid] = useState(booking.status === "paid" ? booking.payment?.transactionId : null);

  async function handlePay(e) {
    e.preventDefault();
    setError("");
    setLoading(true);
    const result = await payForBooking(booking.id, method);
    setLoading(false);
    if (!result.ok) return setError(result.error);
    setPaid(result.transactionId);
  }

  // Done
  if (paid) {
    return (
      <div className="mx-auto max-w-md rounded-3xl border border-emerald-400/30 bg-emerald-400/5 p-8 text-center animate-in fade-in zoom-in-95">
        <span className="mx-auto flex size-16 items-center justify-center rounded-full bg-emerald-400 text-black">
          <Check className="size-8" strokeWidth={3} />
        </span>
        <h2 className="mt-5 text-xl font-medium">Payment complete</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          {formatPrice(booking.amount)} for “{booking.property.title}”.
        </p>
        <p className="mt-4 rounded-xl border border-border bg-background/60 px-4 py-2 font-mono text-sm">Transaction ID: {paid}</p>
        <Link href="/dashboard/bookings" className="mt-6 inline-flex h-10 items-center rounded-xl bg-primary px-5 text-sm font-semibold text-primary-foreground">
          Back to my bookings
        </Link>
      </div>
    );
  }

  // Not approved yet (or rejected)
  if (booking.status !== "approved") {
    return (
      <div className="rounded-2xl border border-border bg-card/60 p-8 text-center">
        <CircleAlert className="mx-auto size-8 text-primary" />
        <p className="mt-3 font-medium">This request can&apos;t be paid right now</p>
        <p className="mt-1 text-sm text-muted-foreground">You can pay after an admin approves it. Current status: {booking.status}.</p>
      </div>
    );
  }

  return (
    <form onSubmit={handlePay} className="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,1fr)_360px]">
      {/* Methods */}
      <section className="rounded-2xl border border-border bg-card/60 p-5 sm:p-6">
        <h2 className="font-medium">Payment method</h2>
        <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
          {PAYMENT_METHODS.map((m) => (
            <label
              key={m.id}
              className={cn(
                "flex cursor-pointer items-center gap-3 rounded-xl border p-4 transition-all",
                method === m.id ? "border-primary bg-primary/10" : "border-border hover:border-primary/40"
              )}
            >
              <input type="radio" name="method" value={m.id} checked={method === m.id} onChange={() => setMethod(m.id)} className="sr-only" />
              <span className={cn("flex size-5 items-center justify-center rounded-full border-2", method === m.id ? "border-primary" : "border-border")}>
                {method === m.id && <span className="size-2.5 rounded-full bg-primary" />}
              </span>
              <span>
                <span className="block text-sm font-medium">{m.label}</span>
                <span className="block text-xs text-muted-foreground">{m.note}</span>
              </span>
            </label>
          ))}
        </div>
        <p className="mt-5 flex items-start gap-2 rounded-xl border border-amber-400/30 bg-amber-400/10 px-4 py-3 text-xs text-amber-200">
          <CircleAlert className="mt-0.5 size-4 shrink-0" />
          Demo mode: no real money is charged and no card or wallet details are asked. A real payment gateway can be connected later.
        </p>
      </section>

      {/* Summary */}
      <aside className="h-fit rounded-2xl border border-border bg-card/60 p-5 sm:p-6 lg:sticky lg:top-24">
        <div className="flex gap-3">
          <div className="relative size-16 shrink-0 overflow-hidden rounded-xl bg-muted">
            {booking.image && <Image src={booking.image} alt="" fill unoptimized sizes="64px" className="object-cover" />}
          </div>
          <div className="min-w-0">
            <p className="line-clamp-2 text-sm font-medium">{booking.property.title}</p>
            <p className="text-xs text-muted-foreground capitalize">{booking.type} request</p>
          </div>
        </div>
        <div className="mt-5 space-y-2 border-t border-border pt-4 text-sm">
          <div className="flex justify-between gap-4">
            <span className="text-muted-foreground">{paymentLabel(booking.type)}</span>
            <span>{formatPrice(booking.amount)}</span>
          </div>
          <div className="flex justify-between gap-4">
            <span className="text-muted-foreground">Service fee</span>
            <span>{formatPrice(0)}</span>
          </div>
          <div className="flex justify-between gap-4 border-t border-border pt-3 text-base font-semibold">
            <span>Total</span>
            <span className="text-primary">{formatPrice(booking.amount)}</span>
          </div>
        </div>
        {error && <p className="mt-4 rounded-xl border border-red-400/30 bg-red-400/10 px-3 py-2 text-xs text-red-300">{error}</p>}
        <button
          type="submit"
          disabled={loading}
          className="mt-5 inline-flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-primary text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/85 disabled:opacity-60"
        >
          {loading ? <Loader2 className="size-4 animate-spin" /> : <Lock className="size-4" />}
          Pay {formatPrice(booking.amount)}
        </button>
      </aside>
    </form>
  );
}
