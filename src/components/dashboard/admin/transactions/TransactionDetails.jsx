import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  CircleCheck,
  CreditCard,
  ExternalLink,
  House,
  Mail,
  Phone,
  Receipt,
  ShieldAlert,
  User,
} from "lucide-react";
import { requireAdmin } from "@/lib/session";
import { getTransaction } from "@/lib/transactions";
import { getPropertyById } from "@/lib/properties";
import { formatDate, formatPrice } from "@/lib/format";
import { paymentLabel } from "@/lib/bookingOptions";
import TypeBadge from "../../shared/TypeBadge";
import StatusBadge from "../../shared/StatusBadge";

// Admin only: everything about one payment, with live data from Stripe
export default async function TransactionDetails({ params }) {
  await requireAdmin();
  const { id } = await params;
  const t = await getTransaction(id);
  if (!t) notFound();

  const property = await getPropertyById(t.property?.id);
  const s = t.stripe;
  const money = (n, currency) =>
    `${currency?.toUpperCase()} ${Number(n).toLocaleString("en-US", { minimumFractionDigits: 2 })}`;

  return (
    <>
      <Link
        href="/dashboard/transactions"
        className="mb-6 inline-flex items-center gap-2 text-xs text-muted-foreground hover:text-primary"
      >
        <ArrowLeft className="size-4" /> All transactions
      </Link>

      {/* Top: amount + status */}
      <div className="relative overflow-hidden rounded-3xl border border-emerald-400/30 bg-card/70 p-6 sm:p-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
        <div className="pointer-events-none absolute -top-24 -right-24 size-64 rounded-full bg-emerald-400/15 blur-3xl" />
        <div className="relative flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="min-w-0">
            <p className="flex items-center gap-2 text-xs text-emerald-300">
              <CircleCheck className="size-4" />{" "}
              {s?.status === "succeeded" || !s ? "Payment received" : `Stripe status: ${s.status}`}
              {s?.testMode && (
                <span className="rounded-full bg-sky-400/15 px-2 py-0.5 text-[10px] text-sky-300">
                  Test mode
                </span>
              )}
            </p>
            <p className="mt-2 text-4xl font-semibold">{formatPrice(t.amount)}</p>
            <p className="mt-2 flex flex-wrap items-center gap-2 text-sm text-muted-foreground">
              <TypeBadge type={t.type} /> {paymentLabel(t.type, t.property?.purpose)} ·{" "}
              {formatDate(t.paidAt, true)}
            </p>
            <p
              className="mt-3 truncate font-mono text-xs text-muted-foreground"
              title={t.transactionId}
            >
              {t.transactionId}
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            {s?.receiptUrl && (
              <LinkButton href={s.receiptUrl} icon={Receipt}>
                Receipt
              </LinkButton>
            )}
            {s?.dashboardUrl && (
              <LinkButton href={s.dashboardUrl} icon={ExternalLink}>
                Open in Stripe
              </LinkButton>
            )}
          </div>
        </div>
        {s?.refunded > 0 && (
          <p className="relative mt-5 rounded-xl border border-amber-400/30 bg-amber-400/10 px-4 py-2 text-xs text-amber-200">
            {formatPrice(s.refunded)} of this payment was refunded in Stripe.
          </p>
        )}
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        {/* Customer */}
        <Panel title="Customer" icon={User}>
          <Row label="Name">{t.user?.name}</Row>
          <Row label="Email">
            <a
              href={`mailto:${t.user?.email}`}
              className="inline-flex items-center gap-1 text-primary hover:underline"
            >
              <Mail className="size-3.5" />
              {t.user?.email}
            </a>
          </Row>
          {t.booking?.phone && (
            <Row label="Phone">
              <a
                href={`tel:${t.booking.phone}`}
                className="inline-flex items-center gap-1 text-primary hover:underline"
              >
                <Phone className="size-3.5" />
                {t.booking.phone}
              </a>
            </Row>
          )}
          {s?.billingName && <Row label="Name on card">{s.billingName}</Row>}
        </Panel>

        {/* Card + Stripe money */}
        <Panel title="Payment" icon={CreditCard}>
          <Row label="Method">{t.provider === "stripe" ? "Card via Stripe" : t.method}</Row>
          {s?.card && (
            <Row label="Card">
              <span className="capitalize">{s.card.brand}</span> •••• {s.card.last4}
              <span className="text-muted-foreground">
                {" "}
                · exp {String(s.card.expMonth).padStart(2, "0")}/{String(s.card.expYear).slice(-2)}
                {s.card.country && ` · ${s.card.country}`}
              </span>
            </Row>
          )}
          {s?.fee && (
            <>
              <Row label="Stripe fee">{money(s.fee.amount, s.fee.currency)}</Row>
              <Row label="You receive">{money(s.fee.net, s.fee.currency)}</Row>
            </>
          )}
          {s?.risk && (
            <Row label="Risk check">
              <span
                className={
                  s.risk === "normal"
                    ? "text-emerald-300"
                    : "inline-flex items-center gap-1 text-amber-300"
                }
              >
                {s.risk !== "normal" && <ShieldAlert className="size-3.5" />}
                {s.risk}
              </span>
            </Row>
          )}
          {t.stripeSessionId && (
            <Row label="Checkout ID">
              <span className="font-mono text-[11px] break-all">{t.stripeSessionId}</span>
            </Row>
          )}
          {!s && t.provider === "stripe" && (
            <p className="pt-2 text-xs text-muted-foreground">
              Live Stripe details could not be loaded right now.
            </p>
          )}
        </Panel>

        {/* Property */}
        <Panel title="Property" icon={House}>
          <div className="flex gap-3 pb-2">
            <div className="relative size-16 shrink-0 overflow-hidden rounded-xl bg-muted">
              {property?.images?.[0] && (
                <Image
                  src={property.images[0]}
                  alt=""
                  fill
                  unoptimized
                  sizes="64px"
                  className="object-cover"
                />
              )}
            </div>
            <div className="min-w-0">
              <p className="truncate font-medium">{t.property?.title}</p>
              {property && (
                <p className="text-xs text-muted-foreground">
                  {[property.area, property.city].filter(Boolean).join(", ")}
                </p>
              )}
              {property ? (
                <Link
                  href={`/properties/${property.id}`}
                  className="text-xs text-primary hover:underline"
                >
                  View listing
                </Link>
              ) : (
                <p className="text-xs text-muted-foreground">This listing was deleted.</p>
              )}
            </div>
          </div>
          {property && (
            <Row label={t.type === "rent" ? "Monthly rent" : "Price"}>
              {formatPrice(property.price)}
            </Row>
          )}
        </Panel>

        {/* Request */}
        <Panel title="Request" icon={Receipt}>
          {t.booking ? (
            <>
              <Row label="Status">
                <StatusBadge status={t.booking.status} />
              </Row>
              <Row label="Sent">{formatDate(t.booking.createdAt, true)}</Row>
              {t.booking.date && (
                <Row label={t.type === "rent" ? "Move in" : "Date"}>
                  {formatDate(t.booking.date)}
                </Row>
              )}
              {t.booking.reviewedBy && <Row label="Approved by">{t.booking.reviewedBy}</Row>}
              {t.booking.message && <Row label="Message">&ldquo;{t.booking.message}&rdquo;</Row>}
            </>
          ) : (
            <p className="text-sm text-muted-foreground">The request was deleted.</p>
          )}
        </Panel>
      </div>
    </>
  );
}

// A card with a title
function Panel({ title, icon: Icon, children }) {
  return (
    <section className="min-w-0 rounded-2xl border border-border bg-card/60 p-5 animate-in fade-in slide-in-from-bottom-4 duration-500 fill-mode-both delay-100">
      <h2 className="mb-3 flex items-center gap-2 text-sm font-medium">
        <span className="flex size-7 items-center justify-center rounded-lg bg-primary/10 text-primary">
          <Icon className="size-3.5" />
        </span>
        {title}
      </h2>
      <dl className="divide-y divide-border text-sm">{children}</dl>
    </section>
  );
}

// One "label: value" line
function Row({ label, children }) {
  return (
    <div className="flex items-start justify-between gap-4 py-2">
      <dt className="shrink-0 text-muted-foreground">{label}</dt>
      <dd className="min-w-0 text-right [overflow-wrap:anywhere]">{children}</dd>
    </div>
  );
}

// Small outline button that opens a link in a new tab
function LinkButton({ href, icon: Icon, children }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className="inline-flex h-10 items-center gap-2 rounded-xl border border-border bg-background/60 px-4 text-sm transition-colors hover:border-primary hover:text-primary"
    >
      <Icon className="size-4" /> {children}
    </a>
  );
}
