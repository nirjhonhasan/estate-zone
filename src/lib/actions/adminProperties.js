"use server";

import { refresh, revalidatePath } from "next/cache";
import { db } from "@/lib/db";
import { getAdmin } from "@/lib/session";
import { toObjectId } from "@/lib/admin";
import { parsePropertyForm } from "@/lib/propertyForm";

const properties = () => db.collection("properties");

// Fields that can be left empty in the form
const OPTIONAL = ["bedrooms", "bathrooms", "size", "yearBuilt", "parking", "furnished", "facing"];

// Show the change on the website and in the dashboard
function refreshPages() {
  revalidatePath("/properties", "layout");
  refresh();
}

// Add a new property. `data` = Object.fromEntries(formData)
export async function createProperty(data) {
  if (!(await getAdmin())) return { ok: false, error: "Only admins can do this." };

  const { property, error } = parsePropertyForm(data);
  if (error) return { ok: false, error };

  const result = await properties().insertOne({ ...property, createdAt: new Date() });
  refreshPages();
  return { ok: true, id: String(result.insertedId) };
}

// Save changes to a property
export async function updateProperty(id, data) {
  if (!(await getAdmin())) return { ok: false, error: "Only admins can do this." };
  const _id = toObjectId(id);
  if (!_id) return { ok: false, error: "Property not found." };

  const { property, error } = parsePropertyForm(data);
  if (error) return { ok: false, error };

  // Remove optional fields that were cleared in the form
  const unset = Object.fromEntries(OPTIONAL.filter((key) => !(key in property)).map((key) => [key, ""]));

  const result = await properties().updateOne(
    { _id },
    { $set: { ...property, updatedAt: new Date() }, ...(Object.keys(unset).length ? { $unset: unset } : {}) }
  );
  if (result.matchedCount === 0) return { ok: false, error: "Property not found." };

  // Keep the title in old requests up to date
  await db.collection("bookings").updateMany({ "property.id": id }, { $set: { "property.title": property.title } });

  refreshPages();
  return { ok: true, id };
}

// Delete a property. Open requests for it are cancelled.
export async function deleteProperty(id) {
  if (!(await getAdmin())) return { ok: false, error: "Only admins can do this." };
  const _id = toObjectId(id);
  if (!_id) return { ok: false, error: "Property not found." };

  const result = await properties().deleteOne({ _id });
  if (result.deletedCount === 0) return { ok: false, error: "Property not found." };

  await db.collection("bookings").updateMany(
    { "property.id": id, status: { $in: ["pending", "approved"] } },
    { $set: { status: "cancelled", note: "Property was removed", updatedAt: new Date() } }
  );

  refreshPages();
  return { ok: true };
}
