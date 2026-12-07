// Builds a "/properties?..." link from filters.
// Empty values and defaults are left out, so links stay short.
//   propertiesUrl(filters, { sort: "price-asc" })
export function propertiesUrl(filters = {}, changes = {}) {
  const all = { ...filters, ...changes };
  const params = new URLSearchParams();

  for (const key of [
    "q",
    "purpose",
    "category",
    "city",
    "minPrice",
    "maxPrice",
    "beds",
    "sort",
    "page",
  ]) {
    const value = all[key];
    if (value === undefined || value === null || value === "") continue;
    if (key === "sort" && value === "newest") continue;
    if (key === "page" && Number(value) <= 1) continue;
    params.set(key, value);
  }

  const query = params.toString();
  return query ? `/properties?${query}` : "/properties";
}
