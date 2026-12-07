"use client";

import { ArrowUp } from "lucide-react";

// Round button that scrolls smoothly to the top
export default function BackToTop() {
  return (
    <button
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      aria-label="Back to top"
      className="group flex size-11 items-center justify-center rounded-full border border-white/15 text-white/70 transition-all hover:border-primary hover:bg-primary hover:text-black"
    >
      <ArrowUp className="size-4 transition-transform group-hover:-translate-y-0.5" />
    </button>
  );
}
