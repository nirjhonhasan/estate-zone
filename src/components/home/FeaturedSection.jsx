import { connection } from "next/server";
import Reveal from "@/components/motion/Reveal";
import PropertyCard from "@/components/properties/PropertyCard";
import { getFeaturedProperties } from "@/lib/home";
import SectionHeading from "./SectionHeading";
import Container from "@/components/layout/Container";

// Hand-picked homes from the database, cards appear one after another
export default async function FeaturedSection() {
  await connection();
  const homes = await getFeaturedProperties(6);
  if (homes.length === 0) return null;

  return (
    <section className="relative w-full overflow-hidden py-24 md:py-32">
      {/* Soft gold glow behind the cards */}
      <div className="pointer-events-none absolute top-1/3 right-0 size-[36rem] translate-x-1/3 rounded-full bg-primary/10 blur-3xl" />

      <Container className="relative">
        <SectionHeading
          eyebrow="Featured homes"
          title={
            <>
              Picked by our team, <span className="text-primary">loved by families</span>
            </>
          }
          text="Fresh, checked and ready for a visit."
          link={{ href: "/properties", label: "See all homes" }}
        />

        <div className="relative grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3">
          {homes.map((home, i) => (
            <Reveal key={home.id} delay={(i % 3) * 150} className="h-full">
              <PropertyCard property={home} />
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
