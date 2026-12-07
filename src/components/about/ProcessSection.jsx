import Reveal from "@/components/motion/Reveal";
import { steps } from "./aboutData";

// "How we help you": 4 steps on a gold line
export default function ProcessSection() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-24 sm:px-6 md:py-32 lg:px-12">
      <div className="grid grid-cols-1 gap-16 lg:grid-cols-[1fr_1.4fr]">
        <Reveal className="min-w-0 lg:sticky lg:top-32 lg:self-start">
          <p className="text-xs uppercase tracking-[0.35em] text-primary">How we work</p>
          <h2 className="mt-4 text-4xl font-light leading-tight text-white md:text-5xl">
            From first hello to <span className="text-primary">your new keys</span>
          </h2>
          <p className="mt-6 max-w-md text-white/55">
            A simple journey with a real person by your side at every step.
          </p>
        </Reveal>

        <ol className="relative min-w-0 space-y-6 before:absolute before:top-2 before:bottom-2 before:left-6 before:w-px before:bg-gradient-to-b before:from-primary before:via-primary/40 before:to-transparent">
          {steps.map((step, i) => (
            <Reveal as="li" key={step.title} from="right" delay={i * 150}>
              <div className="group relative flex gap-6">
                <div className="relative z-10 flex size-12 shrink-0 items-center justify-center rounded-full border border-primary/40 bg-background text-sm font-semibold text-primary transition-colors duration-300 group-hover:bg-primary group-hover:text-black">
                  0{i + 1}
                </div>
                <div className="min-w-0 flex-1 rounded-2xl border border-white/10 bg-white/[0.03] p-6 transition-all duration-300 group-hover:translate-x-2 group-hover:border-primary/30">
                  <h3 className="text-lg text-white">{step.title}</h3>
                  <p className="mt-2 text-sm text-white/55">{step.text}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
