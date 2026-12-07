import { Suspense } from "react";
import PageSkeleton from "@/components/dashboard/shared/PageSkeleton";
import NewPropertyContent from "@/components/dashboard/admin/properties/NewPropertyContent";

export const metadata = { title: "Add property | Estate Zone" };

export default function NewPropertyPage() {
  return (
    <Suspense fallback={<PageSkeleton />}>
      <NewPropertyContent />
    </Suspense>
  );
}
