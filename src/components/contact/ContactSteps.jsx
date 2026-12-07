import Reveal from "@/components/motion/Reveal";
import SpotlightCard from "@/components/motion/SpotlightCard";
import { steps } from "./contactInfo";

// "What happens next": 4 numbered steps that appear one by one
export default function ContactSteps() {
  return (
    <section className="relative mx-auto max-w-7xl px-4 pt-24 sm:px-6 lg:px-12">
      <Reveal className="mx-auto mb-14 max-w-2xl text-center">
        <p className="text-xs uppercase tracking-[0.35em] text-primary">After you write</p>
        <h2 className="mt-3 text-3xl font-light text-white sm:text-4xl">
          What happens <span className="font-semibold text-primary">next</span>
        </h2>
        <p className="mt-3 text-sm text-white/50">
          No waiting in the dark. Here is how we take it from your message to your new home.
        </p>
      </Reveal>

      <div>
        <ol className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map(({ icon: Icon, title, text }, i) => (
            <Reveal as="li" key={title} delay={i * 150}>
              <SpotlightCard className="h-full p-6">
                <div className="flex items-center justify-between">
                  <span className="relative flex size-14 items-center justify-center rounded-2xl bg-gradient-to-br from-amber-300 to-amber-600 text-black shadow-lg shadow-amber-500/20 transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-110">
                    <Icon className="size-6" />
                  </span>
                  <span className="text-5xl font-semibold text-white/[0.06] transition-colors duration-500 group-hover:text-primary/20">
                    0{i + 1}
                  </span>
                </div>
                <h3 className="mt-6 text-lg text-white">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-white/50">{text}</p>
              </SpotlightCard>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
