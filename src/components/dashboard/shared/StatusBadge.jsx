import { cn } from "@/lib/utils";

// Colored label for a request status
const styles = {
  pending: "border-amber-400/30 bg-amber-400/10 text-amber-300",
  approved: "border-sky-400/30 bg-sky-400/10 text-sky-300",
  paid: "border-emerald-400/30 bg-emerald-400/10 text-emerald-300",
  rejected: "border-red-400/30 bg-red-400/10 text-red-300",
  cancelled: "border-white/15 bg-white/5 text-white/50",
  new: "border-amber-400/30 bg-amber-400/10 text-amber-300",
  read: "border-white/15 bg-white/5 text-white/50",
};

export default function StatusBadge({ status, className }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[10px] font-medium uppercase tracking-[0.15em]",
        styles[status] || styles.cancelled,
        className,
      )}
    >
      <span className="size-1.5 rounded-full bg-current" />
      {status}
    </span>
  );
}
