import ContactMethodCard from "./ContactMethodCard";
import OfficeHours from "./OfficeHours";
import { contactMethods } from "./contactInfo";

// Left column: how to reach us
const delays = ["delay-100", "delay-200", "delay-300"];

export default function ContactDetails() {
  return (
    <div className="flex flex-col gap-4">
      <div className="mb-2 animate-in fade-in duration-700">
        <p className="text-xs uppercase tracking-[0.35em] text-primary">Get in touch</p>
        <h2 className="mt-3 text-3xl font-light text-white">We&apos;re one click away</h2>
        <p className="mt-2 text-sm text-white/50">Pick the way that suits you best.</p>
      </div>

      {contactMethods.map((method, i) => (
        <ContactMethodCard key={method.label} {...method} className={delays[i]} />
      ))}

      <OfficeHours />
    </div>
  );
}
