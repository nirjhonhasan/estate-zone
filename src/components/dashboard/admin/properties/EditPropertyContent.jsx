import { notFound } from "next/navigation";
import { requireAdmin } from "@/lib/session";
import { getPropertyById } from "@/lib/properties";
import PageHeader from "../../PageHeader";
import PropertyForm from "./PropertyForm";

// Admin only: the same form, filled with the property's current values
export default async function EditPropertyContent({ params }) {
  const { id } = await params;
  await requireAdmin();

  const property = await getPropertyById(id);
  if (!property) notFound();

  return (
    <>
      <PageHeader eyebrow="Properties" title="Edit property" subtitle={property.title} />
      <PropertyForm property={property} />
    </>
  );
}
