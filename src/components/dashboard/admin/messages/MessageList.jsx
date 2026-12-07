"use client";

import { useState } from "react";
import { Mail, MailOpen, Phone } from "lucide-react";
import { formatDate } from "@/lib/format";
import { setMessageStatus } from "@/lib/actions/adminMessages";
import ActionButton from "../../shared/ActionButton";
import StatusBadge from "../../shared/StatusBadge";
import FilterTabs from "../../shared/FilterTabs";

// Contact messages as cards, newest first
export default function MessageList({ messages }) {
  const [status, setStatus] = useState("all");
  const shown = messages.filter((m) => status === "all" || m.status === status);

  const tabs = [
    { label: "All", value: "all", count: messages.length },
    { label: "New", value: "new", count: messages.filter((m) => m.status === "new").length },
    { label: "Read", value: "read", count: messages.filter((m) => m.status === "read").length },
  ];

  return (
    <section className="min-w-0 space-y-3">
      <FilterTabs tabs={tabs} value={status} onChange={setStatus} />

      {shown.length === 0 && (
        <p className="rounded-2xl border border-dashed border-border px-6 py-14 text-center text-sm text-muted-foreground">
          No messages here.
        </p>
      )}

      {shown.map((m) => (
        <article
          key={m.id}
          className="rounded-2xl border border-border bg-card/60 p-5 animate-in fade-in"
        >
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div className="min-w-0">
              <p className="font-medium">{m.name}</p>
              <div className="mt-1 flex flex-wrap gap-x-4 gap-y-1 text-xs text-muted-foreground">
                <a
                  href={`mailto:${m.email}`}
                  className="flex items-center gap-1 hover:text-primary"
                >
                  <Mail className="size-3" />
                  {m.email}
                </a>
                {m.phone && (
                  <a href={`tel:${m.phone}`} className="flex items-center gap-1 hover:text-primary">
                    <Phone className="size-3" />
                    {m.phone}
                  </a>
                )}
              </div>
            </div>
            <div className="flex items-center gap-2">
              <StatusBadge status={m.status} />
              <span className="text-xs text-muted-foreground">{formatDate(m.createdAt, true)}</span>
            </div>
          </div>
          {m.subject && (
            <p className="mt-4 text-sm font-medium text-primary capitalize">{m.subject}</p>
          )}
          <p className="mt-1 text-sm leading-relaxed whitespace-pre-line text-muted-foreground">
            {m.message}
          </p>
          <div className="mt-4 flex justify-end">
            {m.status === "new" ? (
              <ActionButton action={() => setMessageStatus(m.id, "read")} icon={MailOpen}>
                Mark as read
              </ActionButton>
            ) : (
              <ActionButton action={() => setMessageStatus(m.id, "new")} icon={Mail}>
                Mark as new
              </ActionButton>
            )}
          </div>
        </article>
      ))}
    </section>
  );
}
