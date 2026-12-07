import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  BadgeCheck,
  CalendarDays,
  CircleCheck,
  ExternalLink,
  House,
  Lock,
  PartyPopper,
} from "lucide-react";
import { formatDate, formatPrice } from "@/lib/format";
import { needsPayment, paymentLabel } from "@/lib/bookingOptions";
import { cn } from "@/lib/utils";
import StatusBadge from "../../shared/StatusBadge";
import TypeBadge from "../../shared/TypeBadge";
import BookingSteps from "./BookingSteps";

// One of the customer's requests.
// Approved requests (visit, buy or rent) get a glowing gold card with a big "Pay now" button.
export default function MyBookingCard({ booking }) {
  const b = booking;
  const canPay = needsPayment(b);
  const isPaid = b.status === "paid";

  return (
    <article
      className={cn(
        "relative overflow-hidden rounded-2xl border bg-card/60 transition-colors",
        canPay
          ? "border-primary/50 shadow-xl shadow-primary/10"
          : isPaid
            ? "border-emerald-400/30"
            : "border-border hover:border-primary/30",
      )}
    >
      {/* Ribbon on top of approved cards */}
      {canPay && (
        <div className="relative flex items-center gap-2 overflow-hidden bg-gradient-to-r from-primary/25 via-primary/10 to-transparent px-4 py-2 text-xs text-primary">
          <span className="pointer-events-none absolute inset-y-0 left-0 w-1/4 bg-white/10 blur-md animate-shine motion-reduce:hidden" />
          <PartyPopper className="size-4 shrink-0" />
          <span className="relative">
            <b>Approved!</b>{" "}
            {b.type === "visit"
              ? "Pay the booking money to confirm your visit."
              : `Pay the ${paymentLabel(b.type, b.property?.purpose).toLowerCase()} to secure this home.`}
          </span>
        </div>
      )}

      <div className="flex flex-col gap-4 p-4 sm:flex-row">
        {/* Photo */}
        <Link
          href={`/properties/${b.property.id}`}
          className="group relative aspect-[16/10] shrink-0 overflow-hidden rounded-xl bg-muted sm:aspect-auto sm:min-h-32 sm:w-44"
        >
          {b.image ? (
            <Image
              src={b.image}
              alt=""
              fill
              unoptimized
              sizes="176px"
              className="object-cover transition-transform duration-500 group-hover:scale-105"
            />
          ) : (
            <House className="absolute inset-0 m-auto size-8 text-muted-foreground" />
          )}
        </Link>

        {/* Details */}
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <TypeBadge type={b.type} />
            <StatusBadge status={b.status} />
            <span className="text-[11px] text-muted-foreground">
              Sent {formatDate(b.createdAt)}
            </span>
          </div>

          <Link
            href={`/properties/${b.property.id}`}
            className="mt-2 block truncate font-medium hover:text-primary"
          >
            {b.property.title}
          </Link>
          {b.date && (
            <p className="mt-1 flex items-center gap-1.5 text-xs text-muted-foreground">
              <CalendarDays className="size-3.5" />
              {b.type === "visit" ? "Visit on " : "Move in on "}
              {formatDate(b.date)}
              {b.time && ` at ${b.time}`}
            </p>
          )}

          <div className="mt-3">
            <BookingSteps status={b.status} />
          </div>

          {b.status === "pending" && (
            <p className="mt-3 text-xs text-muted-foreground">
              Our team is checking your request. You&apos;ll see a Pay button here once it&apos;s
              approved.
            </p>
          )}
          {b.status === "rejected" && (
            <p className="mt-3 text-xs text-red-300">
              Sorry, this request was not approved{b.note ? `: ${b.note}` : "."}
            </p>
          )}
          {b.status === "cancelled" && (
            <p className="mt-3 text-xs text-muted-foreground">
              Cancelled{b.note ? `: ${b.note}` : "."}
            </p>
          )}
          {b.status === "paid" && b.type === "visit" && (
            <p className="mt-3 flex items-center gap-1.5 text-xs text-sky-300">
              <BadgeCheck className="size-3.5" /> Your visit is confirmed. Our team will call you
              before the visit.
            </p>
          )}
          {canPay && b.note && (
            <p className="mt-3 text-xs text-muted-foreground">Note from our team: {b.note}</p>
          )}
        </div>

        {/* Pay box */}
        {canPay && (
          <div className="flex shrink-0 flex-col justify-center rounded-xl border border-primary/30 bg-primary/5 p-4 sm:w-60">
            <p className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
              {paymentLabel(b.type, b.property?.purpose)}
            </p>
            <p className="mt-1 text-2xl font-semibold text-primary">{formatPrice(b.amount)}</p>
            <Link
              href={`/dashboard/bookings/${b.id}/pay`}
              className="group relative mt-3 inline-flex h-11 items-center justify-center gap-2 overflow-hidden rounded-xl bg-primary text-sm font-semibold text-primary-foreground shadow-lg shadow-primary/20 transition-all hover:bg-amber-300 hover:shadow-primary/40"
            >
              <span className="pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-white/40 blur-md animate-shine motion-reduce:hidden" />
              <span className="relative">Pay now</span>
              <ArrowRight className="relative size-4 transition-transform group-hover:translate-x-1" />
            </Link>
            <p className="mt-2 flex items-center justify-center gap-1 text-[10px] text-muted-foreground">
              <Lock className="size-3" /> Secure payment by Stripe
            </p>
          </div>
        )}

        {/* Paid box */}
        {isPaid && (
          <div className="flex shrink-0 flex-col justify-center rounded-xl border border-emerald-400/30 bg-emerald-400/5 p-4 sm:w-60">
            <p className="flex items-center gap-1.5 text-xs font-medium text-emerald-300">
              <CircleCheck className="size-4" /> Paid{" "}
              {b.payment?.paidAt && `· ${formatDate(b.payment.paidAt)}`}
            </p>
            <p className="mt-1 text-2xl font-semibold">
              {formatPrice(b.payment?.amount ?? b.amount)}
            </p>
            <p
              className="mt-1 truncate font-mono text-[10px] text-muted-foreground"
              title={b.payment?.transactionId}
            >
              {b.payment?.transactionId}
            </p>
            <div className="mt-3 flex gap-3 text-xs">
              <Link
                href={`/dashboard/bookings/${b.id}/pay`}
                className="text-primary hover:underline"
              >
                Details
              </Link>
              {b.payment?.receiptUrl && (
                <a
                  href={b.payment.receiptUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 text-primary hover:underline"
                >
                  Receipt <ExternalLink className="size-3" />
                </a>
              )}
            </div>
          </div>
        )}
      </div>
    </article>
  );
}
