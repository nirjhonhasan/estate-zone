import { Suspense } from "react";
import PageSkeleton from "@/components/dashboard/shared/PageSkeleton";
import UsersContent from "@/components/dashboard/admin/users/UsersContent";

export const metadata = { title: "Users | Estate Zone" };

export default function UsersPage() {
  return (
    <Suspense fallback={<PageSkeleton />}>
      <UsersContent />
    </Suspense>
  );
}
