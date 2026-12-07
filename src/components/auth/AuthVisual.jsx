import Image from "next/image";
import { Home, Star } from "lucide-react";
import FloatingCard from "./FloatingCard";

// Left side: big photo with cinematic effects (only on large screens)
export default function AuthVisual({ image, quote, author }) {
  return (
    <div className="relative hidden overflow-hidden lg:block">
      {/* Photo with slow zoom */}
      <Image
        src={image}
        alt="Luxury home"
        fill
        sizes="55vw"
        priority
        className="object-cover animate-ken-burns"
      />

      {/* Dark overlays */}
      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-black/50" />
      <div className="absolute inset-0 bg-gradient-to-r from-transparent to-black/60" />

      {/* Moving light beam */}
      <div className="absolute -inset-y-20 left-1/3 w-40 bg-gradient-to-r from-transparent via-white/10 to-transparent blur-2xl animate-light-sweep" />

      {/* Floating info cards */}
      <FloatingCard
        icon={Home}
        value="1,200+"
        label="Premium properties"
        className="top-28 left-10"
      />
      <FloatingCard
        icon={Star}
        value="4.9 / 5"
        label="Happy customers"
        className="top-56 right-10 [animation-delay:-3s]"
      />

      {/* Quote at the bottom */}
      <div className="absolute inset-x-10 bottom-12 animate-in fade-in slide-in-from-bottom-8 duration-1000 fill-mode-both delay-300">
        <div className="mb-4 h-px w-16 bg-amber-400" />
        <p className="max-w-md text-2xl font-light leading-snug text-white">“{quote}”</p>
        <p className="mt-4 text-xs uppercase tracking-[0.3em] text-white/50">{author}</p>
      </div>
    </div>
  );
}
