import { Suspense } from "react";
import PageSkeleton from "@/components/dashboard/shared/PageSkeleton";
import BookingsContent from "@/components/dashboard/BookingsContent";

export const metadata = { title: "Bookings | Estate Zone" };

// Admins see every request, customers see their own
export default function BookingsPage() {
  return (
    <Suspense fallback={<PageSkeleton />}>
      <BookingsContent />
    </Suspense>
  );
}
