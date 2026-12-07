"use server";

import { refresh } from "next/cache";
import { db } from "@/lib/db";
import { getAdmin } from "@/lib/session";
import { toObjectId } from "@/lib/admin";

// Mark a contact message as read / new again (admins only)
export async function setMessageStatus(messageId, status) {
  if (!(await getAdmin())) return { ok: false, error: "Only admins can do this." };
  if (!["new", "read"].includes(status)) return { ok: false, error: "Unknown status." };
  const _id = toObjectId(messageId);
  if (!_id) return { ok: false, error: "Message not found." };

  await db.collection("contactMessages").updateOne({ _id }, { $set: { status } });
  refresh();
  return { ok: true };
}
