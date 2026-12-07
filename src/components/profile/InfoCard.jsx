// One small box with an icon, a label and a value
export default function InfoCard({ icon: Icon, label, value, className = "" }) {
  return (
    <div
      className={`rounded-2xl border border-white/10 bg-white/[0.03] p-5 transition-colors hover:border-amber-400/30 hover:bg-white/[0.05] animate-in fade-in slide-in-from-bottom-4 duration-700 fill-mode-both ${className}`}
    >
      <div className="mb-4 flex size-10 items-center justify-center rounded-xl bg-amber-400/10 text-amber-400">
        <Icon className="size-5" />
      </div>
      <p className="text-xs uppercase tracking-[0.2em] text-white/40">{label}</p>
      <p className="mt-1 truncate text-white">{value}</p>
    </div>
  );
}
