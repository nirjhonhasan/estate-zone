import { Skeleton } from "@/components/ui/skeleton";

// Grey placeholder while the property loads
export default function DetailsSkeleton() {
  return (
    <div>
      <Skeleton className="h-3 w-56 bg-white/5" />
      <Skeleton className="mt-8 h-6 w-32 rounded-full bg-white/5" />
      <Skeleton className="mt-4 h-12 w-3/4 max-w-xl bg-white/5" />
      <Skeleton className="mt-3 h-4 w-48 bg-white/5" />
      <Skeleton className="mt-8 aspect-[4/3] w-full rounded-3xl bg-white/5 md:aspect-auto md:h-[34rem]" />
      <div className="mt-12 grid grid-cols-1 gap-12 lg:grid-cols-[minmax(0,1fr)_380px]">
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
          {[1, 2, 3, 4, 5, 6].map((n) => (
            <Skeleton key={n} className="h-[74px] rounded-2xl bg-white/5" />
          ))}
        </div>
        <Skeleton className="h-96 rounded-3xl bg-white/5" />
      </div>
    </div>
  );
}
