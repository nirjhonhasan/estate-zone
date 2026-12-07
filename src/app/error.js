"use client";

import Link from "next/link";
import { RotateCw, TriangleAlert } from "lucide-react";

// Shown when any page breaks unexpectedly (pages with their own error.js use that one instead)
export default function ErrorPage({ reset }) {
  return (
    <main className="mx-auto flex min-h-[70svh] max-w-md flex-col items-center justify-center px-4 py-24 text-center animate-in fade-in zoom-in-95 duration-500">
      <span className="flex size-16 items-center justify-center rounded-2xl border border-primary/30 bg-primary/10 text-primary">
        <TriangleAlert className="size-7" />
      </span>
      <h1 className="mt-6 text-2xl font-light text-white">Something went wrong</h1>
      <p className="mt-2 text-sm text-white/60">
        Sorry, this page couldn&apos;t load. Please try again, or go back home.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <button
          onClick={reset}
          className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-medium text-black hover:bg-amber-300"
        >
          <RotateCw className="size-4" /> Try again
        </button>
        <Link
          href="/"
          className="rounded-full border border-white/15 px-5 py-2.5 text-sm text-white/80 hover:border-primary/50"
        >
          Go home
        </Link>
      </div>
    </main>
  );
}
