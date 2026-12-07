import { db } from "@/lib/db";
import { toCard } from "@/lib/properties";

// Server-only data for the homepage sections.

const properties = () => db.collection("properties");

// Featured homes first, then the newest ones (for the "Featured" section)
export async function getFeaturedProperties(limit = 6) {
  const docs = await properties()
    .find()
    .sort({ featured: -1, createdAt: -1, _id: -1 })
    .limit(limit)
    .toArray();
  return docs.map(toCard);
}

// Shared pipeline: group homes by a field, count them and keep one cover photo
function groupWithCover(field) {
  return [
    { $match: { [field]: { $nin: [null, ""] } } },
    { $sort: { featured: -1, createdAt: -1 } },
    {
      $group: {
        _id: `$${field}`,
        count: { $sum: 1 },
        image: { $first: { $arrayElemAt: ["$images", 0] } },
        // Lowest sale price (rent prices are per month, so they are skipped)
        minPrice: { $min: { $cond: [{ $eq: ["$purpose", "sale"] }, "$price", null] } },
      },
    },
    { $sort: { count: -1, _id: 1 } },
  ];
}

// [{ name: "apartment", count: 11, image: "https://...", minPrice: 2500000 }, ...]
export async function getCategoryStats() {
  const rows = await properties().aggregate(groupWithCover("category")).toArray();
  return rows.map(({ _id, ...rest }) => ({ name: _id, ...rest }));
}

// The cities with the most homes (same shape as above)
export async function getCityStats(limit = 5) {
  const rows = await properties()
    .aggregate([...groupWithCover("location.city"), { $limit: limit }])
    .toArray();
  return rows.map(({ _id, ...rest }) => ({ name: _id, ...rest }));
}

// Real numbers for the stats band (all about the listings)
export async function getHomeStats() {
  const [homes, forRent, cities, types] = await Promise.all([
    properties().countDocuments(),
    properties().countDocuments({ purpose: "rent" }),
    properties().distinct("location.city"),
    properties().distinct("category"),
  ]);
  return {
    homes,
    forRent,
    cities: cities.filter(Boolean).length,
    types: types.filter(Boolean).length,
  };
}
