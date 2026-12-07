import Image from "next/image";
import Link from "next/link";
import { connection } from "next/server";
import { ArrowUpRight } from "lucide-react";
import Reveal from "@/components/motion/Reveal";
import { getCategoryStats } from "@/lib/home";
import { shortPrice } from "@/lib/format";
import { propertiesUrl } from "@/components/properties/propertiesUrl";
import SectionHeading from "./SectionHeading";
import { categoryFallbacks } from "./homeData";
import Container from "@/components/layout/Container";

// "Browse by type": photo panels that grow wider on hover (big screens),
// and a swipeable row on phones. Counts come from the database.
export default async function CategorySection() {
  await connection();
  const categories = await getCategoryStats();
  if (categories.length === 0) return null;

  return (
    <Container as="section" className="py-24 md:py-32">
      <SectionHeading
        eyebrow="Browse by type"
        title={
          <>
            What kind of place <span className="text-primary">are you dreaming of?</span>
          </>
        }
        link={{ href: "/properties", label: "All properties" }}
      />

      <Reveal from="scale">
        <div className="-mx-4 flex snap-x snap-mandatory scroll-px-4 gap-4 sm:scroll-px-6 overflow-x-auto px-4 pb-4 [scrollbar-width:none] sm:-mx-6 sm:px-6 lg:mx-0 lg:h-[30rem] lg:overflow-visible lg:px-0 lg:pb-0">
          {categories.map((cat, i) => (
            <Link
              key={cat.name}
              href={propertiesUrl({ category: cat.name })}
              className="group relative h-96 w-[75%] shrink-0 snap-start overflow-hidden rounded-3xl border border-white/10 sm:w-[45%] lg:h-full lg:w-auto lg:flex-1 lg:transition-[flex-grow] lg:duration-700 lg:ease-[cubic-bezier(0.22,1,0.36,1)] lg:hover:flex-[2.2]"
            >
              <Image
                src={cat.image || categoryFallbacks[cat.name] || categoryFallbacks.house}
                alt={`${cat.name} homes`}
                fill
                unoptimized
                sizes="(min-width: 1024px) 40vw, 75vw"
                className="object-cover transition-transform duration-1000 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent" />

              {/* Big faded number in the corner */}
              <span className="absolute top-4 left-5 text-6xl font-semibold text-transparent [-webkit-text-stroke:1px_rgba(255,255,255,0.25)]">
                0{i + 1}
              </span>

              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-6">
                <div className="min-w-0">
                  <h3 className="text-2xl font-light text-white capitalize">{cat.name}</h3>
                  <p className="mt-1 text-sm text-white/60">
                    {cat.count} {cat.count === 1 ? "home" : "homes"}
                  </p>
                  {/* Extra line that slides in on hover */}
                  <p className="mt-2 max-h-0 overflow-hidden text-xs text-primary opacity-0 transition-all duration-500 group-hover:max-h-6 group-hover:opacity-100">
                    {cat.minPrice ? `Buy from ${shortPrice(cat.minPrice)}` : "See all homes"}
                  </p>
                </div>
                <span className="flex size-11 shrink-0 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white backdrop-blur-md transition-all duration-500 group-hover:rotate-45 group-hover:border-primary group-hover:bg-primary group-hover:text-black">
                  <ArrowUpRight className="size-5" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </Reveal>
    </Container>
  );
}
