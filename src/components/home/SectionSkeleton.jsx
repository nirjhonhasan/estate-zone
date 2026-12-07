import { Skeleton } from "@/components/ui/skeleton";

// Grey placeholder while a homepage section loads from the database
export default function SectionSkeleton({ tall = false }) {
  return (
    <div className="w-full px-4 py-24 sm:px-6 md:py-32 lg:px-12">
      <Skeleton className="h-3 w-32 bg-white/5" />
      <Skeleton className="mt-5 h-10 w-full max-w-lg bg-white/5" />
      <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3">
        {[1, 2, 3].map((n) => (
          <Skeleton key={n} className={`rounded-3xl bg-white/5 ${tall ? "h-96" : "h-72"} ${n > 1 ? "hidden sm:block" : ""}`} />
        ))}
      </div>
    </div>
  );
}
