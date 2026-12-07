"use client";

import Link from "next/link";
import { RotateCw, ServerCrash } from "lucide-react";

// Shown when the property can't be loaded (for example, estate-server is not running)
export default function PropertyError({ reset }) {
  return (
    <div className="mx-auto flex max-w-md flex-col items-center py-24 text-center animate-in fade-in zoom-in-95 duration-500">
      <span className="flex size-16 items-center justify-center rounded-2xl border border-primary/30 bg-primary/10 text-primary">
        <ServerCrash className="size-7" />
      </span>
      <h1 className="mt-6 text-2xl font-light text-white">We couldn&apos;t load this home</h1>
      <p className="mt-2 text-sm text-white/60">
        Our server is not answering right now. Please try again in a moment.
      </p>
      <div className="mt-8 flex gap-3">
        <button
          onClick={reset}
          className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-medium text-black hover:bg-amber-300"
        >
          <RotateCw className="size-4" /> Try again
        </button>
        <Link
          href="/properties"
          className="rounded-full border border-white/15 px-5 py-2.5 text-sm text-white/80 hover:border-primary/50"
        >
          All properties
        </Link>
      </div>
    </div>
  );
}
