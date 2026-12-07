import { Suspense } from "react";
import PageSkeleton from "@/components/dashboard/shared/PageSkeleton";
import EditPropertyContent from "@/components/dashboard/admin/properties/EditPropertyContent";

export const metadata = { title: "Edit property | Estate Zone" };

export default function EditPropertyPage({ params }) {
  return (
    <Suspense fallback={<PageSkeleton />}>
      <EditPropertyContent params={params} />
    </Suspense>
  );
}
