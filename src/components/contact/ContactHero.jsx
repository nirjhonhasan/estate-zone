import Image from "next/image";
import { ChevronDown } from "lucide-react";
import { promises } from "./contactInfo";

// Chip positions on big screens (they float around the headline)
const chipPlaces = [
  "left-[6%] top-[30%]",
  "right-[7%] top-[24%] [animation-delay:-2s]",
  "right-[14%] bottom-[30%] [animation-delay:-4s]",
];

// Big photo header at the top of the contact page
export default function ContactHero() {
  return (
    <section className="relative flex h-[78svh] min-h-[560px] items-center overflow-hidden">
      <Image
        src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1920&q=80"
        alt="Modern house at dusk"
        fill
        priority
        sizes="100vw"
        className="object-cover opacity-70 animate-ken-burns motion-reduce:animate-none"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/40 to-background" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_30%,black_100%)] opacity-60" />
      {/* Light beam passing over the photo */}
      <div className="pointer-events-none absolute -inset-y-20 left-1/3 w-40 bg-gradient-to-r from-transparent via-amber-200/10 to-transparent blur-2xl animate-light-sweep motion-reduce:hidden" />

      {/* Floating promise chips (big screens only) */}
      {promises.map(({ icon: Icon, text }, i) => (
        <div
          key={text}
          className={`absolute z-10 hidden items-center gap-2 rounded-full border border-white/15 bg-black/40 px-4 py-2 text-xs text-white/80 shadow-xl backdrop-blur-md lg:flex animate-float motion-reduce:animate-none ${chipPlaces[i]}`}
        >
          <Icon className="size-4 text-primary" /> {text}
        </div>
      ))}

      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 pb-28 text-center sm:px-6 lg:px-12">
        <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-4 py-1.5 text-[11px] uppercase tracking-[0.35em] text-primary animate-in fade-in slide-in-from-bottom-4 duration-700">
          <span className="relative flex size-2">
            <span className="absolute inset-0 rounded-full bg-primary animate-ping-slow" />
            <span className="relative size-2 rounded-full bg-primary" />
          </span>
          Contact us
        </p>

        {/* Each line rises out of a hidden strip */}
        <h1 className="mx-auto max-w-3xl text-4xl font-light leading-tight text-white sm:text-5xl md:text-6xl">
          <span className="block overflow-hidden pb-1">
            <span className="block animate-rise">Let&apos;s talk about</span>
          </span>
          <span className="block overflow-hidden pb-2">
            <span className="block animate-rise [animation-delay:150ms]">
              your{" "}
              <span className="bg-gradient-to-r from-amber-200 via-primary to-amber-500 bg-clip-text font-semibold text-transparent">
                next home
              </span>
            </span>
          </span>
        </h1>

        <p className="mx-auto mt-6 max-w-xl text-sm text-white/70 sm:text-base animate-in fade-in slide-in-from-bottom-8 duration-1000 fill-mode-both delay-300">
          Questions, viewings or selling your place. Send us a message and a real person will get
          back to you.
        </p>

        {/* Promises as a simple row on phones and tablets */}
        <ul className="mt-8 flex flex-wrap justify-center gap-2 lg:hidden animate-in fade-in duration-1000 fill-mode-both delay-500">
          {promises.map(({ icon: Icon, text }) => (
            <li
              key={text}
              className="flex items-center gap-1.5 rounded-full border border-white/10 bg-black/40 px-3 py-1.5 text-[11px] text-white/75 backdrop-blur-md"
            >
              <Icon className="size-3.5 text-primary" /> {text}
            </li>
          ))}
        </ul>
      </div>

      {/* Small bouncing arrow */}
      <ChevronDown className="absolute bottom-32 left-1/2 size-6 -translate-x-1/2 animate-bounce text-white/50 max-lg:hidden" />
    </section>
  );
}
