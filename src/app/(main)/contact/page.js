import ContactHero from "@/components/contact/ContactHero";
import ContactDetails from "@/components/contact/ContactDetails";
import ContactFormCard from "@/components/contact/ContactFormCard";
import ContactFAQ from "@/components/contact/ContactFAQ";
import CallBanner from "@/components/contact/CallBanner";

export const metadata = {
  title: "Contact Us | Estate Zone",
  description: "Call, email or send a message to the Estate Zone team.",
};

export default function ContactPage() {
  return (
    <main className="bg-background">
      <ContactHero />

      {/* Details on the left, form on the right (moves up over the photo) */}
      <section className="relative z-10 mx-auto -mt-20 grid max-w-7xl grid-cols-1 gap-10 px-4 sm:px-6 lg:grid-cols-[1fr_1.35fr] lg:px-12">
        <ContactDetails />
        <ContactFormCard />
      </section>

      <ContactFAQ />
      <CallBanner />
    </main>
  );
}
