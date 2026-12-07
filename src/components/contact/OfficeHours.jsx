import { Clock } from "lucide-react";
import { officeHours } from "./contactInfo";

// Opening hours box
export default function OfficeHours() {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-6 backdrop-blur-md animate-in fade-in slide-in-from-left-6 duration-700 fill-mode-both delay-500">
      <div className="mb-5 flex items-center gap-3">
        <Clock className="size-5 text-primary" />
        <p className="text-sm uppercase tracking-[0.25em] text-white/70">Office hours</p>
      </div>
      <ul className="space-y-3">
        {officeHours.map((item) => (
          <li key={item.days} className="flex items-center justify-between gap-4 border-b border-white/5 pb-3 text-sm last:border-0 last:pb-0">
            <span className="text-white/60">{item.days}</span>
            <span className={item.time === "Closed" ? "text-red-300" : "text-white"}>{item.time}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
