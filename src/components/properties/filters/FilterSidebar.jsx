import { SlidersHorizontal } from "lucide-react";
import FilterForm from "./FilterForm";

// Filter panel on the left (big screens only). It stays in view while you scroll.
export default function FilterSidebar({ options, filters }) {
  return (
    <aside className="hidden lg:block">
      <div className="sticky top-24 max-h-[calc(100svh-7rem)] overflow-y-auto rounded-3xl border border-white/10 bg-gradient-to-b from-white/[0.06] to-white/[0.01] p-6 [scrollbar-width:thin]">
        <h2 className="mb-5 flex items-center gap-2 text-lg font-light text-white">
          <SlidersHorizontal className="size-4 text-primary" />
          Filters
        </h2>
        {/* key: rebuild the form when the URL changes, so it shows current values */}
        <FilterForm key={JSON.stringify(filters)} options={options} filters={filters} />
      </div>
    </aside>
  );
}
