import { Plus } from "lucide-react";
import { faqs } from "./contactInfo";

// Common questions. Click a question to open the answer.
export default function ContactFAQ() {
  return (
    <section className="mx-auto max-w-3xl px-6 py-24">
      <div className="mb-10 text-center">
        <p className="text-xs uppercase tracking-[0.35em] text-primary">FAQ</p>
        <h2 className="mt-3 text-3xl font-light text-white">Quick answers</h2>
      </div>

      <div className="space-y-3">
        {faqs.map((faq) => (
          <details
            key={faq.q}
            className="group rounded-2xl border border-white/10 bg-white/[0.03] px-6 py-5 transition-colors open:border-primary/30 open:bg-white/[0.05]"
          >
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-white [&::-webkit-details-marker]:hidden">
              {faq.q}
              <Plus className="size-5 shrink-0 text-primary transition-transform duration-300 group-open:rotate-45" />
            </summary>
            <p className="mt-3 text-sm leading-relaxed text-white/60">{faq.a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
