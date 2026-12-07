import Reveal from "@/components/motion/Reveal";
import SectionHeading from "./SectionHeading";
import { steps } from "./homeData";
import Container from "@/components/layout/Container";

// 5 steps on a gold line (across on big screens, down on phones)
export default function HowItWorks() {
  return (
    <Container as="section" className="py-24 md:py-32">
      <SectionHeading
        center
        eyebrow="How it works"
        title={
          <>
            From search to keys <span className="text-primary">in 5 easy steps</span>
          </>
        }
        text="Everything happens online, and you can follow each step from your dashboard."
      />

      <ol className="relative grid grid-cols-1 gap-6 md:grid-cols-5 md:gap-4">
        {/* The line behind the circles */}
        <span className="absolute top-0 bottom-0 left-7 w-px bg-gradient-to-b from-primary via-primary/30 to-transparent md:top-7 md:right-[10%] md:bottom-auto md:left-[10%] md:h-px md:w-auto md:bg-gradient-to-r" />

        {steps.map(({ icon: Icon, title, text }, i) => (
          <Reveal
            as="li"
            key={title}
            delay={i * 150}
            className="group relative flex gap-5 md:flex-col md:items-center md:text-center"
          >
            <span className="relative z-10 flex size-14 shrink-0 items-center justify-center rounded-full border border-primary/40 bg-background text-primary transition-all duration-500 group-hover:scale-110 group-hover:bg-primary group-hover:text-black group-hover:shadow-[0_0_40px_rgba(251,191,36,0.4)]">
              <Icon className="size-5" />
              {/* Step number bubble */}
              <span className="absolute -top-1 -right-1 flex size-5 items-center justify-center rounded-full bg-primary text-[10px] font-bold text-black">
                {i + 1}
              </span>
            </span>
            <div className="min-w-0 pt-2 md:pt-4">
              <h3 className="text-base text-white">{title}</h3>
              <p className="mt-1 text-sm text-white/55">{text}</p>
            </div>
          </Reveal>
        ))}
      </ol>
    </Container>
  );
}
