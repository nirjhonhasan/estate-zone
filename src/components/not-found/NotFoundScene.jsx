import Image from "next/image";
import Link from "next/link";
import { House } from "lucide-react";
import BigNumber from "./BigNumber";
import LostSign from "./LostSign";
import HelpLinks from "./HelpLinks";
import GoBackButton from "./GoBackButton";

// Full-screen 404 scene: dark photo, glow, big number, buttons
export default function NotFoundScene() {
  return (
    <section className="relative flex min-h-svh items-center justify-center overflow-hidden px-4 pt-28 pb-16">
      {/* Background photo that slowly zooms */}
      <Image
        src="https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=1920&q=80"
        alt=""
        fill
        priority
        sizes="100vw"
        className="animate-ken-burns object-cover opacity-30 grayscale"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-black via-black/70 to-black" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,black_75%)]" />

      {/* Gold glow behind the number */}
      <div className="pointer-events-none absolute top-1/2 left-1/2 size-[32rem] max-w-full -translate-x-1/2 -translate-y-1/2 animate-orb rounded-full bg-primary/15 blur-3xl" />

      <div className="relative flex w-full max-w-3xl flex-col items-center text-center">
        <LostSign />

        <div className="mt-6">
          <BigNumber />
        </div>

        <h1 className="mt-6 text-2xl font-light text-white animate-in fade-in slide-in-from-bottom-4 delay-300 duration-700 fill-mode-both sm:text-4xl">
          This address isn&apos;t <span className="text-primary">on our map</span>
        </h1>
        <p className="mt-4 max-w-md text-sm leading-relaxed text-white/55 animate-in fade-in slide-in-from-bottom-4 delay-500 duration-700 fill-mode-both sm:text-base">
          The page you&apos;re looking for has moved out, was sold, or never existed. Let&apos;s get
          you back to finding a home.
        </p>

        {/* Main buttons */}
        <div className="mt-8 flex w-full flex-col gap-3 animate-in fade-in slide-in-from-bottom-4 delay-700 duration-700 fill-mode-both sm:w-auto sm:flex-row">
          <Link
            href="/"
            className="group relative flex h-12 items-center justify-center gap-2 overflow-hidden rounded-full bg-primary px-7 text-sm font-semibold text-black transition-colors hover:bg-amber-300"
          >
            <House className="size-4" />
            Take me home
            <span className="absolute inset-y-0 left-0 w-1/2 animate-shine bg-gradient-to-r from-transparent via-white/40 to-transparent" />
          </Link>
          <GoBackButton />
        </div>

        {/* Other helpful pages */}
        <div className="mt-10 animate-in fade-in delay-1000 duration-700 fill-mode-both">
          <p className="mb-3 text-[10px] uppercase tracking-[0.35em] text-white/40">
            Or try one of these
          </p>
          <HelpLinks />
        </div>
      </div>
    </section>
  );
}
