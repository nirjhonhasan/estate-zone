import Image from "next/image";
import Link from "next/link";
import { connection } from "next/server";
import { ArrowRight, MapPin } from "lucide-react";
import Reveal from "@/components/motion/Reveal";
import { getCityStats } from "@/lib/home";
import { propertiesUrl } from "@/components/properties/propertiesUrl";
import { cn } from "@/lib/utils";
import SectionHeading from "./SectionHeading";
import Container from "@/components/layout/Container";

// Bento grid of the cities with the most homes (from the database).
// The first city gets the big tile.
export default async function CitiesSection() {
  await connection();
  const cities = await getCityStats(5);
  if (cities.length === 0) return null;

  return (
    <Container as="section" className="py-24 md:py-32">
      <SectionHeading
        center
        eyebrow="Explore by city"
        title={
          <>
            Homes in the places <span className="text-primary">you love</span>
          </>
        }
        text="From busy city streets to quiet green hills."
      />

      <div className="grid auto-rows-[14rem] grid-cols-1 gap-4 sm:grid-cols-2 lg:auto-rows-[15rem] lg:grid-cols-4">
        {cities.map((city, i) => (
          <Reveal
            key={city.name}
            from="scale"
            delay={i * 120}
            className={cn(i === 0 && "sm:col-span-2 sm:row-span-2")}
          >
            <Link
              href={propertiesUrl({ city: city.name })}
              className="group relative block size-full overflow-hidden rounded-3xl border border-white/10"
            >
              {city.image && (
                <Image
                  src={city.image}
                  alt={city.name}
                  fill
                  unoptimized
                  sizes="(min-width: 1024px) 50vw, 100vw"
                  className="object-cover transition-transform duration-1000 group-hover:scale-110"
                />
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent transition-colors duration-500 group-hover:from-black" />

              {/* Count pill */}
              <span className="absolute top-4 right-4 rounded-full border border-white/20 bg-black/40 px-3 py-1 text-xs text-white backdrop-blur-md">
                {city.count} {city.count === 1 ? "home" : "homes"}
              </span>

              <div className="absolute inset-x-0 bottom-0 p-6">
                <p className="flex items-center gap-1.5 text-xs uppercase tracking-[0.25em] text-primary">
                  <MapPin className="size-3.5" /> Bangladesh
                </p>
                <h3
                  className={cn(
                    "mt-2 font-light text-white",
                    i === 0 ? "text-4xl md:text-5xl" : "text-2xl",
                  )}
                >
                  {city.name}
                </h3>
                {/* "Explore" slides in from the left on hover */}
                <span className="mt-3 flex items-center gap-2 text-sm text-white/70 transition-all duration-500 sm:-translate-x-3 sm:opacity-0 sm:group-hover:translate-x-0 sm:group-hover:opacity-100">
                  Explore homes <ArrowRight className="size-4 text-primary" />
                </span>
              </div>
            </Link>
          </Reveal>
        ))}
      </div>
    </Container>
  );
}
