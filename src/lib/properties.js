import { cache } from "react";
import { ObjectId } from "mongodb";
import { db } from "@/lib/db";

// Server-only helpers for the "properties" collection.
//
// A property document looks like this:
// {
//   title: "Modern apartment in Gulshan",
//   description: "...",
//   price: 8500000,               // number (BDT)
//   purpose: "sale" | "rent",
//   category: "apartment",        // apartment, house, villa, land...
//   location: { city: "Dhaka", area: "Gulshan" },
//   bedrooms: 3, bathrooms: 2, size: 1450,   // size in sqft
//   images: ["https://..."],
//   featured: true,
//   amenities: ["Lift", "Generator", ...],   // optional extra info
//   yearBuilt: 2021, parking: 1, furnished: "Semi-furnished", facing: "South",
//   createdAt: new Date(),
// }

const properties = () => db.collection("properties");

export const PAGE_SIZE = 12;

const SORTS = {
  newest: { createdAt: -1, _id: -1 },
  "price-asc": { price: 1, _id: -1 },
  "price-desc": { price: -1, _id: -1 },
};

// "12" -> 12, anything else -> undefined
function toNumber(value) {
  const n = Number(value);
  return value !== "" && Number.isFinite(n) && n >= 0 ? n : undefined;
}

// Read the URL (?category=villa&minPrice=...) into a clean filters object.
// The URL comes from the visitor, so every value is checked.
export function readFilters(searchParams = {}) {
  const get = (key) => {
    const value = searchParams[key];
    const text = Array.isArray(value) ? value[0] : value;
    return typeof text === "string" ? text.trim().slice(0, 100) : "";
  };

  return {
    q: get("q"),
    purpose: ["sale", "rent"].includes(get("purpose")) ? get("purpose") : "",
    category: get("category"),
    city: get("city"),
    minPrice: toNumber(get("minPrice")),
    maxPrice: toNumber(get("maxPrice")),
    beds: toNumber(get("beds")),
    sort: SORTS[get("sort")] ? get("sort") : "newest",
    page: Math.max(1, Math.floor(toNumber(get("page")) || 1)),
  };
}

// Make text safe to use inside a search pattern
function escapeRegex(text) {
  return text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

// Filters object -> MongoDB query
function toMongoQuery(filters) {
  const query = {};

  if (filters.q) {
    const search = new RegExp(escapeRegex(filters.q), "i");
    query.$or = [{ title: search }, { "location.city": search }, { "location.area": search }];
  }
  if (filters.purpose) query.purpose = filters.purpose;
  if (filters.category) query.category = filters.category;
  if (filters.city) query["location.city"] = filters.city;

  if (filters.minPrice !== undefined || filters.maxPrice !== undefined) {
    query.price = {};
    if (filters.minPrice !== undefined) query.price.$gte = filters.minPrice;
    if (filters.maxPrice !== undefined) query.price.$lte = filters.maxPrice;
  }
  if (filters.beds) query.bedrooms = { $gte: filters.beds };

  return query;
}

// Only the fields a card needs (plain values, safe to send to the browser)
export function toCard(doc) {
  return {
    id: doc._id.toString(),
    title: doc.title || "Untitled property",
    price: Number(doc.price) || 0,
    purpose: doc.purpose,
    category: doc.category,
    city: doc.location?.city,
    area: doc.location?.area,
    bedrooms: doc.bedrooms,
    bathrooms: doc.bathrooms,
    size: doc.size,
    image: doc.images?.[0] || null,
    featured: Boolean(doc.featured),
  };
}

// One page of properties that match the filters
export async function getProperties(filters) {
  const query = toMongoQuery(filters);

  const total = await properties().countDocuments(query);
  const pages = Math.max(1, Math.ceil(total / PAGE_SIZE));
  const page = Math.min(filters.page, pages);

  const docs = await properties()
    .find(query)
    .sort(SORTS[filters.sort])
    .skip((page - 1) * PAGE_SIZE)
    .limit(PAGE_SIZE)
    .toArray();

  return { items: docs.map(toCard), total, page, pages };
}

// Values for the sidebar, read from the database:
// all categories, all cities, lowest and highest price.
export async function getFilterOptions() {
  const [categories, cities, stats] = await Promise.all([
    properties().distinct("category"),
    properties().distinct("location.city"),
    properties()
      .aggregate([
        {
          $group: {
            _id: null,
            min: { $min: "$price" },
            max: { $max: "$price" },
            count: { $sum: 1 },
          },
        },
      ])
      .toArray(),
  ]);

  return {
    categories: categories.filter(Boolean).sort(),
    cities: cities.filter(Boolean).sort(),
    minPrice: stats[0]?.min ?? 0,
    maxPrice: stats[0]?.max ?? 0,
    total: stats[0]?.count ?? 0,
  };
}

// Every field of one property (for the details page and the API)
export function toDetails(doc) {
  return {
    ...toCard(doc),
    description: doc.description || "",
    images: Array.isArray(doc.images) ? doc.images.filter(Boolean) : [],
    amenities: Array.isArray(doc.amenities) ? doc.amenities : [],
    yearBuilt: doc.yearBuilt,
    parking: doc.parking,
    furnished: doc.furnished,
    facing: doc.facing,
    createdAt: doc.createdAt ? new Date(doc.createdAt).toISOString() : null,
  };
}

// One property by id, or null. `cache` = the page and its title share one database call.
export const getPropertyById = cache(async (id) => {
  if (!ObjectId.isValid(id)) return null;
  const doc = await properties().findOne({ _id: new ObjectId(id) });
  return doc ? toDetails(doc) : null;
});

// A few other homes of the same type (or in the same city)
export async function getSimilarProperties(property, limit = 4) {
  const docs = await properties()
    .find({
      _id: { $ne: new ObjectId(property.id) },
      $or: [{ category: property.category }, { "location.city": property.city }],
    })
    .sort({ featured: -1, createdAt: -1 })
    .limit(limit)
    .toArray();
  return docs.map(toCard);
}

// Cover photos for a list of property ids -> { id: imageUrl }
export async function getCoverImages(ids) {
  const objectIds = [...new Set(ids)]
    .filter((id) => ObjectId.isValid(id))
    .map((id) => new ObjectId(id));
  const docs = await properties()
    .find({ _id: { $in: objectIds } }, { projection: { images: 1 } })
    .toArray();
  return Object.fromEntries(docs.map((d) => [String(d._id), d.images?.[0] ?? null]));
}
