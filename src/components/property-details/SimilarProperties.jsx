import Link from "next/link";
import { ArrowRight } from "lucide-react";
import PropertyGrid from "@/components/properties/PropertyGrid";
import SectionTitle from "./SectionTitle";

// "You may also like" cards at the bottom
export default function SimilarProperties({ items }) {
  if (items.length === 0) return null;

  return (
    <section className="mt-24">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <SectionTitle label="More homes">You may also like</SectionTitle>
        <Link
          href="/properties"
          className="group mb-5 flex items-center gap-2 text-sm text-white/60 transition-colors hover:text-primary"
        >
          See all properties
          <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
        </Link>
      </div>
      <PropertyGrid items={items} />
    </section>
  );
}
