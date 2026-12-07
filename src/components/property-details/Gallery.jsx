"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, Expand, Images, X } from "lucide-react";
import { cn } from "@/lib/utils";

// Photo gallery: big photo + small ones next to it (tablet and up),
// a swipe-style slider on phones, and a full-screen viewer.
export default function Gallery({ images, title }) {
  const [index, setIndex] = useState(0); // photo shown on phones
  const [viewer, setViewer] = useState(null); // photo number in the full-screen viewer, or null
  const count = images.length;

  const step = (n) => (i) => (i + n + count) % count;

  // Full-screen viewer: keyboard arrows, Esc to close, stop page scrolling
  useEffect(() => {
    if (viewer === null) return;
    function onKey(e) {
      if (e.key === "Escape") setViewer(null);
      if (e.key === "ArrowRight") setViewer((i) => (i + 1) % count);
      if (e.key === "ArrowLeft") setViewer((i) => (i - 1 + count) % count);
    }
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [viewer, count]);

  if (count === 0) return null;

  const side = images.slice(1, 5);
  const extra = count - 5;
  const arrow =
    "absolute top-1/2 z-10 flex size-10 -translate-y-1/2 items-center justify-center rounded-full bg-black/50 text-white backdrop-blur-md transition-colors hover:bg-primary hover:text-black";

  return (
    <>
      {/* Phones: one photo with arrows */}
      <div className="relative aspect-[4/3] overflow-hidden rounded-3xl md:hidden">
        <button
          onClick={() => setViewer(index)}
          className="absolute inset-0"
          aria-label="Open photo"
        >
          <Image
            src={images[index]}
            alt={title}
            fill
            unoptimized
            priority
            sizes="100vw"
            className="object-cover"
          />
        </button>
        {count > 1 && (
          <>
            <button
              onClick={() => setIndex(step(-1))}
              className={`${arrow} left-3`}
              aria-label="Previous photo"
            >
              <ChevronLeft className="size-5" />
            </button>
            <button
              onClick={() => setIndex(step(1))}
              className={`${arrow} right-3`}
              aria-label="Next photo"
            >
              <ChevronRight className="size-5" />
            </button>
            <div className="absolute bottom-3 left-1/2 flex -translate-x-1/2 gap-1.5">
              {images.map((src, i) => (
                <span
                  key={src + i}
                  className={cn(
                    "h-1.5 rounded-full transition-all",
                    i === index ? "w-5 bg-primary" : "w-1.5 bg-white/50",
                  )}
                />
              ))}
            </div>
          </>
        )}
        <span className="absolute top-3 right-3 rounded-full bg-black/50 px-3 py-1 text-xs text-white backdrop-blur-md">
          {index + 1} / {count}
        </span>
      </div>

      {/* Tablet and up: big photo + up to 4 small ones */}
      <div
        className={cn(
          "hidden h-[34rem] gap-3 md:grid md:grid-rows-2",
          side.length === 0 && "md:grid-cols-1",
          side.length > 0 && side.length < 3 && "md:grid-cols-3",
          side.length >= 3 && "md:grid-cols-4",
        )}
      >
        {[images[0], ...side].map((src, i) => {
          const isLast = i === side.length;
          return (
            <button
              key={src + i}
              onClick={() => setViewer(i)}
              className={cn(
                "group relative overflow-hidden rounded-3xl",
                i === 0 && "md:col-span-2 md:row-span-2",
                i === 0 && side.length === 0 && "md:col-span-1",
                isLast && i > 0 && side.length === 3 && "md:col-span-2",
                side.length === 1 && i === 1 && "md:row-span-2",
              )}
              aria-label={`Open photo ${i + 1}`}
            >
              <Image
                src={src}
                alt={`${title} photo ${i + 1}`}
                fill
                unoptimized
                priority={i === 0}
                sizes={i === 0 ? "50vw" : "25vw"}
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <span className="absolute inset-0 bg-black/0 transition-colors group-hover:bg-black/20" />
              {/* "+3 photos" on the last small photo */}
              {isLast && extra > 0 && (
                <span className="absolute inset-0 flex items-center justify-center bg-black/60 text-lg font-medium text-white backdrop-blur-[2px]">
                  +{extra} photos
                </span>
              )}
            </button>
          );
        })}
      </div>

      <button
        onClick={() => setViewer(0)}
        className="mt-3 hidden items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-xs text-white/80 transition-colors hover:border-primary hover:text-primary md:inline-flex"
      >
        <Images className="size-4" />
        View all {count} photos
      </button>

      {/* Full-screen viewer */}
      {viewer !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Photo viewer"
          className="fixed inset-0 z-[60] flex flex-col bg-black/95 backdrop-blur-xl animate-in fade-in duration-300"
        >
          <div className="flex items-center justify-between p-4 text-sm text-white/70">
            <span className="flex items-center gap-2">
              <Expand className="size-4 text-primary" />
              {viewer + 1} / {count}
            </span>
            <button
              onClick={() => setViewer(null)}
              aria-label="Close"
              className="flex size-10 items-center justify-center rounded-full border border-white/15 text-white transition-colors hover:border-primary hover:text-primary"
            >
              <X className="size-5" />
            </button>
          </div>

          <div className="relative min-h-0 flex-1">
            <Image
              key={viewer}
              src={images[viewer]}
              alt={`${title} photo ${viewer + 1}`}
              fill
              unoptimized
              sizes="100vw"
              className="object-contain animate-in fade-in zoom-in-95 duration-300"
            />
            {count > 1 && (
              <>
                <button
                  onClick={() => setViewer(step(-1))}
                  className={`${arrow} left-4`}
                  aria-label="Previous photo"
                >
                  <ChevronLeft className="size-5" />
                </button>
                <button
                  onClick={() => setViewer(step(1))}
                  className={`${arrow} right-4`}
                  aria-label="Next photo"
                >
                  <ChevronRight className="size-5" />
                </button>
              </>
            )}
          </div>

          {/* Small photos at the bottom */}
          <div className="flex justify-center gap-2 overflow-x-auto p-4">
            {images.map((src, i) => (
              <button
                key={src + i}
                onClick={() => setViewer(i)}
                aria-label={`Show photo ${i + 1}`}
                className={cn(
                  "relative size-16 shrink-0 overflow-hidden rounded-xl border-2 transition-all",
                  i === viewer
                    ? "border-primary"
                    : "border-transparent opacity-50 hover:opacity-100",
                )}
              >
                <Image src={src} alt="" fill unoptimized sizes="64px" className="object-cover" />
              </button>
            ))}
          </div>
        </div>
      )}
    </>
  );
}
