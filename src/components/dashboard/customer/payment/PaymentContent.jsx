import Link from "next/link";
import { notFound } from "next/navigation";
import { connection } from "next/server";
import { ArrowLeft } from "lucide-react";
import { requireUser } from "@/lib/session";
import { getUserBooking } from "@/lib/bookings";
import { getCoverImages } from "@/lib/properties";
import PageHeader from "../../PageHeader";
import PaymentForm from "./PaymentForm";

// Payment page for one approved buy / rent request (only its owner can open it)
export default async function PaymentContent({ params }) {
  const { id } = await params;
  await connection();
  const user = await requireUser();

  const booking = await getUserBooking(user.id, id);
  if (!booking || booking.type === "visit") notFound();

  const images = await getCoverImages([booking.property.id]);

  return (
    <>
      <Link href="/dashboard/bookings" className="mb-6 inline-flex items-center gap-2 text-xs text-muted-foreground hover:text-primary">
        <ArrowLeft className="size-4" /> Back to my bookings
      </Link>
      <PageHeader eyebrow="Payment" title="Complete your payment" subtitle="Secure the home by paying the amount below." />
      <PaymentForm booking={{ ...booking, image: images[booking.property.id] ?? null }} />
    </>
  );
}
