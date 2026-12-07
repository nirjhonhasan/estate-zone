import Image from "next/image";
import { BadgeCheck, MapPin, Sparkles } from "lucide-react";
import HomeSearch from "./HomeSearch";
import { heroWords } from "./homeData";
import Container from "@/components/layout/Container";

// Full-screen hero: moving photo, word-by-word headline, search card and floating chips
export default function Hero() {
  return (
    <section className="relative flex min-h-svh w-full items-center overflow-hidden bg-black pt-28 pb-24">
      {/* Background photo with a slow cinematic zoom */}
      <div className="absolute inset-0 animate-ken-burns motion-reduce:animate-none">
        <Image
          src="https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=1920&q=80"
          alt="Modern luxury house at dusk"
          fill
          sizes="100vw"
          priority
          className="object-cover opacity-60"
        />
      </div>

      {/* Dark overlays + gold glow */}
      <div className="absolute inset-0 bg-gradient-to-t from-background via-black/50 to-black/70" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_30%,black_100%)]" />
      <div className="pointer-events-none absolute -top-40 -left-40 size-[32rem] rounded-full bg-primary/20 blur-3xl animate-orb motion-reduce:animate-none" />

      <Container className="relative z-10">
        {/* Small "live" badge */}
        <p className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-[11px] uppercase tracking-[0.3em] text-white/70 backdrop-blur-md animate-in fade-in slide-in-from-bottom-4 duration-700">
          <span className="relative flex size-2">
            <span className="absolute inline-flex size-full rounded-full bg-primary animate-ping-slow" />
            <span className="relative inline-flex size-2 rounded-full bg-primary" />
          </span>
          New homes every week
        </p>

        {/* Headline: each word rises from a hidden line, one after another */}
        <h1 className="max-w-4xl text-[2.6rem] leading-[1.05] font-light tracking-tight text-white sm:text-6xl lg:text-7xl">
          {heroWords.map((word, i) => (
            <span
              key={i}
              className="mr-[0.25em] inline-block overflow-hidden pb-[0.1em] align-bottom"
            >
              <span
                className={`inline-block animate-rise motion-reduce:animate-none ${word.gold ? "font-semibold text-primary" : ""}`}
                style={{ animationDelay: `${150 + i * 90}ms` }}
              >
                {word.text}
              </span>
            </span>
          ))}
        </h1>

        <p className="mt-6 max-w-xl text-base text-white/65 animate-in fade-in slide-in-from-bottom-6 fill-mode-both delay-700 duration-1000 sm:text-lg">
          Apartments, houses, villas and land across Bangladesh. Book a visit, get approved and pay,
          all in one place.
        </p>

        <div className="mt-10 animate-in fade-in slide-in-from-bottom-8 fill-mode-both delay-1000 duration-1000">
          <HomeSearch />
        </div>
      </Container>

      {/* Floating glass chips (only on big screens), lined up with the content's right edge */}
      <div className="pointer-events-none absolute right-[max(3rem,calc((100vw-80rem)/2+3rem))] bottom-40 hidden flex-col items-end gap-4 xl:flex">
        <Chip
          icon={BadgeCheck}
          title="Verified homes"
          text="Checked by our team"
          className="animate-float"
        />
        <Chip
          icon={MapPin}
          title="5+ cities"
          text="Dhaka to Sylhet"
          className="mr-16 animate-float [animation-delay:1.5s]"
        />
        <Chip
          icon={Sparkles}
          title="Book in 2 clicks"
          text="Visit, buy or rent"
          className="animate-float [animation-delay:3s]"
        />
      </div>

      {/* Scroll hint */}
      <div className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-3 sm:flex">
        <span className="text-[10px] uppercase tracking-[0.4em] text-white/40">Scroll</span>
        <span className="relative h-12 w-px overflow-hidden bg-white/10">
          <span className="absolute inset-x-0 top-0 h-1/2 bg-primary animate-scroll-line" />
        </span>
      </div>
    </section>
  );
}

// One small glass card
function Chip({ icon: Icon, title, text, className }) {
  return (
    <div
      className={`flex items-center gap-3 rounded-2xl border border-white/15 bg-black/40 p-3 pr-5 shadow-2xl backdrop-blur-xl motion-reduce:animate-none ${className}`}
    >
      <span className="flex size-10 items-center justify-center rounded-xl bg-primary/15 text-primary">
        <Icon className="size-5" />
      </span>
      <div>
        <p className="text-sm font-medium text-white">{title}</p>
        <p className="text-xs text-white/50">{text}</p>
      </div>
    </div>
  );
}
