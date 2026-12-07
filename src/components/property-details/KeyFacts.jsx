import { Bath, BedDouble, CalendarDays, Car, LayoutGrid, Ruler } from "lucide-react";

// Row of tiles: beds, baths, size, type, year, parking (only the ones we know)
export default function KeyFacts({ property }) {
  const facts = [
    { icon: BedDouble, label: "Bedrooms", value: property.bedrooms },
    { icon: Bath, label: "Bathrooms", value: property.bathrooms },
    { icon: Ruler, label: "Size", value: property.size != null ? `${property.size} sqft` : null },
    { icon: LayoutGrid, label: "Type", value: property.category },
    { icon: CalendarDays, label: "Year built", value: property.yearBuilt },
    {
      icon: Car,
      label: "Parking",
      value:
        property.parking != null
          ? `${property.parking} car${property.parking === 1 ? "" : "s"}`
          : null,
    },
  ].filter((fact) => fact.value != null && fact.value !== "");

  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
      {facts.map(({ icon: Icon, label, value }) => (
        <div
          key={label}
          className="group flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.03] p-4 transition-colors hover:border-primary/40"
        >
          <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-black">
            <Icon className="size-5" />
          </span>
          <div className="min-w-0">
            <p className="text-[10px] uppercase tracking-wider text-white/40">{label}</p>
            <p className="truncate text-sm font-medium text-white capitalize">{value}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
