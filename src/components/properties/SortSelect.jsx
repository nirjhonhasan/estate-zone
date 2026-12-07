"use client";

import { useTransition } from "react";
import { useRouter } from "next/navigation";
import { ArrowUpDown, Loader2 } from "lucide-react";
import { sortOptions } from "./filterOptions";
import { propertiesUrl } from "./propertiesUrl";

// "Sort by" dropdown. Keeps the other filters, goes back to page 1.
export default function SortSelect({ filters }) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  function handleChange(e) {
    const url = propertiesUrl(filters, { sort: e.target.value, page: undefined });
    startTransition(() => router.push(url, { scroll: false }));
  }

  return (
    <label className="flex h-10 items-center gap-2 rounded-full border border-white/15 bg-white/5 pr-2 pl-4 text-sm text-white transition-colors focus-within:border-primary/50">
      {isPending ? (
        <Loader2 className="size-4 shrink-0 animate-spin text-primary" />
      ) : (
        <ArrowUpDown className="size-4 shrink-0 text-primary" />
      )}
      <span className="sr-only">Sort by</span>
      <select
        defaultValue={filters.sort}
        onChange={handleChange}
        className="min-w-0 cursor-pointer bg-transparent py-2 outline-none [&_option]:bg-neutral-900"
      >
        {sortOptions.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </label>
  );
}
