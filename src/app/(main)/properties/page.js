import { Suspense } from "react";
import PropertiesHero from "@/components/properties/PropertiesHero";
import Listings from "@/components/properties/Listings";
import ListingsSkeleton from "@/components/properties/ListingsSkeleton";
import Container from "@/components/layout/Container";

export const metadata = {
  title: "Properties",
  description:
    "Browse apartments, houses, villas and land. Filter by price, category and location.",
};

// The header shows right away. The listings depend on the URL filters,
// so they load inside <Suspense> (a skeleton shows until they are ready).
export default function PropertiesPage({ searchParams }) {
  return (
    <main>
      <PropertiesHero />

      <Container as="section" id="listings" className="scroll-mt-24 pt-6 pb-24">
        <Suspense fallback={<ListingsSkeleton />}>
          <Listings searchParams={searchParams} />
        </Suspense>
      </Container>
    </main>
  );
}
