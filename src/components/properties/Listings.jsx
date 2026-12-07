import { connection } from "next/server";
import { getFilterOptions, getProperties, readFilters } from "@/lib/properties";
import FilterSidebar from "./filters/FilterSidebar";
import ResultsToolbar from "./ResultsToolbar";
import ActiveFilters from "./ActiveFilters";
import PropertyGrid from "./PropertyGrid";
import Pagination from "./Pagination";
import NoMatches from "./NoMatches";
import EmptyListings from "./EmptyListings";
import { getActiveFilters } from "./getActiveFilters";

// Reads the URL filters, loads data from MongoDB, shows sidebar + cards
export default async function Listings({ searchParams }) {
  const filters = readFilters(await searchParams);

  // Load fresh data on every visit (the database driver can't run during prefetch)
  await connection();

  const [options, result] = await Promise.all([getFilterOptions(), getProperties(filters)]);

  // No properties in the database yet
  if (options.total === 0) return <EmptyListings />;

  const chips = getActiveFilters(filters);

  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-[300px_minmax(0,1fr)]">
      <FilterSidebar options={options} filters={filters} />

      <div className="min-w-0">
        <ResultsToolbar
          result={result}
          filters={filters}
          options={options}
          activeCount={chips.length}
        />
        <ActiveFilters filters={filters} chips={chips} />

        {result.total === 0 ? (
          <NoMatches filters={filters} />
        ) : (
          <>
            <PropertyGrid items={result.items} />
            <Pagination filters={filters} page={result.page} pages={result.pages} />
          </>
        )}
      </div>
    </div>
  );
}
