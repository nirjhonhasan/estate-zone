"use client";

import { useSyncExternalStore } from "react";
import { officeHours } from "./contactInfo";

// Re-check every minute
function subscribe(update) {
  const timer = setInterval(update, 60_000);
  return () => clearInterval(timer);
}

// Is the office open right now? Always uses Bangladesh time.
function isOpenNow() {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: "Asia/Dhaka",
    weekday: "short",
    hour: "numeric",
    hourCycle: "h23",
  }).formatToParts(new Date());
  const day = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].indexOf(
    parts.find((p) => p.type === "weekday").value,
  );
  const hour = Number(parts.find((p) => p.type === "hour").value);
  const today = officeHours.find((row) => row.days.includes(day));
  return Boolean(today?.open !== undefined && hour >= today.open && hour < today.close);
}

// Green "Open now" or red "Closed now" (nothing on the server, so no hydration mismatch)
export default function OpenNowBadge() {
  const open = useSyncExternalStore(subscribe, isOpenNow, () => null);
  if (open === null) return null;

  return (
    <span
      className={`ml-auto inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 py-1 text-[10px] font-medium uppercase tracking-wider animate-in fade-in zoom-in-95 ${
        open ? "bg-emerald-400/10 text-emerald-300" : "bg-red-400/10 text-red-300"
      }`}
    >
      <span className="relative flex size-1.5">
        {open && (
          <span className="absolute inset-0 rounded-full bg-emerald-400 animate-ping-slow" />
        )}
        <span
          className={`relative size-1.5 rounded-full ${open ? "bg-emerald-400" : "bg-red-400"}`}
        />
      </span>
      {open ? "Open now" : "Closed now"}
    </span>
  );
}
