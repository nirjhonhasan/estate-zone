import Link from "next/link";
import { formatPrice } from "@/lib/format";

// Bar stuck to the bottom on phones: price + a button that jumps to the booking card.
// If the customer has an approved request here, the button becomes "Pay now".
export default function MobileBookingBar({ property, toPay }) {
  const isRent = property.purpose === "rent";

  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-white/10 bg-black/80 px-4 py-3 backdrop-blur-xl lg:hidden">
      <div className="flex items-center justify-between gap-3">
        <div className="min-w-0">
          <p className="text-[10px] uppercase tracking-wider text-white/40">
            {isRent ? "Rent" : "Price"}
          </p>
          <p className="truncate font-semibold text-primary">
            {formatPrice(property.price)}
            {isRent && <span className="text-xs font-normal text-white/50"> /mo</span>}
          </p>
        </div>
        {toPay ? (
          <Link
            href={`/dashboard/bookings/${toPay.id}/pay`}
            className="flex h-11 shrink-0 items-center rounded-full bg-primary px-5 text-sm font-semibold text-black"
          >
            Pay {formatPrice(toPay.amount)}
          </Link>
        ) : (
          <a
            href="#booking"
            className="flex h-11 shrink-0 items-center rounded-full bg-primary px-5 text-sm font-semibold text-black"
          >
            {isRent ? "Book or rent" : "Book or buy"}
          </a>
        )}
      </div>
    </div>
  );
}
