import Image from "next/image";
import { ChevronDown } from "lucide-react";

// Big photo header at the top of the contact page
export default function ContactHero() {
  return (
    <section className="relative flex h-[75svh] min-h-[520px] items-center overflow-hidden">
      <Image
        src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1920&q=80"
        alt="Modern house at dusk"
        fill
        priority
        sizes="100vw"
        className="object-cover opacity-70 animate-ken-burns"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/40 to-background" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_30%,black_100%)] opacity-60" />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-6 pb-28 text-center lg:px-12">
        <p className="mb-4 text-xs uppercase tracking-[0.4em] text-primary animate-in fade-in slide-in-from-bottom-4 duration-700">
          Contact us
        </p>
        <h1 className="mx-auto max-w-3xl text-4xl font-light leading-tight text-white md:text-6xl animate-in fade-in slide-in-from-bottom-6 duration-1000">
          Let&apos;s talk about your <span className="font-semibold text-primary">next home</span>
        </h1>
        <p className="mx-auto mt-6 max-w-xl text-white/70 animate-in fade-in slide-in-from-bottom-8 duration-1000 fill-mode-both delay-200">
          Questions, viewings or selling your place. Send us a message and a real person will get back to you.
        </p>
      </div>

      {/* Small bouncing arrow */}
      <ChevronDown className="absolute bottom-32 left-1/2 size-6 -translate-x-1/2 animate-bounce text-white/50 max-lg:hidden" />
    </section>
  );
}
