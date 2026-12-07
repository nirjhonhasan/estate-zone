import Image from "next/image";
import {
  BadgeCheck,
  CircleAlert,
  CreditCard,
  House,
  KeyRound,
  Lock,
  MapPin,
  ShieldCheck,
} from "lucide-react";
import { formatPrice } from "@/lib/format";
import { paymentLabel } from "@/lib/bookingOptions";
import StripePaymentForm from "./StripePaymentForm";

// Approved request: summary on the left, card form on the right
export default function CheckoutView({ booking, payment, publishableKey, testMode, notice }) {
  const next = [
    {
      icon: CreditCard,
      title: "Pay by card",
      text: "Type your card right here. Stripe keeps it safe.",
    },
    {
      icon: BadgeCheck,
      title: "Instant confirmation",
      text: "Your receipt shows up straight away.",
    },
    {
      icon: KeyRound,
      title: "We get in touch",
      text: {
        visit: "We meet you at the home on your visit day.",
        rent: "We arrange your move-in day.",
        buy: "We start the buying paperwork.",
      }[booking.type],
    },
  ];

  return (
    <div className="grid grid-cols-1 gap-6 xl:grid-cols-[minmax(0,1fr)_380px]">
      {notice && (
        <p className="flex items-start gap-2 rounded-2xl border border-amber-400/30 bg-amber-400/10 px-4 py-3 text-sm text-amber-200 xl:col-span-2 animate-in fade-in">
          <CircleAlert className="mt-0.5 size-4 shrink-0" /> {notice}
        </p>
      )}

      {/* Left: what you are paying for */}
      <section className="min-w-0 overflow-hidden rounded-3xl border border-border bg-card/60 animate-in fade-in slide-in-from-bottom-4 duration-500">
        <div className="relative aspect-[16/9] min-h-56 bg-muted">
          {booking.image ? (
            <Image
              src={booking.image}
              alt=""
              fill
              unoptimized
              sizes="(min-width: 1280px) 55vw, 100vw"
              className="object-cover"
            />
          ) : (
            <House className="absolute inset-0 m-auto size-10 text-muted-foreground" />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />
          <span className="absolute top-4 left-4 inline-flex items-center gap-1.5 rounded-full bg-emerald-400 px-3 py-1 text-[11px] font-semibold text-black">
            <BadgeCheck className="size-3.5" /> Approved
          </span>
          <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
            <p className="text-[11px] uppercase tracking-[0.25em] text-primary">
              {booking.type} request
            </p>
            <h2 className="mt-1 text-xl font-medium text-white sm:text-2xl">
              {booking.property.title}
            </h2>
            {booking.place && (
              <p className="mt-1 flex items-center gap-1.5 text-xs text-white/60">
                <MapPin className="size-3.5 text-primary" /> {booking.place}
              </p>
            )}
          </div>
        </div>

        {/* What happens next */}
        <div className="p-5 sm:p-6">
          <h3 className="text-sm font-medium">What happens next</h3>
          <ol className="mt-4 grid gap-4 sm:grid-cols-3">
            {next.map(({ icon: Icon, title, text }, i) => (
              <li key={title} className="flex gap-3 sm:flex-col">
                <span className="relative flex size-10 shrink-0 items-center justify-center rounded-xl border border-primary/30 bg-primary/10 text-primary">
                  <Icon className="size-4" />
                  <span className="absolute -top-1.5 -right-1.5 flex size-4 items-center justify-center rounded-full bg-primary text-[9px] font-bold text-black">
                    {i + 1}
                  </span>
                </span>
                <div>
                  <p className="text-sm">{title}</p>
                  <p className="mt-0.5 text-xs text-muted-foreground">{text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Right: amount + pay */}
      <aside className="relative h-fit overflow-hidden rounded-3xl border border-primary/40 bg-card/80 p-5 shadow-2xl shadow-primary/10 sm:p-6 xl:sticky xl:top-24 animate-in fade-in slide-in-from-bottom-6 duration-700">
        <div className="pointer-events-none absolute -top-24 -right-24 size-56 rounded-full bg-primary/20 blur-3xl" />

        <div className="relative">
          <p className="text-[10px] uppercase tracking-[0.25em] text-muted-foreground">
            Amount to pay
          </p>
          <p className="mt-1 text-3xl font-semibold text-primary sm:text-4xl">
            {formatPrice(booking.amount)}
          </p>

          <dl className="mt-5 space-y-2 border-t border-border pt-4 text-sm">
            {booking.price > 0 && (
              <div className="flex justify-between gap-4">
                <dt className="text-muted-foreground">
                  {booking.purpose === "rent" ? "Monthly rent" : "Property price"}
                </dt>
                <dd>{formatPrice(booking.price)}</dd>
              </div>
            )}
            <div className="flex justify-between gap-4">
              <dt className="text-muted-foreground">
                {paymentLabel(booking.type, booking.purpose)}
              </dt>
              <dd>{formatPrice(booking.amount)}</dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt className="text-muted-foreground">Service fee</dt>
              <dd className="text-emerald-300">Free</dd>
            </div>
            <div className="flex justify-between gap-4 border-t border-border pt-3 text-base font-semibold">
              <dt>Total</dt>
              <dd className="text-primary">{formatPrice(booking.amount)}</dd>
            </div>
          </dl>

          {payment.ok && publishableKey ? (
            <StripePaymentForm
              publishableKey={publishableKey}
              clientSecret={payment.clientSecret}
              amount={formatPrice(booking.amount)}
            />
          ) : (
            <p className="mt-5 rounded-xl border border-border bg-background/60 px-4 py-3 text-xs text-muted-foreground">
              {payment.error ||
                "Online payment is not set up yet. Please contact us to complete this payment."}
            </p>
          )}

          {/* Trust line */}
          <div className="mt-5 space-y-2 text-xs text-muted-foreground">
            <p className="flex items-center gap-2">
              <Lock className="size-3.5 text-primary" /> Secure checkout by Stripe
            </p>
            <p className="flex items-center gap-2">
              <ShieldCheck className="size-3.5 text-primary" /> We never see or store your card
            </p>
            <div className="flex flex-wrap gap-1.5 pt-1">
              {["Visa", "Mastercard", "Amex"].map((card) => (
                <span
                  key={card}
                  className="rounded-md border border-border bg-background/60 px-2 py-0.5 text-[10px] font-medium"
                >
                  {card}
                </span>
              ))}
            </div>
          </div>

          {testMode && (
            <p className="mt-5 rounded-xl border border-sky-400/30 bg-sky-400/10 px-4 py-3 text-xs text-sky-200">
              <b>Test mode:</b> use card <span className="font-mono">4242 4242 4242 4242</span>, any
              future date and any CVC. No real money is charged.
            </p>
          )}
        </div>
      </aside>
    </div>
  );
}
