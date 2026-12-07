import { shortPrice } from "@/lib/format";

// Turns the filters into small labels, e.g. ["Villa", "Dhaka", "3+ beds"].
// `remove` = what to clear when the chip's X is clicked.
export function getActiveFilters(filters) {
  const chips = [];

  if (filters.q) chips.push({ label: `"${filters.q}"`, remove: { q: "" } });
  if (filters.purpose)
    chips.push({
      label: filters.purpose === "rent" ? "For rent" : "For sale",
      remove: { purpose: "" },
    });
  if (filters.category) chips.push({ label: filters.category, remove: { category: "" } });
  if (filters.city) chips.push({ label: filters.city, remove: { city: "" } });
  if (filters.minPrice !== undefined || filters.maxPrice !== undefined) {
    const from = filters.minPrice !== undefined ? shortPrice(filters.minPrice) : "Any";
    const to = filters.maxPrice !== undefined ? shortPrice(filters.maxPrice) : "Any";
    chips.push({ label: `${from} – ${to}`, remove: { minPrice: "", maxPrice: "" } });
  }
  if (filters.beds) chips.push({ label: `${filters.beds}+ beds`, remove: { beds: "" } });

  return chips;
}
