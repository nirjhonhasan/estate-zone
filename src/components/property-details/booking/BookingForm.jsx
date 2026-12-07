"use client";

import { useState } from "react";
import { CalendarDays, Loader2, Phone, Send } from "lucide-react";
import ChoiceChips from "@/components/properties/filters/ChoiceChips";
import { VISIT_TIMES } from "@/lib/bookingOptions";

const field =
  "w-full rounded-xl border border-white/10 bg-white/5 px-3 py-2.5 text-sm text-white outline-none transition-colors placeholder:text-white/30 focus:border-primary/50";
const label = "mb-2 block text-[11px] uppercase tracking-[0.2em] text-white/50";

const buttonText = {
  visit: "Book my visit",
  buy: "Send purchase request",
  rent: "Send rent request",
};
const placeholders = {
  visit: "Anything we should know? (optional)",
  buy: "Your budget, questions or payment plan (optional)",
  rent: "How long you want to stay, family size… (optional)",
};

// The request form. Sends the data to POST /api/bookings.
export default function BookingForm({ type, propertyId, minDate, onDone }) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");

    // Collect the form values
    const formData = new FormData(e.currentTarget);
    const data = Object.fromEntries(formData.entries());

    setLoading(true);
    const response = await fetch("/api/bookings", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...data, type, propertyId }),
    });
    const result = await response.json().catch(() => ({}));
    setLoading(false);

    if (!response.ok) return setError(result.error || "Something went wrong. Please try again.");
    onDone(result);
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4 animate-in fade-in duration-300">
      {/* Date: visit day, or move-in day for rent */}
      {(type === "visit" || type === "rent") && (
        <div>
          <label htmlFor="booking-date" className={label}>
            {type === "visit" ? "Visit date" : "Move-in date"}
          </label>
          <div className="relative">
            <CalendarDays className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-white/40" />
            <input
              id="booking-date"
              type="date"
              name="date"
              min={minDate}
              required
              className={`${field} pl-9 [color-scheme:dark]`}
            />
          </div>
        </div>
      )}

      {type === "visit" && (
        <fieldset>
          <legend className={label}>Time</legend>
          <ChoiceChips
            name="time"
            options={VISIT_TIMES.map((t) => ({ label: t, value: t }))}
            defaultValue={VISIT_TIMES[0]}
          />
        </fieldset>
      )}

      <div>
        <label htmlFor="booking-phone" className={label}>
          Phone number
        </label>
        <div className="relative">
          <Phone className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-white/40" />
          <input
            id="booking-phone"
            type="tel"
            name="phone"
            required
            placeholder="+880 1XXX-XXXXXX"
            className={`${field} pl-9`}
          />
        </div>
      </div>

      <div>
        <label htmlFor="booking-message" className={label}>
          Message
        </label>
        <textarea
          id="booking-message"
          name="message"
          rows={3}
          maxLength={500}
          placeholder={placeholders[type]}
          className={`${field} resize-none`}
        />
      </div>

      {error && (
        <p className="rounded-xl border border-red-500/30 bg-red-500/10 px-3 py-2 text-xs text-red-300 animate-in fade-in">
          {error}
        </p>
      )}

      <button
        type="submit"
        disabled={loading}
        className="group relative flex h-12 w-full items-center justify-center gap-2 overflow-hidden rounded-full bg-primary text-sm font-semibold text-black transition-colors hover:bg-amber-300 disabled:opacity-70"
      >
        {loading ? <Loader2 className="size-4 animate-spin" /> : <Send className="size-4" />}
        {buttonText[type]}
        <span className="absolute inset-y-0 left-0 w-1/2 animate-shine bg-gradient-to-r from-transparent via-white/40 to-transparent" />
      </button>
    </form>
  );
}
