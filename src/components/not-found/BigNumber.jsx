import { House } from "lucide-react";

// Giant "4 🏠 4": the middle zero is a glowing house
export default function BigNumber() {
  const four = "bg-gradient-to-b from-white via-white/80 to-white/10 bg-clip-text text-transparent";

  return (
    <div className="flex items-center justify-center gap-2 text-[30vw] leading-none font-semibold tracking-tighter select-none sm:gap-4 sm:text-[11rem] lg:text-[14rem]">
      <span className={`${four} animate-in fade-in slide-in-from-left-8 duration-1000`}>4</span>

      {/* The "0": a ring with a floating house inside */}
      <span className="relative flex size-[24vw] items-center justify-center animate-in fade-in zoom-in-50 duration-1000 sm:size-36 lg:size-44">
        <span className="absolute inset-0 rounded-full border-[3px] border-primary/70 shadow-[0_0_60px_-10px] shadow-primary" />
        <span className="absolute inset-3 animate-spin rounded-full border border-dashed border-primary/30 [animation-duration:20s]" />
        <House
          className="size-1/2 animate-float text-primary drop-shadow-[0_0_25px_rgba(251,191,36,0.6)]"
          strokeWidth={1.5}
        />
      </span>

      <span className={`${four} animate-in fade-in slide-in-from-right-8 duration-1000`}>4</span>
    </div>
  );
}
