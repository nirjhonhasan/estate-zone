import {
  CalendarCheck,
  Clock,
  Globe,
  HandHeart,
  Headset,
  Mail,
  MessageSquareText,
  Phone,
  ShieldCheck,
} from "lucide-react";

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

// Sample hours: change these to your real hours.
// `days` uses JS day numbers (0 = Sunday ... 6 = Saturday) for the "Open now" badge.
export const officeHours = [
  {
    label: "Saturday – Thursday",
    time: "9:00 AM – 8:00 PM",
    days: [6, 0, 1, 2, 3, 4],
    open: 9,
    close: 20,
  },
  { label: "Friday", time: "Closed", days: [5] },
];

// Office address (sample: change it to your real one, the map follows it)
export const office = {
  name: "Estate Zone HQ",
  address: "Gulshan Avenue, Gulshan 1, Dhaka 1212",
  mapQuery: "Gulshan Avenue, Dhaka",
};

// Small promises floating on the hero photo
export const promises = [
  { icon: Clock, text: "Reply within 24 hours" },
  { icon: Headset, text: "Real people, no bots" },
  { icon: ShieldCheck, text: "Free, honest advice" },
];

// What happens after someone sends the form
export const steps = [
  {
    icon: MessageSquareText,
    title: "You send a message",
    text: "Tell us what you need. It takes less than a minute.",
  },
  {
    icon: Headset,
    title: "An agent calls you back",
    text: "A real person reads it and replies within one working day.",
  },
  {
    icon: CalendarCheck,
    title: "We plan the next step",
    text: "A visit, a valuation or a listing, at a time that suits you.",
  },
  {
    icon: HandHeart,
    title: "You find your place",
    text: "We stay with you until the keys are in your hand.",
  },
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
  {
    q: "Do you charge for advice?",
    a: "No. Talking to us, asking questions and visiting homes with an agent is free.",
  },
  {
    q: "Can I pay online?",
    a: "Yes. Once we approve your request, you can pay the booking money by card from your dashboard. Payments are handled by Stripe.",
  },
];
