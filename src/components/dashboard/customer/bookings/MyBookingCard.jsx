import Image from "next/image";
import Link from "next/link";
import { CreditCard, House, Receipt } from "lucide-react";
import { formatDate, formatPrice } from "@/lib/format";
import { paymentLabel } from "@/lib/bookingOptions";
import StatusBadge from "../../shared/StatusBadge";
import TypeBadge from "../../shared/TypeBadge";
import BookingSteps from "./BookingSteps";

// One of the customer's requests
export default function MyBookingCard({ booking }) {
  const b = booking;
  const canPay = b.status === "approved" && b.type !== "visit";

  return (
    <article className="flex flex-col gap-4 rounded-2xl border border-border bg-card/60 p-4 transition-colors hover:border-primary/30 sm:flex-row">
      {/* Photo */}
      <Link href={`/properties/${b.property.id}`} className="relative aspect-[16/10] shrink-0 overflow-hidden rounded-xl bg-muted sm:aspect-auto sm:h-auto sm:w-44">
        {b.image ? (
          <Image src={b.image} alt="" fill unoptimized sizes="176px" className="object-cover" />
        ) : (
          <House className="absolute inset-0 m-auto size-8 text-muted-foreground" />
        )}
      </Link>

      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-center gap-3">
          <TypeBadge type={b.type} />
          <StatusBadge status={b.status} />
          <span className="text-[11px] text-muted-foreground">Sent {formatDate(b.createdAt)}</span>
        </div>

        <Link href={`/properties/${b.property.id}`} className="mt-2 block truncate font-medium hover:text-primary">
          {b.property.title}
        </Link>
        {b.date && (
          <p className="mt-1 text-xs text-muted-foreground">
            {b.type === "visit" ? "Visit on " : "Move in on "}
            {formatDate(b.date)}
            {b.time && ` at ${b.time}`}
          </p>
        )}

        <div className="mt-3"><BookingSteps type={b.type} status={b.status} /></div>

        {b.status === "rejected" && (
          <p className="mt-3 text-xs text-red-300">Sorry, this request was not approved{b.note ? `: ${b.note}` : "."}</p>
        )}
        {b.status === "cancelled" && <p className="mt-3 text-xs text-muted-foreground">Cancelled{b.note ? `: ${b.note}` : "."}</p>}
        {b.status === "approved" && b.type === "visit" && (
          <p className="mt-3 text-xs text-sky-300">Your visit is confirmed. Our team will call you before the visit.</p>
        )}
      </div>

      {/* Payment */}
      {(canPay || b.status === "paid") && (
        <div className="flex shrink-0 flex-col justify-center gap-2 border-t border-border pt-4 sm:w-52 sm:border-t-0 sm:border-l sm:pt-0 sm:pl-4">
          <p className="text-[10px] uppercase tracking-wider text-muted-foreground">{paymentLabel(b.type)}</p>
          <p className="text-xl font-semibold text-primary">{formatPrice(b.amount)}</p>
          {canPay ? (
            <Link
              href={`/dashboard/bookings/${b.id}/pay`}
              className="inline-flex h-10 items-center justify-center gap-2 rounded-xl bg-primary text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/85"
            >
              <CreditCard className="size-4" /> Pay now
            </Link>
          ) : (
            <p className="flex items-center gap-1.5 text-xs text-emerald-300">
              <Receipt className="size-3.5" /> Paid · {b.payment?.transactionId}
            </p>
          )}
        </div>
      )}
    </article>
  );
}
