"use client";

import { useState } from "react";
import { CalendarCheck, HandCoins, KeyRound, ShieldCheck } from "lucide-react";
import { cn } from "@/lib/utils";
import { formatPrice } from "@/lib/format";
import BookingForm from "./BookingForm";
import BookingSuccess from "./BookingSuccess";
import SignInPrompt from "./SignInPrompt";

// The card on the right: price + "Book a visit" and "Buy now" / "Rent now"
export default function BookingPanel({ property, user, minDate }) {
  const isRent = property.purpose === "rent";
  const tabs = [
    { type: "visit", label: "Book a visit", icon: CalendarCheck, action: "book a visit" },
    isRent
      ? { type: "rent", label: "Rent now", icon: KeyRound, action: "rent this home" }
      : { type: "buy", label: "Buy now", icon: HandCoins, action: "buy this property" },
  ];

  const [type, setType] = useState("visit");
  const [booking, setBooking] = useState(null); // the saved request
  const active = tabs.find((tab) => tab.type === type);

  return (
    <div id="booking" className="scroll-mt-24 overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-b from-white/[0.07] to-white/[0.02] shadow-2xl shadow-black/40">
      {/* Price */}
      <div className="relative border-b border-white/10 p-6">
        <div className="pointer-events-none absolute -top-16 -right-16 size-40 rounded-full bg-primary/20 blur-3xl" />
        <p className="text-[10px] uppercase tracking-[0.3em] text-white/40">{isRent ? "Monthly rent" : "Asking price"}</p>
        <p className="mt-1 text-3xl font-semibold text-white">
          {formatPrice(property.price)}
          {isRent && <span className="text-sm font-normal text-white/50"> /month</span>}
        </p>
      </div>

      <div className="p-6">
        {/* Tabs */}
        <div className="grid grid-cols-2 gap-1 rounded-full border border-white/10 bg-black/40 p-1">
          {tabs.map(({ type: tabType, label, icon: Icon }) => (
            <button
              key={tabType}
              type="button"
              onClick={() => {
                setType(tabType);
                setBooking(null);
              }}
              aria-pressed={type === tabType}
              className={cn(
                "flex h-10 items-center justify-center gap-2 rounded-full text-xs font-medium transition-all sm:text-sm",
                type === tabType ? "bg-primary text-black shadow-lg shadow-primary/20" : "text-white/60 hover:text-white"
              )}
            >
              <Icon className="size-4" />
              {label}
            </button>
          ))}
        </div>

        <div className="mt-6">
          {!user ? (
            <SignInPrompt propertyId={property.id} action={active.action} />
          ) : booking ? (
            <BookingSuccess booking={booking} onReset={() => setBooking(null)} />
          ) : (
            <>
              <p className="mb-4 text-xs text-white/40">
                Requesting as <span className="text-white/80">{user.name}</span>
              </p>
              {/* key: a fresh, empty form for each tab */}
              <BookingForm key={type} type={type} propertyId={property.id} minDate={minDate} onDone={setBooking} />
            </>
          )}
        </div>

        <p className="mt-6 flex items-center justify-center gap-2 text-[11px] text-white/40">
          <ShieldCheck className="size-3.5 text-primary" />
          Free to request. No payment needed now.
        </p>
      </div>
    </div>
  );
}
