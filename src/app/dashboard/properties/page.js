import { Suspense } from "react";
import PageSkeleton from "@/components/dashboard/shared/PageSkeleton";
import PropertiesContent from "@/components/dashboard/admin/properties/PropertiesContent";

export const metadata = { title: "Manage properties | Estate Zone" };

export default function AdminPropertiesPage() {
  return (
    <Suspense fallback={<PageSkeleton />}>
      <PropertiesContent />
    </Suspense>
  );
}
