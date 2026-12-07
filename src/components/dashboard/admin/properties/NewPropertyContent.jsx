import { requireAdmin } from "@/lib/session";
import PageHeader from "../../PageHeader";
import PropertyForm from "./PropertyForm";

// Admin only: form to add a property
export default async function NewPropertyContent() {
  await requireAdmin();
  return (
    <>
      <PageHeader
        eyebrow="Properties"
        title="Add a property"
        subtitle="Fill in the details. Fields with * are required."
      />
      <PropertyForm />
    </>
  );
}
