import Link from "next/link";
import { BellRing, Building2, House, KeyRound, MapPin, MessageCircle } from "lucide-react";

// Small icons floating around the house
const floating = [
  { icon: KeyRound, className: "top-2 left-6", delay: "0s" },
  { icon: MapPin, className: "top-10 right-2", delay: "1.5s" },
  { icon: Building2, className: "bottom-4 left-0", delay: "3s" },
];

// Shown when the database has no properties at all
export default function EmptyListings() {
  return (
    <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-gradient-to-b from-white/[0.05] to-transparent px-6 py-16 text-center sm:px-12 sm:py-24">
      {/* Soft glow */}
      <div className="pointer-events-none absolute top-0 left-1/2 size-[28rem] max-w-full -translate-x-1/2 -translate-y-1/3 animate-orb rounded-full bg-primary/15 blur-3xl" />
      {/* Faint grid lines */}
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:48px_48px] [mask-image:radial-gradient(circle_at_center,black,transparent_70%)]" />

      <div className="relative">
        {/* House with pulsing rings */}
        <div className="relative mx-auto size-44">
          <span className="absolute inset-0 animate-ping rounded-full border border-primary/20 [animation-duration:3s]" />
          <span className="absolute inset-6 rounded-full border border-primary/30" />
          <span className="absolute inset-12 flex items-center justify-center rounded-full bg-primary/10 shadow-[0_0_60px_-10px] shadow-primary">
            <House className="size-10 animate-float text-primary" strokeWidth={1.5} />
          </span>
          {floating.map(({ icon: Icon, className, delay }) => (
            <span
              key={delay}
              style={{ animationDelay: delay }}
              className={`absolute flex size-10 animate-float items-center justify-center rounded-xl border border-white/10 bg-black/60 text-white/70 backdrop-blur-md ${className}`}
            >
              <Icon className="size-4" />
            </span>
          ))}
        </div>

        <p className="mt-10 text-xs uppercase tracking-[0.4em] text-primary">Coming soon</p>
        <h2 className="mx-auto mt-4 max-w-lg text-3xl font-light text-white sm:text-4xl">
          New homes are <span className="text-primary">on the way</span>
        </h2>
        <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-white/55">
          We&apos;re hand-picking the first properties right now. Check back soon,
          or tell us what you&apos;re looking for and we&apos;ll find it for you.
        </p>

        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <Link
            href="/contact"
            className="flex h-12 items-center justify-center gap-2 rounded-full bg-primary px-7 text-sm font-semibold text-black transition-colors hover:bg-amber-300"
          >
            <MessageCircle className="size-4" />
            Tell us what you need
          </Link>
          <a
            href="#newsletter"
            className="flex h-12 items-center justify-center gap-2 rounded-full border border-white/15 bg-white/5 px-7 text-sm text-white transition-colors hover:border-primary hover:text-primary"
          >
            <BellRing className="size-4" />
            Get notified
          </a>
        </div>
      </div>
    </div>
  );
}
