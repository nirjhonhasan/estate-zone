"use server";

import { randomBytes } from "node:crypto";
import { refresh } from "next/cache";
import { db } from "@/lib/db";
import { getSession } from "@/lib/session";
import { toObjectId } from "@/lib/admin";
import { PAYMENT_METHODS } from "@/lib/bookingOptions";

// Pay for an approved buy / rent request.
// ⚠️ DEMO: no real money moves. Connect a real gateway (SSLCommerz, bKash API, Stripe) here later.
export async function payForBooking(bookingId, method) {
  const session = await getSession();
  if (!session) return { ok: false, error: "Please sign in first." };

  if (!PAYMENT_METHODS.some((m) => m.id === method)) return { ok: false, error: "Pick a payment method." };

  const _id = toObjectId(bookingId);
  const bookings = db.collection("bookings");
  const booking = _id && (await bookings.findOne({ _id, "user.id": session.user.id }));
  if (!booking) return { ok: false, error: "Request not found." };
  if (booking.type === "visit") return { ok: false, error: "Visits don't need a payment." };
  if (booking.status !== "approved") return { ok: false, error: "This request can't be paid right now." };

  const payment = {
    amount: booking.amount,
    method,
    transactionId: `EZ${randomBytes(5).toString("hex").toUpperCase()}`,
    paidAt: new Date(),
  };

  // Only change it if it is still "approved" (stops paying twice)
  const result = await bookings.updateOne(
    { _id, status: "approved" },
    { $set: { status: "paid", payment, updatedAt: new Date() } }
  );
  if (result.modifiedCount === 0) return { ok: false, error: "This request was already paid." };

  await db.collection("payments").insertOne({
    ...payment,
    bookingId,
    type: booking.type,
    property: booking.property,
    user: booking.user,
  });

  refresh();
  return { ok: true, transactionId: payment.transactionId };
}
