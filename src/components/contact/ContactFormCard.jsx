import GlowOrbs from "@/components/auth/GlowOrbs";
import ContactForm from "./ContactForm";

// Glass card around the form, with a gold line on top
export default function ContactFormCard() {
  return (
    <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-neutral-950/80 p-6 shadow-2xl shadow-black/50 backdrop-blur-xl sm:p-10 max-sm:p-5 animate-in fade-in slide-in-from-bottom-8 duration-1000 fill-mode-both delay-200">
      <GlowOrbs />
      <div className="absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-primary to-transparent" />
      <div className="relative z-10">
        <ContactForm />
      </div>
    </div>
  );
}
