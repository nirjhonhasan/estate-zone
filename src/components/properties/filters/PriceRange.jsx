"use client";

import { useState } from "react";
import { Slider } from "@/components/ui/slider";
import { shortPrice } from "@/lib/format";

// Two-handle price slider. The lowest and highest prices come from the database.
// Hidden inputs send the chosen values with the form.
export default function PriceRange({ min, max, defaultMin, defaultMax }) {
  const top = max > min ? max : min + 1;
  const [value, setValue] = useState([
    Math.max(min, defaultMin ?? min),
    Math.min(top, defaultMax ?? top),
  ]);

  return (
    <div>
      <div className="mb-4 flex items-center justify-between gap-2 text-sm">
        <span className="rounded-lg border border-white/10 bg-white/5 px-2.5 py-1 text-white">
          {shortPrice(value[0])}
        </span>
        <span className="h-px flex-1 bg-white/10" />
        <span className="rounded-lg border border-white/10 bg-white/5 px-2.5 py-1 text-white">
          {shortPrice(value[1])}
        </span>
      </div>

      <Slider
        min={min}
        max={top}
        step={Math.max(1, Math.round((top - min) / 100))}
        value={value}
        onValueChange={setValue}
        aria-label="Price range"
      />

      <input type="hidden" name="minPrice" value={value[0]} />
      <input type="hidden" name="maxPrice" value={value[1]} />
    </div>
  );
}
