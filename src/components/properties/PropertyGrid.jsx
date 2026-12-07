import Reveal from "@/components/motion/Reveal";
import PropertyCard from "./PropertyCard";

// The cards: 1 per row on phones, 2 on tablets, 3 on desktop. Each row fades in left to right.
export default function PropertyGrid({ items }) {
  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3">
      {items.map((property, i) => (
        <Reveal key={property.id} delay={(i % 3) * 100} className="h-full">
          <PropertyCard property={property} />
        </Reveal>
      ))}
    </div>
  );
}
