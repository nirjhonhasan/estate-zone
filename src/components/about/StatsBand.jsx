import CountUp from "@/components/motion/CountUp";
import Reveal from "@/components/motion/Reveal";
import { stats } from "./aboutData";

// Big numbers that count up
export default function StatsBand() {
  return (
    <section className="relative overflow-hidden border-y border-white/10 bg-gradient-to-b from-white/[0.03] to-transparent">
      <div className="pointer-events-none absolute top-1/2 left-1/2 size-[40rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/10 blur-3xl" />
      <div className="relative mx-auto grid max-w-7xl grid-cols-2 gap-y-12 px-4 py-20 sm:px-6 lg:grid-cols-4 lg:px-12">
        {stats.map((stat, i) => (
          <Reveal key={stat.label} delay={i * 120} className="text-center">
            <p className="bg-gradient-to-b from-amber-200 to-amber-500 bg-clip-text text-4xl font-semibold text-transparent sm:text-5xl md:text-6xl">
              <CountUp to={stat.value} suffix={stat.suffix} />
            </p>
            <p className="mt-3 text-[10px] uppercase tracking-[0.25em] text-white/50 sm:text-xs">
              {stat.label}
            </p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
