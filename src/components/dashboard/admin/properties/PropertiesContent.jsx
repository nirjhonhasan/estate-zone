import Link from "next/link";
import { Plus } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { requireAdmin } from "@/lib/session";
import { getAllProperties } from "@/lib/admin";
import PageHeader from "../../PageHeader";
import PropertiesTable from "./PropertiesTable";

// Admin only: every property, with add / edit / delete
export default async function PropertiesContent() {
  await requireAdmin();
  const properties = await getAllProperties();

  return (
    <>
      <PageHeader
        eyebrow="Admin panel"
        title="Properties"
        subtitle="Add new homes, and edit or remove listed ones."
      >
        <Link
          href="/dashboard/properties/new"
          className={buttonVariants({ className: "h-10 gap-2 px-4" })}
        >
          <Plus className="size-4" /> Add property
        </Link>
      </PageHeader>
      <PropertiesTable properties={properties} />
    </>
  );
}
