"use server";

import { refresh, revalidatePath } from "next/cache";
import { getAdmin } from "@/lib/session";
import { toObjectId } from "@/lib/admin";
import { parsePropertyForm } from "@/lib/propertyForm";
import { serverFetch } from "@/lib/token/serverToken";

// Show the change on the website and in the dashboard
function refreshPages() {
  revalidatePath("/properties", "layout");
  refresh();
}

// Add a new property. `data` = Object.fromEntries(formData)
// Saved by estate-server (POST /api/properties), which checks the admin's JWT again.
export async function createProperty(data) {
  if (!(await getAdmin())) return { ok: false, error: "Only admins can do this." };

  const { property, error } = parsePropertyForm(data);
  if (error) return { ok: false, error };

  try {
    const { id } = await serverFetch("/api/properties", { method: "POST", body: property });
    refreshPages();
    return { ok: true, id };
  } catch (apiError) {
    return { ok: false, error: apiError.message };
  }
}

// Save changes to a property (estate-server: PATCH /api/properties/:id)
export async function updateProperty(id, data) {
  if (!(await getAdmin())) return { ok: false, error: "Only admins can do this." };
  if (!toObjectId(id)) return { ok: false, error: "Property not found." };

  const { property, error } = parsePropertyForm(data);
  if (error) return { ok: false, error };

  try {
    await serverFetch(`/api/properties/${id}`, { method: "PATCH", body: property });
    refreshPages();
    return { ok: true, id };
  } catch (apiError) {
    return { ok: false, error: apiError.message };
  }
}

// Deleting happens in the browser: PropertiesTable calls estate-server with the admin's JWT (clientToken.js).
