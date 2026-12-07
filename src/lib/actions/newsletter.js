"use server";

import { db } from "@/lib/db";

// Saves an email to the "newsletter" collection (no duplicates).
// Anyone can call this, so we check the email here.
export async function subscribeNewsletter(data) {
  const email = String(data.email || "")
    .trim()
    .toLowerCase();

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 120) {
    return { ok: false, error: "Please enter a valid email." };
  }

  await db
    .collection("newsletter")
    .updateOne({ email }, { $setOnInsert: { email, createdAt: new Date() } }, { upsert: true });

  return { ok: true };
}
