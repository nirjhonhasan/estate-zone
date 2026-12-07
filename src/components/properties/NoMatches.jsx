import Link from "next/link";
import { RotateCcw, SearchX } from "lucide-react";
import { propertiesUrl } from "./propertiesUrl";

// Shown when there are properties, but none match the filters
export default function NoMatches({ filters }) {
  return (
    <div className="relative overflow-hidden rounded-3xl border border-dashed border-white/15 px-6 py-16 text-center">
      <div className="pointer-events-none absolute top-1/2 left-1/2 size-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/10 blur-3xl" />

      <div className="relative">
        <div className="mx-auto flex size-20 items-center justify-center rounded-full border border-primary/30 bg-primary/10">
          <SearchX className="size-8 text-primary" strokeWidth={1.5} />
        </div>
        <h3 className="mt-6 text-2xl font-light text-white">No homes match these filters</h3>
        <p className="mx-auto mt-3 max-w-sm text-sm text-white/50">
          Try a wider price range, another area, or fewer filters.
        </p>
        <Link
          href={propertiesUrl({ sort: filters.sort })}
          scroll={false}
          className="mt-8 inline-flex h-11 items-center gap-2 rounded-full bg-primary px-6 text-sm font-semibold text-black transition-colors hover:bg-amber-300"
        >
          <RotateCcw className="size-4" />
          Clear all filters
        </Link>
      </div>
    </div>
  );
}
