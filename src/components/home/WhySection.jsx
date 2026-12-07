import Image from "next/image";
import { ShieldCheck } from "lucide-react";
import Reveal from "@/components/motion/Reveal";
import SpotlightCard from "@/components/motion/SpotlightCard";
import SectionHeading from "./SectionHeading";
import { features } from "./homeData";
import Container from "@/components/layout/Container";

// "Why choose us": photo pair with a floating badge + 4 glowing cards
export default function WhySection() {
  return (
    <Container as="section" className="py-24 md:py-32">
      <div className="grid grid-cols-1 items-center gap-16 lg:grid-cols-2">
        {/* Photos */}
        <Reveal from="left" className="relative mx-auto w-full max-w-xl">
          <div className="relative aspect-[4/5] w-4/5 overflow-hidden rounded-[2rem] border border-white/10">
            <Image
              src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1200&q=80"
              alt="Bright modern house"
              fill
              sizes="(min-width: 1024px) 40vw, 80vw"
              className="object-cover"
            />
          </div>
          <div className="absolute right-0 bottom-[-8%] aspect-square w-1/2 overflow-hidden rounded-[2rem] border-4 border-background shadow-2xl">
            <Image
              src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=800&q=80"
              alt="Cozy living room"
              fill
              sizes="(min-width: 1024px) 20vw, 50vw"
              className="object-cover"
            />
          </div>

          {/* Floating badge */}
          <div className="absolute top-8 right-2 flex items-center gap-3 rounded-2xl border border-white/15 bg-black/60 p-3 pr-5 shadow-2xl backdrop-blur-xl animate-float motion-reduce:animate-none sm:right-6">
            <span className="flex size-10 items-center justify-center rounded-xl bg-primary text-black">
              <ShieldCheck className="size-5" />
            </span>
            <div>
              <p className="text-sm font-semibold text-white">100% checked</p>
              <p className="text-xs text-white/50">Every single listing</p>
            </div>
          </div>
        </Reveal>

        {/* Text + cards */}
        <div className="min-w-0">
          <SectionHeading
            className="!mb-10"
            eyebrow="Why Estate Zone"
            title={
              <>
                Buying a home should feel{" "}
                <span className="text-primary">exciting, not stressful</span>
              </>
            }
            text="We handle the hard parts so you can focus on the fun part: picturing your new life."
          />

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {features.map(({ icon: Icon, title, text }, i) => (
              <Reveal key={title} delay={i * 120} className="h-full">
                <SpotlightCard className="h-full p-6">
                  <span className="flex size-12 items-center justify-center rounded-2xl border border-primary/30 bg-primary/10 text-primary transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-110">
                    <Icon className="size-5" />
                  </span>
                  <h3 className="mt-5 text-lg text-white">{title}</h3>
                  <p className="mt-2 text-sm text-white/55">{text}</p>
                </SpotlightCard>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </Container>
  );
}
