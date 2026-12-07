// Title + small text above the form
export default function AuthHeader({ eyebrow, title, subtitle }) {
  return (
    <div className="mb-8 animate-in fade-in slide-in-from-bottom-4 duration-700 fill-mode-both">
      <p className="mb-3 text-xs uppercase tracking-[0.35em] text-amber-400">{eyebrow}</p>
      <h1 className="text-4xl font-light text-white">{title}</h1>
      <p className="mt-3 text-sm text-white/50">{subtitle}</p>
    </div>
  );
}
