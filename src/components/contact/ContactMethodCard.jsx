import { ArrowUpRight } from "lucide-react";

// One clickable card: phone, email or website
export default function ContactMethodCard({
  icon: Icon,
  label,
  value,
  href,
  action,
  className = "",
}) {
  const isExternal = href.startsWith("http");

  return (
    <a
      href={href}
      target={isExternal ? "_blank" : undefined}
      rel={isExternal ? "noopener noreferrer" : undefined}
      className={`group relative flex items-center gap-4 overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] p-5 backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:bg-white/[0.06] hover:shadow-2xl hover:shadow-primary/10 animate-in fade-in slide-in-from-left-6 duration-700 fill-mode-both ${className}`}
    >
      {/* Soft glow that appears on hover */}
      <div className="pointer-events-none absolute -right-10 -top-10 size-32 rounded-full bg-primary/20 opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-100" />

      <div className="flex size-12 shrink-0 items-center sm:size-14 justify-center rounded-2xl bg-gradient-to-br from-amber-300 to-amber-600 text-black shadow-lg shadow-amber-500/20 transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-6">
        <Icon className="size-6" />
      </div>

      <div className="min-w-0 flex-1">
        <p className="text-[10px] uppercase tracking-[0.25em] text-white/40">{label}</p>
        <p className="mt-1 truncate text-base text-white sm:text-lg">{value}</p>
        <p className="mt-1 text-xs text-primary">{action}</p>
      </div>

      <ArrowUpRight className="size-5 shrink-0 text-white/30 transition-all duration-300 group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-primary" />
    </a>
  );
}
