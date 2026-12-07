import { Check } from "lucide-react";

const titles = {
  visit: "Visit booked!",
  buy: "Purchase request sent!",
  rent: "Rent request sent!",
};

// "2026-12-15" -> "Tue, 15 December"
function niceDate(date) {
  return new Date(`${date}T00:00:00`).toLocaleDateString("en-GB", {
    weekday: "short",
    day: "numeric",
    month: "long",
  });
}

// Shown after a request is saved
export default function BookingSuccess({ booking, onReset }) {
  return (
    <div className="text-center animate-in fade-in zoom-in-95 duration-500">
      <span className="relative mx-auto flex size-16 items-center justify-center">
        <span className="absolute inset-0 animate-ping rounded-full bg-primary/30 [animation-iteration-count:2]" />
        <span className="relative flex size-16 items-center justify-center rounded-full bg-primary text-black">
          <Check className="size-8" strokeWidth={3} />
        </span>
      </span>
      <p className="mt-5 text-lg font-medium text-white">{titles[booking.type]}</p>
      <p className="mt-1 text-sm text-white/50">
        {booking.type === "visit"
          ? `See you on ${niceDate(booking.date)} at ${booking.time}.`
          : "Our team will call you soon to talk about the next steps."}
      </p>
      <p className="mt-1 text-xs text-white/40">We&apos;ll call you at {booking.phone}.</p>
      <button
        onClick={onReset}
        className="mt-6 text-xs text-primary underline-offset-4 hover:underline"
      >
        Send another request
      </button>
    </div>
  );
}
