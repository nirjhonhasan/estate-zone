import { Clock } from "lucide-react";
import { officeHours } from "./contactInfo";
import OpenNowBadge from "./OpenNowBadge";

// Opening hours box, with a live "Open now" badge
export default function OfficeHours() {
  return (
    <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] p-5 backdrop-blur-md sm:p-6 animate-in fade-in slide-in-from-left-6 duration-700 fill-mode-both delay-500">
      <div className="mb-5 flex items-center gap-2.5 sm:gap-3">
        <span className="flex size-9 items-center justify-center rounded-xl border border-primary/30 bg-primary/10">
          <Clock className="size-4 text-primary" />
        </span>
        <p className="text-xs whitespace-nowrap uppercase tracking-[0.15em] text-white/70 sm:text-sm sm:tracking-[0.25em]">
          Office hours
        </p>
        <OpenNowBadge />
      </div>
      <ul className="space-y-3">
        {officeHours.map((item) => (
          <li
            key={item.label}
            className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 border-b border-white/5 pb-3 text-sm last:border-0 last:pb-0"
          >
            <span className="text-white/60">{item.label}</span>
            <span className={item.time === "Closed" ? "text-red-300" : "text-white"}>
              {item.time}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
