import Reveal from "@/components/motion/Reveal";
import SpotlightCard from "@/components/motion/SpotlightCard";
import { values } from "./aboutData";

// What we believe in. Cards light up where the mouse is.
export default function ValuesSection() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-24 sm:px-6 md:py-32 lg:px-12">
      <Reveal className="mx-auto mb-16 max-w-2xl text-center">
        <p className="text-xs uppercase tracking-[0.35em] text-primary">What we stand for</p>
        <h2 className="mt-4 text-4xl font-light text-white md:text-5xl">Our values</h2>
      </Reveal>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {values.map((value, i) => (
          <Reveal key={value.title} delay={i * 120} className="min-w-0">
            <SpotlightCard className="h-full p-8">
              <span className="pointer-events-none absolute -right-2 -bottom-6 text-8xl font-semibold text-white/[0.04] transition-colors duration-500 group-hover:text-primary/10">
                0{i + 1}
              </span>
              <div className="mb-6 flex size-14 items-center justify-center rounded-2xl bg-gradient-to-br from-amber-300 to-amber-600 text-black shadow-lg shadow-amber-500/20 transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-110">
                <value.icon className="size-6" />
              </div>
              <h3 className="text-xl text-white">{value.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-white/55">{value.text}</p>
            </SpotlightCard>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
