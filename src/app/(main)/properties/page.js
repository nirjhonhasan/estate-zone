import { Suspense } from "react";
import PropertiesHero from "@/components/properties/PropertiesHero";
import Listings from "@/components/properties/Listings";
import ListingsSkeleton from "@/components/properties/ListingsSkeleton";

export const metadata = {
  title: "Properties | Estate Zone",
  description: "Browse apartments, houses, villas and land. Filter by price, category and location.",
};

// The header shows right away. The listings depend on the URL filters,
// so they load inside <Suspense> (a skeleton shows until they are ready).
export default function PropertiesPage({ searchParams }) {
  return (
    <main>
      <PropertiesHero />

      <section id="listings" className="w-full scroll-mt-24 px-4 pt-6 pb-24 sm:px-6 lg:px-12">
        <Suspense fallback={<ListingsSkeleton />}>
          <Listings searchParams={searchParams} />
        </Suspense>
      </section>
    </main>
  );
}
