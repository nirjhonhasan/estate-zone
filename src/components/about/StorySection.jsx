import Image from "next/image";
import Reveal from "@/components/motion/Reveal";
import { storyBadge } from "./aboutData";

// Two overlapping photos + the story text
export default function StorySection() {
  return (
    <section className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-16 px-4 py-24 sm:px-6 md:py-32 lg:grid-cols-2 lg:px-12">
      {/* Photo collage */}
      <Reveal from="left" className="relative min-w-0">
        <div className="relative aspect-[4/5] w-[85%] overflow-hidden rounded-3xl border border-white/10">
          <Image
            src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1200&q=80"
            alt="Bright living room"
            fill
            sizes="(min-width: 1024px) 40vw, 85vw"
            className="object-cover transition-transform duration-[2000ms] hover:scale-110"
          />
        </div>
        <div className="absolute right-0 -bottom-10 aspect-square w-[55%] overflow-hidden rounded-3xl border-4 border-background shadow-2xl shadow-black/60 animate-float">
          <Image
            src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=800&q=80"
            alt="Cozy living room"
            fill
            sizes="(min-width: 1024px) 25vw, 55vw"
            className="object-cover"
          />
        </div>
        {/* Gold badge */}
        <div className="absolute top-8 -right-2 rounded-2xl bg-primary px-5 py-4 text-black shadow-2xl shadow-amber-500/30 sm:right-4">
          <p className="text-3xl font-semibold leading-none">{storyBadge.value}</p>
          <p className="mt-1 text-[10px] uppercase tracking-[0.2em]">{storyBadge.label}</p>
        </div>
      </Reveal>

      {/* Text */}
      <div className="min-w-0">
        <Reveal>
          <p className="text-xs uppercase tracking-[0.35em] text-primary">Our story</p>
          <h2 className="mt-4 text-4xl font-light leading-tight text-white md:text-5xl">
            It started with one simple idea:{" "}
            <span className="text-primary">home should feel right.</span>
          </h2>
        </Reveal>
        <Reveal delay={150}>
          <p className="mt-6 leading-relaxed text-white/60">
            Finding a home used to mean endless calls, unclear prices and listings that looked
            nothing like the real thing. We built Estate Zone to change that, with honest listings,
            real photos and people who actually care.
          </p>
          <p className="mt-4 leading-relaxed text-white/60">
            Today we help families, students and investors find places they love, and help owners
            find people who will love their property as much as they do.
          </p>
        </Reveal>
        <Reveal delay={300}>
          <blockquote className="mt-8 border-l-2 border-primary pl-6 text-xl font-light italic text-white/80">
            “A house is built with walls. A home is built with trust.”
          </blockquote>
        </Reveal>
      </div>
    </section>
  );
}
