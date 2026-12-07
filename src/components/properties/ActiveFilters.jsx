import Link from "next/link";
import { X } from "lucide-react";
import { propertiesUrl } from "./propertiesUrl";

// Chips for the filters in use. Click the X to remove one.
export default function ActiveFilters({ filters, chips }) {
  if (chips.length === 0) return null;

  return (
    <div className="mb-6 flex flex-wrap items-center gap-2">
      {chips.map((chip) => (
        <Link
          key={chip.label}
          href={propertiesUrl(filters, { ...chip.remove, page: undefined })}
          scroll={false}
          className="group flex items-center gap-1.5 rounded-full border border-primary/30 bg-primary/10 py-1 pr-2 pl-3 text-xs text-primary capitalize transition-colors hover:bg-primary hover:text-black"
        >
          {chip.label}
          <X className="size-3.5 opacity-60 group-hover:opacity-100" />
        </Link>
      ))}
      <Link
        href={propertiesUrl({ sort: filters.sort })}
        scroll={false}
        className="px-2 text-xs text-white/50 underline-offset-4 transition-colors hover:text-white hover:underline"
      >
        Clear all
      </Link>
    </div>
  );
}
