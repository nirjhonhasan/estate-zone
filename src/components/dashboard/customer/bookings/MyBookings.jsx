import { CalendarCheck } from "lucide-react";
import EmptyState from "../../EmptyState";
import MyBookingCard from "./MyBookingCard";

// List of the customer's requests (newest first)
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

  const waiting = bookings.filter((b) => b.status === "approved" && b.type !== "visit").length;

  return (
    <div className="space-y-3">
      {waiting > 0 && (
        <p className="rounded-xl border border-primary/30 bg-primary/10 px-4 py-3 text-sm text-primary animate-in fade-in">
          🎉 {waiting} request{waiting > 1 ? "s were" : " was"} approved. Complete the payment to secure the home.
        </p>
      )}
      {bookings.map((booking) => (
        <MyBookingCard key={booking.id} booking={booking} />
      ))}
    </div>
  );
}
