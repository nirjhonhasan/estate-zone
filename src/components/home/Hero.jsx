import Image from "next/image";
import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export default function Hero() {
  return (
    <section className="relative flex h-svh w-full items-center overflow-hidden bg-black">
      {/* Background photo with a slow zoom */}
      <Image
        src="https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=1920&q=80"
        alt="Modern luxury house"
        fill
        sizes="100vw"
        priority
        className="object-cover opacity-70 animate-in zoom-in-110 duration-[3000ms]"
      />

      {/* Dark overlays for the cinematic look */}
      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-black/60" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_40%,black_100%)]" />

      {/* Text */}
      <div className="relative z-10 w-full px-6 lg:px-12">
        <p className="mb-4 text-xs uppercase tracking-[0.4em] text-amber-400 animate-in fade-in slide-in-from-bottom-4 duration-1000">
          Find your dream home
        </p>
        <h1 className="max-w-3xl text-4xl font-light leading-tight text-white md:text-6xl animate-in fade-in slide-in-from-bottom-6 duration-1000">
          Live where your <span className="font-semibold text-amber-400">story</span> begins
        </h1>
        <p className="mt-6 max-w-xl text-white/70 animate-in fade-in slide-in-from-bottom-8 duration-1000">
          Discover premium houses, apartments and land in the best locations.
        </p>
        <Link
          href="/properties"
          className={cn(buttonVariants({ size: "lg" }), "mt-10 bg-amber-400 px-6 text-black hover:bg-amber-300")}
        >
          Explore Properties
        </Link>
      </div>
    </section>
  );
}
