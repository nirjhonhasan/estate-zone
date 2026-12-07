import { Skeleton } from "@/components/ui/skeleton";

// Fixed widths (no Math.random, so Next.js can pre-render this)
const widths = ["70%", "55%", "80%", "60%", "65%"];

// Grey lines while the sidebar links load
export default function NavSkeleton() {
  return (
    <div className="flex flex-col gap-4 p-4">
      {widths.map((width) => (
        <div key={width} className="flex items-center gap-2">
          <Skeleton className="size-4 shrink-0 rounded-md" />
          <Skeleton className="h-4 group-data-[collapsible=icon]:hidden" style={{ width }} />
        </div>
      ))}
    </div>
  );
}
