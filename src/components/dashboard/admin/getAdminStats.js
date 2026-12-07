import { db } from "@/lib/db";

// Read numbers and recent users from MongoDB (admin only)
export async function getAdminStats() {
  const users = db.collection("user");
  const weekAgo = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000);

  const bookings = db.collection("bookings");

  const [
    totalUsers,
    admins,
    newThisWeek,
    properties,
    recent,
    pending,
    approved,
    paid,
    revenue,
    newMessages,
    subscribers,
  ] = await Promise.all([
    users.countDocuments(),
    users.countDocuments({ role: "admin" }),
    users.countDocuments({ createdAt: { $gte: weekAgo } }),
    db.collection("properties").countDocuments(),
    users.find().sort({ createdAt: -1 }).limit(6).toArray(),
    bookings.countDocuments({ status: "pending" }),
    bookings.countDocuments({ status: "approved" }),
    bookings.countDocuments({ status: "paid" }),
    // Revenue = money paid minus money refunded
    db
      .collection("payments")
      .aggregate([
        {
          $group: {
            _id: null,
            total: { $sum: { $subtract: ["$amount", { $ifNull: ["$refunded", 0] }] } },
          },
        },
      ])
      .toArray(),
    db.collection("contactMessages").countDocuments({ status: "new" }),
    db.collection("newsletter").countDocuments(),
  ]);

  // The 5 newest requests that wait for a decision
  const pendingDocs = await bookings
    .find({ status: "pending" })
    .sort({ createdAt: -1 })
    .limit(5)
    .toArray();
  const pendingList = pendingDocs.map((b) => ({
    id: String(b._id),
    type: b.type,
    property: b.property,
    user: b.user,
    createdAt: b.createdAt?.toISOString() ?? null,
  }));

  // Turn MongoDB documents into plain objects (safe to send to components)
  const recentUsers = recent.map((u) => ({
    id: String(u._id),
    name: u.name,
    email: u.email,
    image: u.image || null,
    role: u.role || "customer",
    createdAt: u.createdAt?.toISOString() ?? null,
  }));

  return {
    totalUsers,
    admins,
    customers: totalUsers - admins,
    newThisWeek,
    properties,
    recentUsers,
    bookings: { pending, approved, paid },
    revenue: revenue[0]?.total ?? 0,
    newMessages,
    subscribers,
    pendingList,
  };
}
