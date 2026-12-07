"use client";

import { useState } from "react";
import { ArrowRight, Check, Loader2, Mail } from "lucide-react";
import { subscribeNewsletter } from "@/lib/actions/newsletter";

// Email box: "Get new listings in your inbox"
export default function NewsletterForm() {
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");

    // Collect the form values
    const formData = new FormData(e.currentTarget);
    const data = Object.fromEntries(formData.entries()); // { email }

    setLoading(true);
    const result = await subscribeNewsletter(data);
    setLoading(false);

    if (!result.ok) return setError(result.error);
    setDone(true);
  }

  if (done) {
    return (
      <div className="flex items-center gap-3 rounded-full border border-primary/30 bg-primary/10 px-5 py-4 text-sm text-primary animate-in fade-in zoom-in-95">
        <Check className="size-5 shrink-0" />
        You&apos;re in! Watch your inbox for new homes.
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="w-full">
      <div className="group flex items-center gap-2 rounded-full border border-white/10 bg-white/5 p-1.5 pl-5 backdrop-blur-md transition-colors focus-within:border-primary/50">
        <Mail className="size-4 shrink-0 text-white/40 transition-colors group-focus-within:text-primary" />
        <input
          type="email"
          name="email"
          required
          placeholder="Your email address"
          aria-label="Email address"
          className="min-w-0 flex-1 bg-transparent py-2 text-sm text-white outline-none placeholder:text-white/30"
        />
        <button
          type="submit"
          disabled={loading}
          className="flex shrink-0 items-center gap-2 rounded-full bg-primary px-4 py-2.5 text-sm font-semibold text-black transition-all hover:bg-amber-300 disabled:opacity-60 sm:px-5"
        >
          {loading ? (
            <Loader2 className="size-4 animate-spin" />
          ) : (
            <ArrowRight className="size-4 sm:hidden" />
          )}
          <span className="hidden sm:inline">Subscribe</span>
        </button>
      </div>
      {error && <p className="mt-2 pl-5 text-xs text-red-300">{error}</p>}
    </form>
  );
}
