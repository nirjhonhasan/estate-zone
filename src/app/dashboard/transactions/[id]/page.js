import { Suspense } from "react";
import PageSkeleton from "@/components/dashboard/shared/PageSkeleton";
import TransactionDetails from "@/components/dashboard/admin/transactions/TransactionDetails";

export const metadata = { title: "Transaction" };

// Admin only: everything about one payment
export default function TransactionPage({ params }) {
  return (
    <Suspense fallback={<PageSkeleton />}>
      <TransactionDetails params={params} />
    </Suspense>
  );
}
