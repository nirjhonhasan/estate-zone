// A line with "or" in the middle
export default function OrDivider({ text = "or continue with email" }) {
  return (
    <div className="my-6 flex items-center gap-4 animate-in fade-in duration-700 fill-mode-both delay-100">
      <div className="h-px flex-1 bg-gradient-to-r from-transparent to-white/15" />
      <span className="text-[10px] uppercase tracking-[0.3em] text-white/40">{text}</span>
      <div className="h-px flex-1 bg-gradient-to-l from-transparent to-white/15" />
    </div>
  );
}
