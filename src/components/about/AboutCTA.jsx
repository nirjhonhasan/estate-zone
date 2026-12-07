import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import Reveal from "@/components/motion/Reveal";

// Big photo banner at the end of the page
export default function AboutCTA() {
  return (
    <section className="px-4 pb-24 sm:px-6 lg:px-12">
      <Reveal
        from="scale"
        className="relative mx-auto max-w-7xl overflow-hidden rounded-[2rem] border border-white/10"
      >
        <Image
          src="https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=1920&q=80"
          alt="House with a pool"
          fill
          sizes="100vw"
          className="object-cover opacity-50 animate-ken-burns"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/70 to-black/20" />

        <div className="relative px-6 py-20 sm:px-12 md:py-28">
          <p className="text-xs uppercase tracking-[0.35em] text-primary">Your next chapter</p>
          <h2 className="mt-4 max-w-2xl text-4xl font-light leading-tight text-white md:text-6xl">
            Ready to find the place you&apos;ll call{" "}
            <span className="font-semibold text-primary">home?</span>
          </h2>
          <div className="mt-10 flex flex-wrap gap-4">
            <Link
              href="/properties"
              className={cn(buttonVariants({ size: "lg" }), "group h-12 px-6 text-base")}
            >
              Explore properties
              <ArrowRight className="transition-transform group-hover:translate-x-1" />
            </Link>
            <Link
              href="/contact"
              className={cn(
                buttonVariants({ variant: "outline", size: "lg" }),
                "h-12 border-white/20 bg-white/5 px-6 text-base text-white backdrop-blur-md hover:bg-white/10",
              )}
            >
              Talk to us
            </Link>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
