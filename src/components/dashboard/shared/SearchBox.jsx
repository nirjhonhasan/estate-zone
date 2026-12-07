import { Search } from "lucide-react";

// Search input used above the admin tables
export default function SearchBox({ value, onChange, placeholder = "Search..." }) {
  return (
    <label className="flex h-10 w-full items-center gap-2 rounded-xl border border-border bg-card/60 px-3 transition-colors focus-within:border-primary/50 sm:max-w-xs">
      <Search className="size-4 shrink-0 text-muted-foreground" />
      <input
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:text-muted-foreground"
      />
    </label>
  );
}
