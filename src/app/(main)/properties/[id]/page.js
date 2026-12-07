import { Suspense } from "react";
import { connection } from "next/server";
import { getPropertyById } from "@/lib/properties";
import PropertyDetails from "@/components/property-details/PropertyDetails";
import DetailsSkeleton from "@/components/property-details/DetailsSkeleton";

// Browser tab title = the property's title
export async function generateMetadata({ params }) {
  const { id } = await params;
  await connection();
  const property = await getPropertyById(id);

  if (!property) return { title: "Property not found | Estate Zone" };
  return {
    title: `${property.title} | Estate Zone`,
    description: property.description.slice(0, 160),
  };
}

// /properties/123 -> details of property 123
export default function PropertyPage({ params }) {
  return (
    <main className="w-full px-4 pt-28 pb-28 sm:px-6 lg:px-12 lg:pb-24">
      <Suspense fallback={<DetailsSkeleton />}>
        <PropertyDetails params={params} />
      </Suspense>
    </main>
  );
}
