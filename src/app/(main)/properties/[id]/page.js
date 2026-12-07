import { Suspense } from "react";
import { connection } from "next/server";
import { fetchPropertyDetails } from "@/lib/propertyApi";
import { ApiError } from "@/lib/token/apiRequest";
import PropertyDetails from "@/components/property-details/PropertyDetails";
import DetailsSkeleton from "@/components/property-details/DetailsSkeleton";
import Container from "@/components/layout/Container";

// Browser tab title = the property's title
export async function generateMetadata({ params }) {
  const { id } = await params;
  await connection();
  let property;
  try {
    property = await fetchPropertyDetails(id);
  } catch (error) {
    // API down: keep a normal tab title, the page itself shows the error message
    if (error instanceof ApiError) return { title: "Property" };
    throw error; // e.g. the redirect to the sign-in page
  }

  if (!property) return { title: "Property not found" };
  return {
    title: `${property.title}`,
    description: property.description.slice(0, 160),
  };
}

// /properties/123 -> details of property 123
export default function PropertyPage({ params }) {
  return (
    <Container as="main" className="pt-28 pb-28 lg:pb-24">
      <Suspense fallback={<DetailsSkeleton />}>
        <PropertyDetails params={params} />
      </Suspense>
    </Container>
  );
}
