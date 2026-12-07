import { CalendarCheck, PartyPopper } from "lucide-react";
import { needsPayment } from "@/lib/bookingOptions";
import EmptyState from "../../EmptyState";
import MyBookingCard from "./MyBookingCard";

// List of the customer's requests.
// Approved requests that still need a payment come first.
export default function MyBookings({ bookings }) {
  if (bookings.length === 0) {
    return (
      <EmptyState
        icon={CalendarCheck}
        title="No requests yet"
        text="Open any property and book a visit, or ask to buy or rent it."
        actionText="Browse properties"
        actionHref="/properties"
      />
    );
  }

  const toPay = bookings.filter(needsPayment);
  const others = bookings.filter((b) => !needsPayment(b));

  return (
    <div className="space-y-4">
      {toPay.length > 0 && (
        <div className="flex items-center gap-3 rounded-2xl border border-primary/30 bg-gradient-to-r from-primary/15 to-transparent px-4 py-3 animate-in fade-in slide-in-from-top-2">
          <span className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-primary text-black">
            <PartyPopper className="size-4" />
          </span>
          <p className="text-sm">
            <b className="text-primary">Good news!</b> {toPay.length} request
            {toPay.length > 1 ? "s were" : " was"} approved.
            <span className="text-muted-foreground">
              {" "}
              Complete the payment below to confirm it.
            </span>
          </p>
        </div>
      )}

      {[...toPay, ...others].map((booking, i) => (
        <div
          key={booking.id}
          className="animate-in fade-in slide-in-from-bottom-3 fill-mode-both duration-500"
          style={{ animationDelay: `${i * 70}ms` }}
        >
          <MyBookingCard booking={booking} />
        </div>
      ))}
    </div>
  );
}
