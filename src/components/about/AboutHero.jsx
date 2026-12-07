import Image from "next/image";

const words = ["We", "don't", "sell", "houses."];
const goldWords = ["We", "open", "doors."];

// Full-screen cinematic header. Each word fades up one after another.
export default function AboutHero() {
  return (
    <section className="relative flex h-svh min-h-[600px] items-end overflow-hidden pb-20 md:pb-28">
      <Image
        src="https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=1920&q=80"
        alt="Modern wooden house"
        fill
        priority
        sizes="100vw"
        className="object-cover opacity-60 animate-ken-burns"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-background via-black/50 to-black/70" />
      {/* Film-style black bars on top and bottom */}
      <div className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-black to-transparent" />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-12">
        <p className="mb-6 flex items-center gap-3 text-xs uppercase tracking-[0.4em] text-primary animate-in fade-in duration-1000">
          <span className="h-px w-10 bg-primary" /> About Estate Zone
        </p>

        <h1 className="text-5xl font-light leading-[1.05] text-white sm:text-6xl md:text-8xl">
          <span className="block">
            {words.map((word, i) => (
              <span
                key={word}
                style={{ animationDelay: `${200 + i * 120}ms` }}
                className="mr-[0.25em] inline-block animate-in fade-in slide-in-from-bottom-8 blur-in-sm duration-1000 fill-mode-both"
              >
                {word}
              </span>
            ))}
          </span>
          <span className="block font-semibold text-primary">
            {goldWords.map((word, i) => (
              <span
                key={word}
                style={{ animationDelay: `${800 + i * 140}ms` }}
                className="mr-[0.25em] inline-block animate-in fade-in slide-in-from-bottom-8 blur-in-sm duration-1000 fill-mode-both"
              >
                {word}
              </span>
            ))}
          </span>
        </h1>

        <p className="mt-8 max-w-xl text-base text-white/70 md:text-lg animate-in fade-in slide-in-from-bottom-4 duration-1000 fill-mode-both delay-1000">
          Estate Zone helps people find more than four walls: a place to grow, rest and belong.
        </p>
      </div>

      {/* Scroll hint */}
      <div className="absolute right-6 bottom-10 hidden flex-col items-center gap-3 text-[10px] uppercase tracking-[0.3em] text-white/50 md:flex lg:right-12">
        <span className="[writing-mode:vertical-rl]">Scroll</span>
        <span className="h-16 w-px overflow-hidden bg-white/20">
          <span className="block h-1/2 w-full animate-scroll-line bg-primary" />
        </span>
      </div>
    </section>
  );
}
