import { CalendarCheck, CircleCheck, CreditCard } from "lucide-react";
import { getUserBookings } from "@/lib/bookings";
import { getCoverImages } from "@/lib/properties";
import StatCard from "../StatCard";
import EmptyState from "../EmptyState";
import WelcomeBanner from "./WelcomeBanner";
import MyBookingCard from "./bookings/MyBookingCard";

// Dashboard home for customers: numbers + latest requests
export default async function CustomerOverview({ user }) {
  const list = await getUserBookings(user.id);
  const images = await getCoverImages(list.slice(0, 3).map((b) => b.property.id));
  const latest = list.slice(0, 3).map((b) => ({ ...b, image: images[b.property.id] ?? null }));

  const toPay = list.filter((b) => b.status === "approved" && b.type !== "visit").length;
  const done = list.filter((b) => b.status === "paid" || (b.type === "visit" && b.status === "approved")).length;

  return (
    <>
      <WelcomeBanner user={user} />

      <div className="mt-6 grid gap-4 sm:grid-cols-3">
        <StatCard icon={CalendarCheck} label="Requests" value={list.length} note="Visits, buy and rent" className="delay-75" />
        <StatCard icon={CreditCard} label="To pay" value={toPay} note="Approved, waiting for payment" className="delay-150" />
        <StatCard icon={CircleCheck} label="Completed" value={done} note="Paid or confirmed" className="delay-200" />
      </div>

      <div className="mt-6 animate-in fade-in duration-700 fill-mode-both delay-300">
        {latest.length === 0 ? (
          <EmptyState
            icon={CalendarCheck}
            title="No requests yet"
            text="Open any property to book a visit, or ask to buy or rent it."
            actionText="Browse properties"
            actionHref="/properties"
          />
        ) : (
          <div className="space-y-3">
            <h2 className="text-sm font-medium text-muted-foreground">Latest requests</h2>
            {latest.map((b) => <MyBookingCard key={b.id} booking={b} />)}
          </div>
        )}
      </div>
    </>
  );
}
