"use server";

import { refresh } from "next/cache";
import { db } from "@/lib/db";
import { getAdmin } from "@/lib/session";
import { toObjectId } from "@/lib/admin";
import { getPropertyById } from "@/lib/properties";
import { paymentAmount } from "@/lib/bookingOptions";

// Approve or reject a pending request (admins only).
// Approving sets the amount the customer will pay (10% of the price, or 1 month's rent).
export async function reviewBooking(bookingId, decision, note = "") {
  const admin = await getAdmin();
  if (!admin) return { ok: false, error: "Only admins can do this." };
  if (!["approved", "rejected"].includes(decision))
    return { ok: false, error: "Unknown decision." };

  const _id = toObjectId(bookingId);
  const booking = _id && (await db.collection("bookings").findOne({ _id }));
  if (!booking) return { ok: false, error: "Request not found." };
  if (booking.status !== "pending")
    return { ok: false, error: "This request was already handled." };

  const update = {
    status: decision,
    note: String(note).trim().slice(0, 300),
    reviewedBy: { id: admin.id, name: admin.name },
    updatedAt: new Date(),
  };

  if (decision === "approved") {
    const property = await getPropertyById(booking.property.id);
    if (!property) return { ok: false, error: "The property no longer exists." };
    update.amount = paymentAmount(booking.type, property.price, property.purpose);
    update["property.purpose"] = property.purpose; // used for the payment label
  }

  await db.collection("bookings").updateOne({ _id, status: "pending" }, { $set: update });
  refresh();
  return { ok: true };
}
