import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { propertiesUrl } from "./propertiesUrl";

// Page numbers under the cards. "#listings" jumps back to the top of the list.
export default function Pagination({ filters, page, pages }) {
  if (pages <= 1) return null;

  const link = (n) => `${propertiesUrl(filters, { page: n })}#listings`;
  const numbers = Array.from({ length: pages }, (_, i) => i + 1);
  const arrow =
    "flex size-10 items-center justify-center rounded-full border border-white/15 text-white/70 transition-colors hover:border-primary hover:text-primary";

  return (
    <nav aria-label="Pages" className="mt-12 flex flex-wrap items-center justify-center gap-2">
      {page > 1 && (
        <Link href={link(page - 1)} aria-label="Previous page" className={arrow}>
          <ChevronLeft className="size-4" />
        </Link>
      )}

      {numbers.map((n) => (
        <Link
          key={n}
          href={link(n)}
          aria-current={n === page ? "page" : undefined}
          className={cn(
            "flex size-10 items-center justify-center rounded-full text-sm transition-colors",
            n === page
              ? "bg-primary font-semibold text-black"
              : "border border-white/10 text-white/60 hover:border-primary hover:text-primary",
          )}
        >
          {n}
        </Link>
      ))}

      {page < pages && (
        <Link href={link(page + 1)} aria-label="Next page" className={arrow}>
          <ChevronRight className="size-4" />
        </Link>
      )}
    </nav>
  );
}
