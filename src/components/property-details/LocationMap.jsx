import { MapPin } from "lucide-react";
import SectionTitle from "./SectionTitle";

// Google map of the area (no API key needed). Dark filter to match the site.
export default function LocationMap({ area, city }) {
  const place = [area, city, "Bangladesh"].filter(Boolean).join(", ");
  const src = `https://maps.google.com/maps?q=${encodeURIComponent(place)}&z=14&output=embed`;

  return (
    <section>
      <SectionTitle label="Location">Where it is</SectionTitle>
      <div className="relative overflow-hidden rounded-3xl border border-white/10">
        <iframe
          title={`Map of ${place}`}
          src={src}
          loading="lazy"
          className="h-72 w-full [filter:invert(90%)_hue-rotate(180deg)_saturate(0.6)] sm:h-96"
        />
        <div className="pointer-events-none absolute bottom-4 left-4 flex max-w-[calc(100%-2rem)] items-center gap-2 rounded-full bg-black/70 px-4 py-2 text-xs text-white backdrop-blur-md">
          <MapPin className="size-4 shrink-0 text-primary" />
          <span className="truncate">{place}</span>
        </div>
      </div>
      <p className="mt-3 text-xs text-white/40">
        The map shows the area. We share the exact address after you book a visit.
      </p>
    </section>
  );
}
