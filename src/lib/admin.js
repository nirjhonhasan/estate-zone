import { ObjectId } from "mongodb";
import { db } from "@/lib/db";

// Data for the admin pages (call these only after requireAdmin()).
// Every function returns plain objects (strings instead of ObjectId / Date).

const iso = (date) => (date ? new Date(date).toISOString() : null);

// All users + how many requests each one sent
export async function getAllUsers() {
  const [users, counts] = await Promise.all([
    db.collection("user").find().sort({ createdAt: -1 }).toArray(),
    db
      .collection("bookings")
      .aggregate([{ $group: { _id: "$user.id", count: { $sum: 1 } } }])
      .toArray(),
  ]);
  const bookingsByUser = Object.fromEntries(counts.map((c) => [c._id, c.count]));

  return users.map((u) => ({
    id: String(u._id),
    name: u.name,
    email: u.email,
    image: u.image || null,
    role: u.role || "customer",
    createdAt: iso(u.createdAt),
    bookings: bookingsByUser[String(u._id)] || 0,
  }));
}

// All properties for the admin table
export async function getAllProperties() {
  const docs = await db.collection("properties").find().sort({ createdAt: -1 }).toArray();
  return docs.map((p) => ({
    id: String(p._id),
    title: p.title,
    price: Number(p.price) || 0,
    purpose: p.purpose,
    category: p.category,
    city: p.location?.city,
    area: p.location?.area,
    image: p.images?.[0] || null,
    featured: Boolean(p.featured),
    createdAt: iso(p.createdAt),
  }));
}

// All visit / buy / rent requests
export async function getAllBookings() {
  const docs = await db.collection("bookings").find().sort({ createdAt: -1 }).toArray();
  return docs.map(({ _id, createdAt, updatedAt, payment, ...rest }) => ({
    ...rest,
    id: String(_id),
    createdAt: iso(createdAt),
    updatedAt: iso(updatedAt),
    payment: payment ? { ...payment, paidAt: iso(payment.paidAt) } : null,
  }));
}

// Messages from the contact page
export async function getAllMessages() {
  const docs = await db.collection("contactMessages").find().sort({ createdAt: -1 }).toArray();
  return docs.map(({ _id, createdAt, ...rest }) => ({
    ...rest,
    id: String(_id),
    createdAt: iso(createdAt),
  }));
}

// Newsletter emails
export async function getSubscribers() {
  const docs = await db.collection("newsletter").find().sort({ createdAt: -1 }).toArray();
  return docs.map((d) => ({ id: String(d._id), email: d.email, createdAt: iso(d.createdAt) }));
}

export function toObjectId(id) {
  return ObjectId.isValid(id) ? new ObjectId(id) : null;
}
