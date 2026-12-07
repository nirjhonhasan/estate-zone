import { connection } from "next/server";
import { requireUser } from "@/lib/session";
import { getAllBookings } from "@/lib/admin";
import { getUserBookings } from "@/lib/bookings";
import { getCoverImages } from "@/lib/properties";
import PageHeader from "./PageHeader";
import AdminBookingsTable from "./admin/bookings/AdminBookingsTable";
import MyBookings from "./customer/bookings/MyBookings";

// Picks the bookings page for the user's role
export default async function BookingsContent() {
  await connection();
  const user = await requireUser();

  if (user.role === "admin") {
    const bookings = await getAllBookings();
    return (
      <>
        <PageHeader
          eyebrow="Admin panel"
          title="Bookings"
          subtitle="Approve or reject visit, buy and rent requests."
        />
        <AdminBookingsTable bookings={bookings} />
      </>
    );
  }

  const list = await getUserBookings(user.id);
  const images = await getCoverImages(list.map((b) => b.property.id));
  const bookings = list.map((b) => ({ ...b, image: images[b.property.id] ?? null }));

  return (
    <>
      <PageHeader
        eyebrow="My account"
        title="My bookings"
        subtitle="Your visit, buy and rent requests, and their status."
      />
      <MyBookings bookings={bookings} />
    </>
  );
}
