"use client";

import { cn } from "@/lib/utils";

// A card with a soft gold light that follows the mouse
export default function SpotlightCard({ children, className }) {
  function handleMove(e) {
    const box = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--x", `${e.clientX - box.left}px`);
    e.currentTarget.style.setProperty("--y", `${e.clientY - box.top}px`);
  }

  return (
    <div
      onMouseMove={handleMove}
      className={cn(
        "group relative overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03] transition-colors duration-500 hover:border-primary/30",
        className,
      )}
    >
      {/* The light */}
      <div className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100 bg-[radial-gradient(400px_circle_at_var(--x)_var(--y),rgba(251,191,36,0.15),transparent_60%)]" />
      <div className="relative">{children}</div>
    </div>
  );
}
