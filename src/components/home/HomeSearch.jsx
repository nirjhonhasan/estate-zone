"use client";

import { useState } from "react";
import Form from "next/form";
import { LayoutGrid, MapPin, Search } from "lucide-react";
import { CATEGORIES } from "@/lib/propertyOptions";
import { cn } from "@/lib/utils";

const tabs = [
  { label: "Buy", value: "sale" },
  { label: "Rent", value: "rent" },
  { label: "All", value: "" },
];

// Glass search card in the hero: Buy/Rent tabs + place + type.
// next/form sends the values to /properties?purpose=&q=&category=
export default function HomeSearch() {
  const [purpose, setPurpose] = useState("sale");
  const activeIndex = tabs.findIndex((t) => t.value === purpose);

  return (
    <Form
      action="/properties"
      className="w-full max-w-3xl rounded-3xl border border-white/15 bg-black/45 p-2 shadow-2xl shadow-black/60 backdrop-blur-xl"
    >
      {/* Empty values are skipped by the properties page, so "All" is fine */}
      <input type="hidden" name="purpose" value={purpose} />

      {/* Tabs with a gold pill that slides */}
      <div className="relative mb-2 grid w-full grid-cols-3 rounded-2xl bg-white/5 p-1 sm:w-72">
        <span
          aria-hidden="true"
          className="absolute inset-y-1 left-1 w-[calc((100%-0.5rem)/3)] rounded-xl bg-primary transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
          style={{ transform: `translateX(${activeIndex * 100}%)` }}
        />
        {tabs.map((tab) => (
          <button
            key={tab.label}
            type="button"
            onClick={() => setPurpose(tab.value)}
            aria-pressed={purpose === tab.value}
            className={cn(
              "relative z-10 rounded-xl py-2 text-sm font-medium transition-colors duration-300",
              purpose === tab.value ? "text-black" : "text-white/60 hover:text-white",
            )}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Fields */}
      <div className="flex flex-col gap-2 md:flex-row">
        <label className="flex min-w-0 flex-1 items-center gap-3 rounded-2xl bg-white/5 px-4 py-3 transition-colors focus-within:bg-white/10">
          <MapPin className="size-4 shrink-0 text-primary" />
          <input
            name="q"
            placeholder="City, area or title"
            aria-label="Where"
            className="min-w-0 flex-1 bg-transparent text-sm text-white outline-none placeholder:text-white/40"
          />
        </label>

        <label className="flex items-center gap-3 rounded-2xl bg-white/5 px-4 py-3 transition-colors focus-within:bg-white/10 md:w-48">
          <LayoutGrid className="size-4 shrink-0 text-primary" />
          <select
            name="category"
            aria-label="Property type"
            defaultValue=""
            className="min-w-0 flex-1 cursor-pointer bg-transparent text-sm text-white capitalize outline-none [&>option]:bg-neutral-900"
          >
            <option value="">Any type</option>
            {CATEGORIES.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </label>

        <button
          type="submit"
          className="group relative flex items-center justify-center gap-2 overflow-hidden rounded-2xl bg-primary px-6 py-3 text-sm font-semibold text-black transition-colors hover:bg-amber-300"
        >
          {/* Light that sweeps across the button */}
          <span className="pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-white/40 blur-md animate-shine motion-reduce:hidden" />
          <Search className="relative size-4" />
          <span className="relative">Search</span>
        </button>
      </div>
    </Form>
  );
}
