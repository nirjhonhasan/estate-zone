import Link from "next/link";
import { ArrowLeft, ChevronRight, MapPin, Star } from "lucide-react";
import { formatPrice } from "@/lib/format";
import ShareButton from "./ShareButton";

// Top of the details page: path, badges, title, location and price
export default function DetailsHeader({ property }) {
  const { title, price, purpose, category, area, city, featured } = property;
  const place = [area, city].filter(Boolean).join(", ");

  return (
    <header className="mb-8">
      {/* Path + back */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <nav className="flex min-w-0 items-center gap-2 text-xs text-white/50">
          <Link href="/" className="transition-colors hover:text-primary">
            Home
          </Link>
          <ChevronRight className="size-3 shrink-0" />
          <Link href="/properties" className="transition-colors hover:text-primary">
            Properties
          </Link>
          <ChevronRight className="size-3 shrink-0" />
          <span className="truncate text-primary">{title}</span>
        </nav>
        <Link
          href="/properties"
          className="group flex items-center gap-2 text-xs text-white/60 transition-colors hover:text-primary"
        >
          <ArrowLeft className="size-4 transition-transform group-hover:-translate-x-1" />
          All properties
        </Link>
      </div>

      <div className="mt-6 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <div className="min-w-0 animate-in fade-in slide-in-from-bottom-4 duration-700">
          {/* Badges */}
          <div className="flex flex-wrap gap-2">
            <span className="rounded-full bg-primary px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-black">
              For {purpose === "rent" ? "rent" : "sale"}
            </span>
            {category && (
              <span className="rounded-full border border-white/20 px-3 py-1 text-[10px] uppercase tracking-wider text-white/80">
                {category}
              </span>
            )}
            {featured && (
              <span className="flex items-center gap-1 rounded-full border border-primary/40 bg-primary/10 px-3 py-1 text-[10px] uppercase tracking-wider text-primary">
                <Star className="size-3 fill-primary" /> Featured
              </span>
            )}
          </div>

          <h1 className="mt-4 text-3xl font-light text-white sm:text-4xl lg:text-5xl">{title}</h1>
          {place && (
            <p className="mt-3 flex items-center gap-2 text-sm text-white/60">
              <MapPin className="size-4 shrink-0 text-primary" />
              {place}, Bangladesh
            </p>
          )}
        </div>

        <div className="flex flex-wrap items-end gap-4 animate-in fade-in slide-in-from-bottom-4 delay-150 duration-700 fill-mode-both lg:flex-col lg:items-end">
          <div className="lg:text-right">
            <p className="text-[10px] uppercase tracking-[0.3em] text-white/40">
              {purpose === "rent" ? "Monthly rent" : "Asking price"}
            </p>
            <p className="text-3xl font-semibold text-primary sm:text-4xl">
              {formatPrice(price)}
              {purpose === "rent" && (
                <span className="text-base font-normal text-white/50"> /month</span>
              )}
            </p>
          </div>
          <ShareButton title={title} />
        </div>
      </div>
    </header>
  );
}
