"use server";

import { refresh } from "next/cache";
import { db } from "@/lib/db";
import { getAdmin } from "@/lib/session";
import { toObjectId } from "@/lib/admin";

// Make a user an admin, or a customer again (admins only)
export async function setUserRole(userId, role) {
  const admin = await getAdmin();
  if (!admin) return { ok: false, error: "Only admins can do this." };
  if (!["admin", "customer"].includes(role)) return { ok: false, error: "Unknown role." };
  if (userId === admin.id) return { ok: false, error: "You can't change your own role." };

  const _id = toObjectId(userId);
  if (!_id) return { ok: false, error: "User not found." };

  const result = await db
    .collection("user")
    .updateOne({ _id }, { $set: { role, updatedAt: new Date() } });
  if (result.matchedCount === 0) return { ok: false, error: "User not found." };

  refresh();
  return { ok: true };
}
