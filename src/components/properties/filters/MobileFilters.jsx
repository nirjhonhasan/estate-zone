"use client";

import { useState } from "react";
import { SlidersHorizontal } from "lucide-react";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import FilterForm from "./FilterForm";

// On phones and tablets the filters open in a side panel
export default function MobileFilters({ options, filters, activeCount }) {
  const [open, setOpen] = useState(false);

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger className="flex h-10 items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 text-sm text-white transition-colors hover:border-primary lg:hidden">
        <SlidersHorizontal className="size-4 text-primary" />
        Filters
        {activeCount > 0 && (
          <span className="flex size-5 items-center justify-center rounded-full bg-primary text-[10px] font-bold text-black">
            {activeCount}
          </span>
        )}
      </SheetTrigger>

      <SheetContent
        side="left"
        className="w-[88vw] max-w-sm overflow-y-auto border-white/10 bg-neutral-950 p-0"
      >
        <SheetHeader className="border-b border-white/10 p-5">
          <SheetTitle className="flex items-center gap-2 text-white">
            <SlidersHorizontal className="size-4 text-primary" />
            Filters
          </SheetTitle>
          <SheetDescription>Narrow down the homes you see.</SheetDescription>
        </SheetHeader>
        <div className="p-5">
          <FilterForm
            key={JSON.stringify(filters)}
            options={options}
            filters={filters}
            onApplied={() => setOpen(false)}
          />
        </div>
      </SheetContent>
    </Sheet>
  );
}
