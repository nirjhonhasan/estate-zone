import { Skeleton } from "@/components/ui/skeleton";

// Grey boxes shown while the profile is loading
export default function ProfileSkeleton() {
  return (
    <div>
      <Skeleton className="h-52 rounded-2xl md:h-60" />
      <div className="-mt-20 flex flex-col items-center gap-6 px-4 md:flex-row md:items-end md:px-8">
        <Skeleton className="size-32 rounded-3xl" />
        <div className="space-y-3 pb-2">
          <Skeleton className="h-4 w-20 rounded-full" />
          <Skeleton className="h-8 w-56" />
          <Skeleton className="h-4 w-40" />
        </div>
      </div>
      <div className="mt-12 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {[1, 2, 3, 4].map((n) => (
          <Skeleton key={n} className="h-36 rounded-2xl" />
        ))}
      </div>
    </div>
  );
}
