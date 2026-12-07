import { Phone } from "lucide-react";

// Gold banner at the bottom: "Prefer to talk?"
export default function CallBanner() {
  return (
    <section className="px-6 pb-24">
      <div className="relative mx-auto max-w-5xl overflow-hidden rounded-3xl bg-gradient-to-br from-amber-300 via-amber-400 to-amber-600 p-10 text-black md:p-14">
        <div className="absolute -right-16 -top-16 size-64 rounded-full border-[40px] border-white/20" />
        <div className="absolute -bottom-20 left-1/3 size-48 rounded-full bg-white/10 blur-2xl" />
        <div className="relative flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
          <div>
            <h2 className="text-3xl font-semibold">Prefer to talk?</h2>
            <p className="mt-2 text-black/70">Give us a call. We are happy to help.</p>
          </div>
          <a
            href="tel:+8801817074492"
            className="group flex items-center gap-3 rounded-full bg-black px-6 py-4 text-white transition-transform hover:scale-105"
          >
            <Phone className="size-5 text-primary transition-transform group-hover:rotate-12" />
            +880 1817-074492
          </a>
        </div>
      </div>
    </section>
  );
}
