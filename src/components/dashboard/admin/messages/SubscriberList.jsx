import { Newspaper } from "lucide-react";
import { formatDate } from "@/lib/format";

// Newsletter emails from the footer
export default function SubscriberList({ subscribers }) {
  return (
    <aside className="h-fit rounded-2xl border border-border bg-card/60 p-5">
      <h2 className="flex items-center gap-2 font-medium">
        <Newspaper className="size-4 text-primary" /> Newsletter
        <span className="ml-auto rounded-full bg-primary/10 px-2 text-xs text-primary">
          {subscribers.length}
        </span>
      </h2>
      {subscribers.length === 0 ? (
        <p className="mt-4 text-sm text-muted-foreground">No subscribers yet.</p>
      ) : (
        <ul className="mt-4 max-h-96 space-y-2 overflow-y-auto">
          {subscribers.map((s) => (
            <li key={s.id} className="flex items-center justify-between gap-3 text-sm">
              <span className="truncate">{s.email}</span>
              <span className="shrink-0 text-[11px] text-muted-foreground">
                {formatDate(s.createdAt)}
              </span>
            </li>
          ))}
        </ul>
      )}
    </aside>
  );
}
