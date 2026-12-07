import Image from "next/image";
import Link from "next/link";
import { Camera, ChevronRight, Handshake, ShieldCheck } from "lucide-react";
import HeroSearch from "./HeroSearch";
import Container from "@/components/layout/Container";

const promises = [
  { icon: ShieldCheck, label: "Verified listings" },
  { icon: Camera, label: "Real photos" },
  { icon: Handshake, label: "Trusted agents" },
];

// Big cinematic header on top of the properties page
export default function PropertiesHero() {
  return (
    <section className="relative overflow-hidden pt-28 pb-10 sm:pb-12">
      {/* Photo that slowly zooms */}
      <Image
        src="https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=1920&q=80"
        alt=""
        fill
        priority
        sizes="100vw"
        className="animate-ken-burns object-cover"
      />
      {/* Dark layers so the text is easy to read */}
      <div className="absolute inset-0 bg-gradient-to-r from-black via-black/80 to-black/40" />
      <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black to-transparent" />
      <div className="pointer-events-none absolute -bottom-32 -left-32 size-96 animate-orb rounded-full bg-primary/20 blur-3xl" />
      {/* Moving light streak */}
      <div className="pointer-events-none absolute inset-y-0 left-1/3 w-1/3 animate-light-sweep bg-gradient-to-r from-transparent via-white/5 to-transparent" />

      {/* Text on the left, search on the right (big screens). Stacked on phones. */}
      <Container className="relative grid grid-cols-1 gap-8 lg:grid-cols-2 lg:items-end">
        <div className="min-w-0">
          {/* Breadcrumb */}
          <nav className="flex items-center gap-2 text-xs text-white/50 animate-in fade-in duration-700">
            <Link href="/" className="transition-colors hover:text-primary">
              Home
            </Link>
            <ChevronRight className="size-3" />
            <span className="text-primary">Properties</span>
          </nav>

          <h1 className="mt-4 text-3xl leading-tight font-light text-white animate-in fade-in slide-in-from-bottom-6 delay-150 duration-1000 fill-mode-both sm:text-4xl lg:text-5xl">
            Find a place that feels like{" "}
            <span className="bg-gradient-to-r from-amber-200 via-primary to-amber-500 bg-clip-text pr-2 font-medium text-transparent italic">
              home
            </span>
          </h1>

          <p className="mt-3 max-w-xl text-sm leading-relaxed text-white/60 animate-in fade-in slide-in-from-bottom-4 delay-300 duration-1000 fill-mode-both">
            Apartments, houses, villas and land. Filter by price, type and area.
          </p>
        </div>

        <div className="min-w-0 animate-in fade-in slide-in-from-bottom-4 delay-500 duration-1000 fill-mode-both lg:max-w-xl lg:justify-self-end lg:w-full">
          <HeroSearch />

          {/* Small promises (hidden on small phones to save space) */}
          <ul className="mt-4 hidden flex-wrap gap-2 sm:flex">
            {promises.map(({ icon: Icon, label }) => (
              <li
                key={label}
                className="flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-xs text-white/70 backdrop-blur-md"
              >
                <Icon className="size-3.5 text-primary" />
                {label}
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}
