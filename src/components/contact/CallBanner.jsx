import { Mail, Phone } from "lucide-react";
import Reveal from "@/components/motion/Reveal";
import { contactMethods } from "./contactInfo";

const [phone, email] = contactMethods;

// Gold banner at the bottom: "Prefer to talk?"
export default function CallBanner() {
  return (
    <section className="px-4 pb-24 sm:px-6">
      <Reveal from="scale" className="mx-auto max-w-5xl">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-amber-200 via-amber-500 to-amber-300 bg-[length:200%_200%] p-7 text-black animate-gradient-x motion-reduce:animate-none sm:p-10 md:p-14">
          {/* Turning ring + soft light */}
          <div className="absolute -top-20 -right-20 size-72 rounded-full border-[40px] border-dashed border-white/25 animate-[spin_30s_linear_infinite] motion-reduce:animate-none" />
          <div className="absolute -bottom-20 left-1/3 size-48 rounded-full bg-white/20 blur-2xl" />
          {/* Shine passing over the banner */}
          <div className="pointer-events-none absolute inset-y-0 left-0 w-1/4 bg-white/30 blur-xl animate-shine motion-reduce:hidden" />

          <div className="relative flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
            <div className="flex items-center gap-5">
              {/* Ringing phone with sound waves */}
              <span className="relative hidden size-16 shrink-0 items-center justify-center rounded-2xl bg-black text-primary sm:flex">
                <span className="absolute inset-0 rounded-2xl border-2 border-black/40 animate-ping-slow" />
                <Phone className="size-7 animate-ring motion-reduce:animate-none" />
              </span>
              <div>
                <h2 className="text-2xl font-semibold sm:text-3xl">Prefer to talk?</h2>
                <p className="mt-1 text-sm text-black/70 sm:text-base">
                  Give us a call. A real person picks up, every working day.
                </p>
              </div>
            </div>

            <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
              <a
                href={phone.href}
                className="group flex items-center justify-center gap-3 rounded-full bg-black px-6 py-3.5 text-sm text-white shadow-xl shadow-black/20 transition-transform hover:scale-105"
              >
                <Phone className="size-4 text-primary transition-transform group-hover:rotate-12" />
                {phone.value}
              </a>
              <a
                href={email.href}
                className="group flex items-center justify-center gap-2 rounded-full border border-black/30 px-6 py-3.5 text-sm font-medium transition-colors hover:bg-black/10"
              >
                <Mail className="size-4 transition-transform group-hover:-rotate-12" /> Email
              </a>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
