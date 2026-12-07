import { Skeleton } from "@/components/ui/skeleton";

// Grey placeholder while a dashboard page loads
export default function PageSkeleton() {
  return (
    <div>
      <Skeleton className="h-3 w-24" />
      <Skeleton className="mt-3 h-8 w-64" />
      <Skeleton className="mt-3 h-4 w-80 max-w-full" />
      <Skeleton className="mt-8 h-[28rem] rounded-2xl" />
    </div>
  );
}
