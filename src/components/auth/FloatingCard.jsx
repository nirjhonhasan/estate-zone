// Small glass card that floats up and down
export default function FloatingCard({ icon: Icon, value, label, className = "" }) {
  return (
    <div
      className={`absolute flex items-center gap-3 rounded-2xl border border-white/15 bg-white/10 px-4 py-3 shadow-2xl backdrop-blur-md animate-float ${className}`}
    >
      <div className="flex size-10 items-center justify-center rounded-xl bg-amber-400 text-black">
        <Icon className="size-5" />
      </div>
      <div>
        <p className="text-lg font-semibold leading-none text-white">{value}</p>
        <p className="mt-1 text-xs text-white/60">{label}</p>
      </div>
    </div>
  );
}
