import { Sparkle } from "lucide-react";
import { marqueeWords } from "./aboutData";

// A band of big words sliding sideways forever
export default function MarqueeBand() {
  // The list is doubled so the loop is seamless
  const items = [...marqueeWords, ...marqueeWords];

  return (
    <section className="overflow-hidden border-y border-white/10 py-8" aria-hidden="true">
      <div className="flex w-max animate-marquee items-center motion-reduce:animate-none">
        {items.map((word, i) => (
          <div key={i} className="flex items-center">
            <span
              className={`px-8 text-5xl font-light uppercase tracking-tight md:text-7xl ${
                i % 2 === 0
                  ? "text-white/90"
                  : "text-transparent [-webkit-text-stroke:1px_rgba(255,255,255,0.35)]"
              }`}
            >
              {word}
            </span>
            <Sparkle className="size-6 shrink-0 fill-primary text-primary" />
          </div>
        ))}
      </div>
    </section>
  );
}
