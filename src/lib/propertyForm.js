import { CATEGORIES, FACINGS, FURNISHING } from "@/lib/propertyOptions";

// Checks the "Add / Edit property" form and turns it into a database document.
// Returns { property } or { error }.
export function parsePropertyForm(data = {}) {
  const text = (key, max = 200) =>
    String(data[key] ?? "")
      .trim()
      .slice(0, max);
  const number = (key) => {
    const value = text(key);
    if (value === "") return undefined;
    const n = Number(value);
    return Number.isFinite(n) && n >= 0 ? n : NaN;
  };
  // One item per line (or comma separated)
  const list = (key, max) =>
    text(key, 5000)
      .split(/[\n,]/)
      .map((item) => item.trim())
      .filter(Boolean)
      .slice(0, max);

  const title = text("title", 120);
  const description = text("description", 3000);
  const price = number("price");
  const purpose = text("purpose");
  const category = text("category");
  const city = text("city", 60);
  const area = text("area", 60);
  const images = list("images", 12);

  if (title.length < 5) return { error: "Title must be at least 5 characters." };
  if (!price) return { error: "Please enter a valid price." };
  if (!["sale", "rent"].includes(purpose)) return { error: "Pick sale or rent." };
  if (!CATEGORIES.includes(category)) return { error: "Pick a category." };
  if (!city) return { error: "Please enter the city." };
  if (images.length === 0) return { error: "Add at least one image link." };
  if (images.some((url) => !/^https:\/\/\S+$/.test(url)))
    return { error: "Image links must start with https://" };

  const property = {
    title,
    description,
    price,
    purpose,
    category,
    location: { city, area },
    images,
    amenities: list("amenities", 30),
    featured: data.featured === "on",
  };

  // Optional numbers
  for (const key of ["bedrooms", "bathrooms", "size", "yearBuilt", "parking"]) {
    const value = number(key);
    if (Number.isNaN(value)) return { error: `"${key}" must be a number.` };
    if (value !== undefined) property[key] = value;
  }

  const furnished = text("furnished");
  if (furnished && FURNISHING.includes(furnished)) property.furnished = furnished;
  const facing = text("facing");
  if (facing && FACINGS.includes(facing)) property.facing = facing;

  return { property };
}
