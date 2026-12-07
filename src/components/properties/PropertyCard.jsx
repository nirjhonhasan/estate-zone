import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Bath, BedDouble, House, MapPin, Ruler, Star } from "lucide-react";
import { formatPrice } from "@/lib/format";

// One property in the grid. Click it to open the details page.
export default function PropertyCard({ property }) {
  const {
    id,
    title,
    price,
    purpose,
    category,
    city,
    area,
    bedrooms,
    bathrooms,
    size,
    image,
    featured,
  } = property;
  const place = [area, city].filter(Boolean).join(", ");

  return (
    <Link
      href={`/properties/${id}`}
      className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03] transition-all duration-500 hover:-translate-y-1.5 hover:border-primary/40 hover:shadow-2xl hover:shadow-primary/10"
    >
      {/* Photo */}
      <div className="relative aspect-[4/3] overflow-hidden bg-neutral-900">
        {image ? (
          <Image
            src={image}
            alt={title}
            fill
            unoptimized
            sizes="(min-width: 1536px) 22vw, (min-width: 1280px) 28vw, (min-width: 640px) 50vw, 100vw"
            className="object-cover transition-transform duration-700 group-hover:scale-110"
          />
        ) : (
          <div className="flex size-full items-center justify-center">
            <House className="size-12 text-white/10" />
          </div>
        )}
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-transparent" />

        {/* Badges */}
        <div className="absolute top-3 left-3 flex flex-wrap gap-2">
          {purpose && (
            <span className="rounded-full bg-primary px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-black">
              For {purpose === "rent" ? "rent" : "sale"}
            </span>
          )}
          {category && (
            <span className="rounded-full border border-white/20 bg-black/40 px-3 py-1 text-[10px] uppercase tracking-wider text-white capitalize backdrop-blur-md">
              {category}
            </span>
          )}
        </div>
        {featured && (
          <span
            className="absolute top-3 right-3 flex size-8 items-center justify-center rounded-full bg-black/50 text-primary backdrop-blur-md"
            title="Featured"
          >
            <Star className="size-4 fill-primary" />
          </span>
        )}
      </div>

      {/* Text */}
      <div className="flex flex-1 flex-col p-5">
        <h3 className="line-clamp-1 text-base font-medium text-white transition-colors group-hover:text-primary">
          {title}
        </h3>
        {place && (
          <p className="mt-1.5 flex items-center gap-1.5 text-xs text-white/50">
            <MapPin className="size-3.5 shrink-0 text-primary" />
            <span className="truncate">{place}</span>
          </p>
        )}

        {/* Facts */}
        <div className="mt-4 mb-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-white/60">
          {bedrooms != null && (
            <span className="flex items-center gap-1.5">
              <BedDouble className="size-4 text-white/40" />
              {bedrooms} Beds
            </span>
          )}
          {bathrooms != null && (
            <span className="flex items-center gap-1.5">
              <Bath className="size-4 text-white/40" />
              {bathrooms} Baths
            </span>
          )}
          {size != null && (
            <span className="flex items-center gap-1.5">
              <Ruler className="size-4 text-white/40" />
              {size} sqft
            </span>
          )}
        </div>

        {/* Price + arrow */}
        <div className="mt-auto flex items-end justify-between gap-3 border-t border-white/10 pt-4">
          <div className="min-w-0">
            <p className="text-[10px] uppercase tracking-[0.2em] text-white/40">
              {purpose === "rent" ? "Rent" : "Price"}
            </p>
            <p className="truncate text-lg font-semibold text-primary">
              {formatPrice(price)}
              {purpose === "rent" && (
                <span className="text-xs font-normal text-white/50"> /month</span>
              )}
            </p>
          </div>
          <span className="flex size-10 shrink-0 items-center justify-center rounded-full border border-white/15 text-white/70 transition-all duration-300 group-hover:rotate-45 group-hover:border-primary group-hover:bg-primary group-hover:text-black">
            <ArrowUpRight className="size-4" />
          </span>
        </div>
      </div>
    </Link>
  );
}
