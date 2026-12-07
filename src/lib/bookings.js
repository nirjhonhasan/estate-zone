import { db } from "@/lib/db";
import { getPropertyById } from "@/lib/properties";
import { VISIT_TIMES } from "@/lib/bookingOptions";

// Requests from customers, saved in the "bookings" collection:
//   visit = book a visit, buy = want to buy, rent = want to rent
// {
//   type, status: "pending",
//   property: { id, title }, user: { id, name, email },
//   phone, date, time, message, createdAt
// }

const bookings = () => db.collection("bookings");

// Today as "YYYY-MM-DD" (Bangladesh time)
export function today() {
  return new Date().toLocaleDateString("en-CA", { timeZone: "Asia/Dhaka" });
}

// Check the request and save it. Returns { ok, booking } or { ok: false, status, error }.
export async function createBooking(user, input = {}) {
  const fail = (error, status = 400) => ({ ok: false, status, error });

  const property = await getPropertyById(String(input.propertyId || ""));
  if (!property) return fail("This property no longer exists.", 404);

  const type = String(input.type || "");
  if (!["visit", "buy", "rent"].includes(type)) return fail("Unknown request type.");
  if (type === "buy" && property.purpose !== "sale") return fail("This property is not for sale.");
  if (type === "rent" && property.purpose !== "rent") return fail("This property is not for rent.");

  const phone = String(input.phone || "").trim();
  if (!/^\+?[\d\s-]{7,20}$/.test(phone)) return fail("Please enter a valid phone number.");

  // A date is needed for a visit, and for a rent (move-in date)
  const date = String(input.date || "");
  const needsDate = type === "visit" || type === "rent";
  if (needsDate) {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || Number.isNaN(Date.parse(date)))
      return fail("Please pick a date.");
    if (date < today()) return fail("Please pick a date in the future.");
  }

  const time = String(input.time || "");
  if (type === "visit" && !VISIT_TIMES.includes(time)) return fail("Please pick a visit time.");

  const message = String(input.message || "")
    .trim()
    .slice(0, 500);

  // One open request of each type per property is enough
  const existing = await bookings().findOne({
    "user.id": user.id,
    "property.id": property.id,
    type,
    status: "pending",
  });
  if (existing) return fail("You already sent this request. We'll contact you soon.", 409);

  const booking = {
    type,
    status: "pending",
    property: { id: property.id, title: property.title, purpose: property.purpose },
    user: { id: user.id, name: user.name, email: user.email },
    phone,
    date: needsDate ? date : null,
    time: type === "visit" ? time : null,
    message,
    createdAt: new Date(),
  };
  const result = await bookings().insertOne(booking);

  return { ok: true, booking: { ...booking, _id: undefined, id: result.insertedId.toString() } };
}

// All requests of one user, newest first
export async function getUserBookings(userId) {
  const docs = await bookings().find({ "user.id": userId }).sort({ createdAt: -1 }).toArray();
  return docs.map(({ _id, createdAt, updatedAt, payment, ...rest }) => ({
    ...rest,
    id: _id.toString(),
    createdAt: createdAt?.toISOString() ?? null,
    updatedAt: updatedAt?.toISOString() ?? null,
    payment: payment ? { ...payment, paidAt: payment.paidAt?.toISOString() ?? null } : null,
  }));
}

// One request of one user (for the payment page)
export async function getUserBooking(userId, bookingId) {
  const list = await getUserBookings(userId);
  return list.find((b) => b.id === bookingId) ?? null;
}
