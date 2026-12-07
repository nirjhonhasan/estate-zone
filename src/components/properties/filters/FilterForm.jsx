"use client";

import { useTransition } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Loader2, RotateCcw, Search, SlidersHorizontal } from "lucide-react";
import FilterSection from "./FilterSection";
import ChoiceChips from "./ChoiceChips";
import PriceRange from "./PriceRange";
import { bedOptions, purposeOptions } from "../filterOptions";
import { propertiesUrl } from "../propertiesUrl";

// All the filters. On "Apply" we read the form with FormData
// and put the values in the URL. The server then loads matching homes.
export default function FilterForm({ options, filters, onApplied }) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  const categoryOptions = [
    { label: "All", value: "" },
    ...options.categories.map((c) => ({ label: c, value: c })),
  ];

  function handleSubmit(e) {
    e.preventDefault();

    // Collect the form values
    const formData = new FormData(e.currentTarget);
    const data = Object.fromEntries(formData.entries());

    // Full price range = no price filter
    if (Number(data.minPrice) <= options.minPrice) delete data.minPrice;
    if (Number(data.maxPrice) >= options.maxPrice) delete data.maxPrice;

    // Keep the sort, start again from page 1
    const url = propertiesUrl({ ...data, sort: filters.sort });
    startTransition(() => router.push(url, { scroll: false }));
    onApplied?.();
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      {/* Keyword */}
      <div className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-3 transition-colors focus-within:border-primary/50">
        <Search className="size-4 shrink-0 text-white/40" />
        <input
          name="q"
          defaultValue={filters.q}
          placeholder="Keyword or area"
          aria-label="Keyword"
          className="min-w-0 flex-1 bg-transparent py-2.5 text-sm text-white outline-none placeholder:text-white/35"
        />
      </div>

      <FilterSection title="Looking to">
        <ChoiceChips name="purpose" options={purposeOptions} defaultValue={filters.purpose} />
      </FilterSection>

      <FilterSection title="Category">
        <ChoiceChips name="category" options={categoryOptions} defaultValue={filters.category} />
      </FilterSection>

      <FilterSection title="Location">
        <select
          name="city"
          defaultValue={filters.city}
          aria-label="City"
          className="w-full rounded-xl border border-white/10 bg-white/5 px-3 py-2.5 text-sm text-white outline-none focus:border-primary/50 [&_option]:bg-neutral-900"
        >
          <option value="">All locations</option>
          {options.cities.map((city) => (
            <option key={city} value={city}>
              {city}
            </option>
          ))}
        </select>
      </FilterSection>

      <FilterSection title="Price range">
        <PriceRange
          min={options.minPrice}
          max={options.maxPrice}
          defaultMin={filters.minPrice}
          defaultMax={filters.maxPrice}
        />
      </FilterSection>

      <FilterSection title="Bedrooms">
        <ChoiceChips
          name="beds"
          options={bedOptions}
          defaultValue={filters.beds ? String(filters.beds) : ""}
        />
      </FilterSection>

      {/* Buttons */}
      <div className="flex gap-2 border-t border-white/10 pt-5">
        <button
          type="submit"
          disabled={isPending}
          className="flex h-11 flex-1 items-center justify-center gap-2 rounded-full bg-primary text-sm font-semibold text-black transition-colors hover:bg-amber-300 disabled:opacity-70"
        >
          {isPending ? (
            <Loader2 className="size-4 animate-spin" />
          ) : (
            <SlidersHorizontal className="size-4" />
          )}
          Apply filters
        </button>
        <Link
          href="/properties"
          scroll={false}
          onClick={onApplied}
          aria-label="Reset filters"
          title="Reset filters"
          className="flex size-11 items-center justify-center rounded-full border border-white/15 text-white/70 transition-colors hover:border-primary hover:text-primary"
        >
          <RotateCcw className="size-4" />
        </Link>
      </div>
    </form>
  );
}
