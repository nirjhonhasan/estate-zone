// Soft glowing balls that move slowly in the background
export default function GlowOrbs() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      <div className="absolute -top-32 -right-32 size-96 rounded-full bg-amber-500/20 blur-3xl animate-orb" />
      <div className="absolute -bottom-40 -left-20 size-[28rem] rounded-full bg-orange-600/10 blur-3xl animate-orb [animation-delay:-7s]" />
      {/* Faint grid lines */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:48px_48px] [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_75%)]" />
    </div>
  );
}
