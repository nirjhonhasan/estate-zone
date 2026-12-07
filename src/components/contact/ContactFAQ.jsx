import { Mail, MessageCircleQuestion, Plus } from "lucide-react";
import Reveal from "@/components/motion/Reveal";
import { contactMethods, faqs } from "./contactInfo";

const email = contactMethods.find((m) => m.href.startsWith("mailto:"));

// Common questions: heading on the left, answers that slide open on the right
export default function ContactFAQ() {
  return (
    <section className="mx-auto grid max-w-7xl gap-10 px-4 py-24 sm:px-6 lg:grid-cols-[1fr_1.6fr] lg:gap-16 lg:px-12">
      {/* Left: title + help card (stays in view while scrolling on big screens) */}
      <Reveal from="left" className="h-fit lg:sticky lg:top-28">
        <p className="text-xs uppercase tracking-[0.35em] text-primary">FAQ</p>
        <h2 className="mt-3 text-3xl font-light text-white sm:text-4xl">
          Quick <span className="font-semibold text-primary">answers</span>
        </h2>
        <p className="mt-3 text-sm text-white/50">
          The things people ask us most. Can&apos;t find yours? Just ask.
        </p>

        <div className="relative mt-8 overflow-hidden rounded-2xl border border-primary/20 bg-gradient-to-br from-primary/10 to-transparent p-6">
          <MessageCircleQuestion className="absolute -right-4 -bottom-4 size-28 text-primary/10 animate-float motion-reduce:animate-none" />
          <p className="relative text-white">Still have a question?</p>
          <p className="relative mt-1 text-sm text-white/50">
            Our team is happy to help with anything.
          </p>
          <a
            href={email.href}
            className="group relative mt-5 inline-flex items-center gap-2 rounded-full border border-primary/40 px-4 py-2 text-sm text-primary transition-colors hover:bg-primary hover:text-black"
          >
            <Mail className="size-4 transition-transform group-hover:-rotate-12" /> Email us
          </a>
        </div>
      </Reveal>

      {/* Right: the questions */}
      <div className="space-y-3">
        {faqs.map((faq, i) => (
          <Reveal key={faq.q} delay={i * 100}>
            <details
              name="contact-faq"
              className="faq-item group rounded-2xl border border-white/10 bg-white/[0.03] transition-colors duration-300 hover:border-white/20 open:border-primary/40 open:bg-gradient-to-br open:from-primary/[0.07] open:to-transparent"
            >
              <summary className="flex cursor-pointer list-none items-center gap-4 p-5 text-white sm:p-6 [&::-webkit-details-marker]:hidden">
                <span className="text-xs font-semibold text-white/30 tabular-nums transition-colors group-open:text-primary">
                  0{i + 1}
                </span>
                <span className="flex-1 text-sm sm:text-base">{faq.q}</span>
                <span className="flex size-8 shrink-0 items-center justify-center rounded-full border border-white/10 transition-all duration-300 group-open:rotate-45 group-open:border-primary group-open:bg-primary group-open:text-black">
                  <Plus className="size-4" />
                </span>
              </summary>
              <p className="px-5 pb-5 pl-[3.25rem] text-sm leading-relaxed text-white/60 sm:px-6 sm:pb-6 sm:pl-[3.75rem]">
                {faq.a}
              </p>
            </details>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
