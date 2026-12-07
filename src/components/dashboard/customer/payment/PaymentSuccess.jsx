import Link from "next/link";
import { Check, ExternalLink, Receipt } from "lucide-react";
import { formatDate, formatPrice } from "@/lib/format";
import { paymentLabel } from "@/lib/bookingOptions";

// Shown after the payment went through
export default function PaymentSuccess({ booking }) {
  const p = booking.payment ?? {};
  const rows = [
    ["Property", booking.property.title],
    ["For", paymentLabel(booking.type, booking.property?.purpose)],
    ["Paid on", formatDate(p.paidAt, true)],
    ["Method", p.provider === "stripe" ? "Card (Stripe)" : p.method || "-"],
  ];

  return (
    <div className="relative mx-auto max-w-lg overflow-hidden rounded-3xl border border-emerald-400/30 bg-card/70 p-6 text-center sm:p-8 animate-in fade-in zoom-in-95 duration-500">
      <div className="pointer-events-none absolute -top-24 left-1/2 size-64 -translate-x-1/2 rounded-full bg-emerald-400/20 blur-3xl" />

      {/* Check mark with a soft ring */}
      <span className="relative mx-auto flex size-20 items-center justify-center">
        <span className="absolute inset-0 rounded-full bg-emerald-400/30 animate-ping-slow motion-reduce:hidden" />
        <span className="relative flex size-16 items-center justify-center rounded-full bg-emerald-400 text-black animate-in zoom-in-50 duration-700">
          <Check className="size-8" strokeWidth={3} />
        </span>
      </span>

      <h1 className="relative mt-5 text-2xl font-medium">Payment complete</h1>
      <p className="relative mt-1 text-3xl font-semibold text-emerald-300">
        {formatPrice(p.amount ?? booking.amount)}
      </p>
      <p className="relative mt-2 text-sm text-muted-foreground">
        {booking.type === "visit" && booking.date
          ? `Your visit on ${formatDate(booking.date)}${booking.time ? ` at ${booking.time}` : ""} is confirmed. See you there!`
          : "Thank you! Our team will contact you soon about the next steps."}
      </p>

      <dl className="relative mt-6 space-y-2 rounded-2xl border border-border bg-background/60 p-4 text-left text-sm">
        {rows.map(([label, value]) => (
          <div key={label} className="flex justify-between gap-4">
            <dt className="shrink-0 text-muted-foreground">{label}</dt>
            <dd className="truncate text-right">{value}</dd>
          </div>
        ))}
        <div className="flex justify-between gap-4 border-t border-border pt-2">
          <dt className="shrink-0 text-muted-foreground">Transaction</dt>
          <dd className="truncate font-mono text-xs leading-5">{p.transactionId || "-"}</dd>
        </div>
      </dl>

      <div className="relative mt-6 flex flex-col gap-3 sm:flex-row sm:justify-center">
        {p.receiptUrl && (
          <a
            href={p.receiptUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex h-10 items-center justify-center gap-2 rounded-xl border border-border px-5 text-sm transition-colors hover:border-primary hover:text-primary"
          >
            <Receipt className="size-4" /> View receipt <ExternalLink className="size-3.5" />
          </a>
        )}
        <Link
          href="/dashboard/bookings"
          className="inline-flex h-10 items-center justify-center rounded-xl bg-primary px-5 text-sm font-semibold text-primary-foreground hover:bg-primary/85"
        >
          Back to my bookings
        </Link>
      </div>
    </div>
  );
}
