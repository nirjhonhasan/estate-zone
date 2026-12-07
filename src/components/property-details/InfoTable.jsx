import { formatPrice } from "@/lib/format";
import SectionTitle from "./SectionTitle";

// "Property details" list with every known value
export default function InfoTable({ property }) {
  const listed = property.createdAt
    ? new Date(property.createdAt).toLocaleDateString("en-GB", {
        day: "numeric",
        month: "long",
        year: "numeric",
      })
    : null;

  const rows = [
    ["Property ID", `EZ-${property.id.slice(-6).toUpperCase()}`],
    ["Type", property.category],
    ["Purpose", property.purpose === "rent" ? "For rent" : "For sale"],
    [
      property.purpose === "rent" ? "Rent" : "Price",
      formatPrice(property.price) + (property.purpose === "rent" ? " /month" : ""),
    ],
    ["Size", property.size != null ? `${property.size} sqft` : null],
    ["Bedrooms", property.bedrooms],
    ["Bathrooms", property.bathrooms],
    ["Furnishing", property.furnished],
    ["Facing", property.facing],
    ["Year built", property.yearBuilt],
    ["Parking", property.parking],
    ["Listed on", listed],
  ].filter(([, value]) => value != null && value !== "");

  return (
    <section>
      <SectionTitle label="Details">Property details</SectionTitle>
      <dl className="grid grid-cols-1 overflow-hidden rounded-2xl border border-white/10 sm:grid-cols-2">
        {rows.map(([label, value]) => (
          <div
            key={label}
            className="flex items-center justify-between gap-4 border-b border-white/5 px-5 py-3.5 text-sm sm:odd:border-r"
          >
            <dt className="text-white/50">{label}</dt>
            <dd className="text-right font-medium text-white capitalize">{value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
