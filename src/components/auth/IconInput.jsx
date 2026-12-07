import { Input } from "@/components/ui/input";

// shadcn Input with an icon on the left, styled for the dark page
export default function IconInput({ icon: Icon, className = "", ...props }) {
  return (
    <div className="group relative">
      <Icon className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-white/40 transition-colors group-focus-within:text-amber-400" />
      <Input
        className={`h-12 rounded-xl border-white/10 bg-white/5 pl-10 text-white placeholder:text-white/30 focus-visible:border-amber-400/60 focus-visible:ring-amber-400/20 dark:bg-white/5 ${className}`}
        {...props}
      />
    </div>
  );
}
