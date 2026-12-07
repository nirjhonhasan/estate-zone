import { cn } from "@/lib/utils";

// Row of pill buttons, e.g. All (12) | Pending (3) | Approved (5)
export default function FilterTabs({ tabs, value, onChange }) {
  return (
    <div className="flex flex-wrap gap-1.5">
      {tabs.map((tab) => (
        <button
          key={tab.value}
          onClick={() => onChange(tab.value)}
          className={cn(
            "flex h-8 items-center gap-1.5 rounded-full border px-3 text-xs capitalize transition-colors",
            value === tab.value
              ? "border-primary bg-primary font-semibold text-primary-foreground"
              : "border-border text-muted-foreground hover:border-primary/50 hover:text-foreground",
          )}
        >
          {tab.label}
          {tab.count !== undefined && (
            <span
              className={cn(
                "rounded-full px-1.5 text-[10px]",
                value === tab.value ? "bg-black/15" : "bg-white/10",
              )}
            >
              {tab.count}
            </span>
          )}
        </button>
      ))}
    </div>
  );
}
