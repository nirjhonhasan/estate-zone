import { Suspense } from "react";
import PageSkeleton from "@/components/dashboard/shared/PageSkeleton";
import PaymentContent from "@/components/dashboard/customer/payment/PaymentContent";

export const metadata = { title: "Payment | Estate Zone" };

export default function PaymentPage({ params }) {
  return (
    <Suspense fallback={<PageSkeleton />}>
      <PaymentContent params={params} />
    </Suspense>
  );
}
