import NewsletterForm from "./NewsletterForm";

// Top part of the footer: title + email box
export default function NewsletterBand() {
  return (
    <div
      id="newsletter"
      className="relative scroll-mt-24 overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-white/[0.06] to-white/[0.01] p-6 sm:p-10"
    >
      <div className="pointer-events-none absolute -top-24 -right-24 size-72 rounded-full bg-primary/20 blur-3xl" />
      <div className="relative grid grid-cols-1 items-center gap-6 lg:grid-cols-2 lg:gap-12">
        <div className="min-w-0">
          <p className="text-xs uppercase tracking-[0.35em] text-primary">Stay in the loop</p>
          <h2 className="mt-3 text-2xl font-light text-white sm:text-3xl">
            Be the first to see <span className="text-primary">new homes</span>
          </h2>
          <p className="mt-2 text-sm text-white/50">
            One short email when great places go live. No spam.
          </p>
        </div>
        <div className="min-w-0">
          <NewsletterForm />
        </div>
      </div>
    </div>
  );
}
