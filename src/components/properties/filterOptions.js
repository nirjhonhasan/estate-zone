// Fixed choices for the filters (categories and cities come from the database)

export const purposeOptions = [
  { label: "All", value: "" },
  { label: "Buy", value: "sale" },
  { label: "Rent", value: "rent" },
];

export const bedOptions = [
  { label: "Any", value: "" },
  { label: "1+", value: "1" },
  { label: "2+", value: "2" },
  { label: "3+", value: "3" },
  { label: "4+", value: "4" },
];

export const sortOptions = [
  { label: "Newest first", value: "newest" },
  { label: "Price: low to high", value: "price-asc" },
  { label: "Price: high to low", value: "price-desc" },
];
