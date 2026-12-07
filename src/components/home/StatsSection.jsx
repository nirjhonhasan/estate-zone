import { connection } from "next/server";
import { Building2, KeyRound, LayoutGrid, MapPinned } from "lucide-react";
import CountUp from "@/components/motion/CountUp";
import Reveal from "@/components/motion/Reveal";
import { getHomeStats } from "@/lib/home";
import Container from "@/components/layout/Container";

// Live numbers from the database that count up when seen
export default async function StatsSection() {
  await connection();
  const stats = await getHomeStats();

  const items = [
    { icon: Building2, value: stats.homes, label: "Homes listed" },
    { icon: MapPinned, value: stats.cities, label: "Cities covered" },
    { icon: LayoutGrid, value: stats.types, label: "Property types" },
    { icon: KeyRound, value: stats.forRent, label: "Homes for rent" },
  ];

  return (
    <section className="relative w-full overflow-hidden border-y border-white/10 bg-gradient-to-b from-white/[0.03] to-transparent">
      <div className="pointer-events-none absolute top-1/2 left-1/2 size-[40rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/10 blur-3xl" />

      <Container className="relative grid grid-cols-2 lg:grid-cols-4">
        {items.map(({ icon: Icon, value, label }, i) => (
          <Reveal
            key={label}
            delay={i * 120}
            className="group border-white/10 px-4 py-14 text-center odd:border-r max-lg:[&:nth-child(-n+2)]:border-b lg:border-r lg:last:border-r-0"
          >
            <Icon className="mx-auto size-6 text-primary transition-transform duration-500 group-hover:-translate-y-1 group-hover:scale-110" />
            <p className="mt-4 bg-gradient-to-b from-amber-100 to-amber-500 bg-clip-text text-4xl font-semibold text-transparent sm:text-5xl md:text-6xl">
              <CountUp to={value} />
            </p>
            <p className="mt-3 text-[10px] uppercase tracking-[0.25em] text-white/50 sm:text-xs">
              {label}
            </p>
          </Reveal>
        ))}
      </Container>
    </section>
  );
}
