import { PAGE_SIZE } from "@/lib/properties";
import MobileFilters from "./filters/MobileFilters";
import SortSelect from "./SortSelect";

// Row above the cards: "Showing 1–9 of 24 homes", filters button (mobile), sort
export default function ResultsToolbar({ result, filters, options, activeCount }) {
  const from = result.total === 0 ? 0 : (result.page - 1) * PAGE_SIZE + 1;
  const to = Math.min(result.page * PAGE_SIZE, result.total);

  return (
    <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
      <div>
        <h2 className="text-2xl font-light text-white">
          <span className="text-primary">{result.total}</span>{" "}
          {result.total === 1 ? "home" : "homes"} found
        </h2>
        {result.total > 0 && (
          <p className="mt-1 text-xs text-white/40">
            Showing {from}–{to}
          </p>
        )}
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <MobileFilters options={options} filters={filters} activeCount={activeCount} />
        {/* key: reset the dropdown when the URL changes */}
        <SortSelect key={filters.sort} filters={filters} />
      </div>
    </div>
  );
}
