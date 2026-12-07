import { Suspense } from "react";
import PageSkeleton from "@/components/dashboard/shared/PageSkeleton";
import TransactionsContent from "@/components/dashboard/admin/transactions/TransactionsContent";

export const metadata = { title: "Transactions" };

// Admin only: every payment customers made
export default function TransactionsPage() {
  return (
    <Suspense fallback={<PageSkeleton />}>
      <TransactionsContent />
    </Suspense>
  );
}
