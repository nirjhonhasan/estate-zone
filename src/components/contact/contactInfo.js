import { Globe, Mail, Phone } from "lucide-react";

// Your contact details. Change them here and the whole page updates.
export const contactMethods = [
  {
    icon: Phone,
    label: "Call us",
    value: "+880 1817-074492",
    href: "tel:+8801817074492",
    action: "Call now",
  },
  {
    icon: Mail,
    label: "Email us",
    value: "hasan.bpb98@gmail.com",
    href: "mailto:hasan.bpb98@gmail.com",
    action: "Send an email",
  },
  {
    icon: Globe,
    label: "Website",
    value: "www.estatezone.com", // dummy domain for now
    href: "https://www.estatezone.com",
    action: "Visit website",
  },
];

// Sample hours: change these to your real hours
export const officeHours = [
  { days: "Saturday – Thursday", time: "9:00 AM – 8:00 PM" },
  { days: "Friday", time: "Closed" },
];

// Topics shown as buttons on the form
export const subjects = ["Buying", "Renting", "Selling", "Other"];

export const faqs = [
  {
    q: "How soon will you reply?",
    a: "We read every message and usually reply within one working day. For anything urgent, please call us.",
  },
  {
    q: "Can I book a property visit?",
    a: "Yes. Tell us which property you like in the message, and we will arrange a time that suits you.",
  },
  {
    q: "I want to sell or rent out my property. What do I do?",
    a: "Choose “Selling” on the form and share a few details. Our team will contact you to list it.",
  },
];
