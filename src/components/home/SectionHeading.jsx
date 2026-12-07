import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Reveal from "@/components/motion/Reveal";
import { cn } from "@/lib/utils";

// Title block used by every homepage section.
// `link` = { href, label } shows a "see all" link on the right.
export default function SectionHeading({ eyebrow, title, text, link, center = false, className }) {
  return (
    <div
      className={cn(
        "mb-12 flex flex-col gap-6 md:mb-16",
        center ? "items-center text-center" : "md:flex-row md:items-end md:justify-between",
        className,
      )}
    >
      <Reveal className="max-w-2xl">
        <p className="flex items-center gap-3 text-xs uppercase tracking-[0.35em] text-primary">
          {!center && <span className="h-px w-8 bg-primary" />}
          {eyebrow}
        </p>
        <h2 className="mt-4 text-3xl leading-tight font-light text-white sm:text-4xl md:text-5xl">
          {title}
        </h2>
        {text && <p className={cn("mt-4 text-white/55", center && "mx-auto max-w-xl")}>{text}</p>}
      </Reveal>

      {link && (
        <Reveal from="left" delay={200} className="shrink-0">
          <Link
            href={link.href}
            className="group inline-flex items-center gap-3 text-sm text-white/70 transition-colors hover:text-primary"
          >
            {link.label}
            <span className="flex size-10 items-center justify-center rounded-full border border-white/15 transition-all duration-300 group-hover:border-primary group-hover:bg-primary group-hover:text-black">
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
            </span>
          </Link>
        </Reveal>
      )}
    </div>
  );
}
