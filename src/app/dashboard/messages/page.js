import { Suspense } from "react";
import PageSkeleton from "@/components/dashboard/shared/PageSkeleton";
import MessagesContent from "@/components/dashboard/admin/messages/MessagesContent";

export const metadata = { title: "Messages | Estate Zone" };

export default function MessagesPage() {
  return (
    <Suspense fallback={<PageSkeleton />}>
      <MessagesContent />
    </Suspense>
  );
}
