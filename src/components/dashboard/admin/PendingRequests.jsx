import Link from "next/link";
import { ArrowRight, CircleCheck } from "lucide-react";
import { formatDate } from "@/lib/format";
import TypeBadge from "../shared/TypeBadge";

// "Needs your answer": newest pending requests on the admin overview
export default function PendingRequests({ items, total }) {
  return (
    <section className="rounded-2xl border border-border bg-card/60 p-5 animate-in fade-in slide-in-from-bottom-4 duration-500 fill-mode-both delay-300">
      <div className="flex items-center justify-between gap-3">
        <div>
          <h2 className="font-medium">Needs your answer</h2>
          <p className="text-xs text-muted-foreground">
            {total} pending request{total === 1 ? "" : "s"}
          </p>
        </div>
        <Link
          href="/dashboard/bookings"
          className="flex items-center gap-1 text-xs text-primary hover:underline"
        >
          Open bookings <ArrowRight className="size-3.5" />
        </Link>
      </div>

      {items.length === 0 ? (
        <p className="mt-6 flex items-center gap-2 text-sm text-muted-foreground">
          <CircleCheck className="size-4 text-emerald-400" /> All caught up!
        </p>
      ) : (
        <ul className="mt-4 divide-y divide-border">
          {items.map((b) => (
            <li key={b.id} className="flex items-center justify-between gap-3 py-3">
              <div className="min-w-0">
                <p className="truncate text-sm font-medium">{b.property?.title}</p>
                <p className="text-xs text-muted-foreground">
                  {b.user?.name} · {formatDate(b.createdAt)}
                </p>
              </div>
              <TypeBadge type={b.type} />
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
