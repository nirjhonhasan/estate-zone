import { Skeleton } from "@/components/ui/skeleton";
import Container from "@/components/layout/Container";

// Grey placeholder while a homepage section loads from the database
export default function SectionSkeleton({ tall = false }) {
  return (
    <Container className="py-24 md:py-32">
      <Skeleton className="h-3 w-32 bg-white/5" />
      <Skeleton className="mt-5 h-10 w-full max-w-lg bg-white/5" />
      <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3">
        {[1, 2, 3].map((n) => (
          <Skeleton
            key={n}
            className={`rounded-3xl bg-white/5 ${tall ? "h-96" : "h-72"} ${n > 1 ? "hidden sm:block" : ""}`}
          />
        ))}
      </div>
    </Container>
  );
}
