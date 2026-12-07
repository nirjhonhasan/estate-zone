import Form from "next/form";
import { Search } from "lucide-react";

// Search box in the header.
// next/form changes the URL to /properties?q=... without a full reload.
export default function HeroSearch() {
  return (
    <Form
      action="/properties"
      className="flex items-center gap-2 rounded-full border border-white/15 bg-black/40 p-1.5 pl-5 shadow-2xl shadow-black/50 backdrop-blur-xl transition-colors focus-within:border-primary/60"
    >
      <Search className="size-4 shrink-0 text-white/40" />
      <input
        name="q"
        placeholder="Search by city, area or title"
        aria-label="Search properties"
        className="min-w-0 flex-1 bg-transparent py-2.5 text-sm text-white outline-none placeholder:text-white/35"
      />
      <button
        type="submit"
        className="shrink-0 rounded-full bg-primary px-4 py-2.5 text-sm font-semibold text-black transition-colors hover:bg-amber-300 sm:px-5"
      >
        Search
      </button>
    </Form>
  );
}
