import Reveal from "@/components/motion/Reveal";
import PropertyCard from "./PropertyCard";

// The cards, 1 / 2 / 3 per row. Each one fades in.
export default function PropertyGrid({ items }) {
  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4">
      {items.map((property, i) => (
        <Reveal key={property.id} delay={(i % 4) * 100} className="h-full">
          <PropertyCard property={property} />
        </Reveal>
      ))}
    </div>
  );
}
