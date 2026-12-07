import { CircleCheck } from "lucide-react";
import SectionTitle from "./SectionTitle";

// List of features like "Lift", "Swimming pool"
export default function Amenities({ items }) {
  if (items.length === 0) return null;

  return (
    <section>
      <SectionTitle label="Features">What this place offers</SectionTitle>
      <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        {items.map((item) => (
          <li
            key={item}
            className="flex items-center gap-3 rounded-xl border border-white/5 bg-white/[0.02] px-4 py-3 text-sm text-white/80"
          >
            <CircleCheck className="size-4 shrink-0 text-primary" />
            {item}
          </li>
        ))}
      </ul>
    </section>
  );
}
