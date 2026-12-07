// A small "for sale" style sign that swings a little
export default function LostSign() {
  return (
    <div className="inline-flex origin-top animate-swing flex-col items-center">
      {/* Two strings */}
      <div className="flex w-28 justify-between px-4">
        <span className="h-5 w-px bg-white/30" />
        <span className="h-5 w-px bg-white/30" />
      </div>
      <div className="rounded-xl border border-primary/40 bg-black/60 px-5 py-2 text-center backdrop-blur-md">
        <p className="text-[10px] uppercase tracking-[0.4em] text-primary">Lot #404</p>
        <p className="text-xs font-medium text-white">Moved out</p>
      </div>
    </div>
  );
}
