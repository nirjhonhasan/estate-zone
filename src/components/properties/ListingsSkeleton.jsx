import { Skeleton } from "@/components/ui/skeleton";

// Grey placeholder while the properties load
export default function ListingsSkeleton() {
  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-[300px_minmax(0,1fr)]">
      <Skeleton className="hidden h-[36rem] rounded-3xl bg-white/5 lg:block" />
      <div className="min-w-0">
        <div className="mb-6 flex items-center justify-between">
          <Skeleton className="h-8 w-40 bg-white/5" />
          <Skeleton className="h-10 w-44 rounded-full bg-white/5" />
        </div>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4">
          {[1, 2, 3, 4, 5, 6].map((n) => (
            <div key={n} className="overflow-hidden rounded-3xl border border-white/10">
              <Skeleton className="aspect-[4/3] rounded-none bg-white/5" />
              <div className="space-y-3 p-5">
                <Skeleton className="h-4 w-3/4 bg-white/5" />
                <Skeleton className="h-3 w-1/2 bg-white/5" />
                <Skeleton className="h-3 w-full bg-white/5" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
