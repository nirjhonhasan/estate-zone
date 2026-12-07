// Huge "ESTATE ZONE" text that fades into the bottom of the page
export default function Wordmark() {
  return (
    <div className="pointer-events-none overflow-hidden select-none" aria-hidden="true">
      <p className="translate-y-[18%] text-center text-[13.5vw] font-semibold leading-none tracking-tighter whitespace-nowrap">
        <span className="bg-gradient-to-b from-white/20 via-white/[0.06] to-transparent bg-clip-text text-transparent">
          ESTATE
        </span>
        <span className="bg-gradient-to-b from-amber-400/40 via-amber-400/10 to-transparent bg-clip-text text-transparent">
          ZONE
        </span>
      </p>
    </div>
  );
}
