import { MapPin, Navigation } from "lucide-react";
import Reveal from "@/components/motion/Reveal";
import { office } from "./contactInfo";

// "Visit our office": dark map with a glass address card on top
export default function OfficeMap() {
  const query = encodeURIComponent(office.mapQuery);

  return (
    <section className="mx-auto max-w-7xl px-4 pt-24 sm:px-6 lg:px-12">
      <Reveal
        from="scale"
        className="relative h-[420px] overflow-hidden rounded-3xl border border-white/10 sm:h-[460px]"
      >
        {/* Google map, recolored dark to match the site.
            It is moved up 112px so Google's own address box at the top stays hidden,
            so the map center (and our pin) sits 56px above the middle of the box. */}
        <iframe
          title={`Map of ${office.name}`}
          src={`https://maps.google.com/maps?q=${query}&z=15&output=embed`}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="-mt-28 block h-[532px] w-full border-0 [filter:invert(92%)_hue-rotate(180deg)_saturate(0.6)_brightness(0.9)] sm:h-[572px]"
        />
        {/* Soft dark edges so the map melts into the page */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-background via-transparent to-background/40" />

        {/* Pulsing pin in the middle */}
        <div className="pointer-events-none absolute top-[calc(50%-56px)] left-1/2 -translate-x-1/2 -translate-y-full">
          <span className="absolute top-full left-1/2 size-16 -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/30 animate-ping-slow" />
          <MapPin className="relative size-10 fill-primary text-black drop-shadow-[0_8px_16px_rgba(251,191,36,0.5)] animate-bounce" />
        </div>

        {/* Address card */}
        <div className="absolute inset-x-3 bottom-3 rounded-2xl border border-white/10 bg-black/70 p-5 backdrop-blur-xl sm:inset-x-auto sm:bottom-6 sm:left-6 sm:max-w-sm sm:p-6">
          <p className="text-[10px] uppercase tracking-[0.3em] text-primary">Visit our office</p>
          <h2 className="mt-2 text-xl text-white sm:text-2xl">{office.name}</h2>
          <p className="mt-1 flex items-start gap-2 text-sm text-white/60">
            <MapPin className="mt-0.5 size-4 shrink-0 text-primary" /> {office.address}
          </p>
          <a
            href={`https://www.google.com/maps/dir/?api=1&destination=${query}`}
            target="_blank"
            rel="noopener noreferrer"
            className="group mt-5 inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-medium text-black transition-all hover:bg-amber-300 hover:shadow-lg hover:shadow-primary/30"
          >
            <Navigation className="size-4 transition-transform duration-300 group-hover:rotate-45" />{" "}
            Get directions
          </a>
        </div>
      </Reveal>
    </section>
  );
}
