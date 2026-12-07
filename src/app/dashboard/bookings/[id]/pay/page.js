import { Suspense } from "react";
import PageSkeleton from "@/components/dashboard/shared/PageSkeleton";
import PaymentContent from "@/components/dashboard/customer/payment/PaymentContent";

export const metadata = { title: "Payment" };

// ?payment_intent=pi_... -> just paid with the card form (checked with Stripe)
export default function PaymentPage({ params, searchParams }) {
  return (
    <Suspense fallback={<PageSkeleton />}>
      <PaymentContent params={params} searchParams={searchParams} />
    </Suspense>
  );
}
