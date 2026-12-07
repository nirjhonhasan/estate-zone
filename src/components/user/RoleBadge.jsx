import { cn } from "@/lib/utils";

// Small colored label for the user's role
const colors = {
  admin: "border-red-400/30 bg-red-400/10 text-red-300",
  agent: "border-sky-400/30 bg-sky-400/10 text-sky-300",
  customer: "border-amber-400/30 bg-amber-400/10 text-amber-300",
};

export default function RoleBadge({ role = "customer", className }) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border px-2.5 py-0.5 text-[10px] font-medium uppercase tracking-[0.2em]",
        colors[role] || colors.customer,
        className,
      )}
    >
      {role}
    </span>
  );
}
