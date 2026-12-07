import {
  BadgeCheck,
  CalendarCheck,
  CreditCard,
  Headset,
  KeyRound,
  Search,
  ShieldCheck,
  Wallet,
} from "lucide-react";

// All the fixed text on the homepage. Edit it here.

// The big headline, one word at a time (gold = highlighted)
export const heroWords = [
  { text: "Find" },
  { text: "a" },
  { text: "home" },
  { text: "that" },
  { text: "feels", gold: true },
  { text: "like", gold: true },
  { text: "yours.", gold: true },
];

// Nice photo for each category (used when the database has no photo)
export const categoryFallbacks = {
  apartment: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=1200&q=80",
  house: "https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=1200&q=80",
  villa: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=1200&q=80",
  land: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=1200&q=80",
  commercial: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1200&q=80",
};

// "Why choose us" cards
export const features = [
  {
    icon: BadgeCheck,
    title: "Verified listings",
    text: "Our team checks every home before it goes live. No fake ads.",
  },
  {
    icon: Wallet,
    title: "Clear prices",
    text: "The price you see is the price you pay. No hidden fees.",
  },
  {
    icon: CalendarCheck,
    title: "Easy visits",
    text: "Pick a day and time online. We confirm it for you.",
  },
  { icon: Headset, title: "Real people", text: "Talk to a friendly expert any day of the week." },
];

// "How it works" steps (same flow as the real booking system)
export const steps = [
  { icon: Search, title: "Find your place", text: "Search by city, type and budget." },
  { icon: CalendarCheck, title: "Send a request", text: "Book a visit, or ask to buy or rent." },
  { icon: ShieldCheck, title: "Get approved", text: "Our team checks it and approves it." },
  { icon: CreditCard, title: "Pay & move in", text: "Pay safely from your dashboard." },
  { icon: KeyRound, title: "Get your keys", text: "Welcome home. We're still here to help." },
];

// ⚠️ Sample reviews: replace them with real ones from your customers
export const testimonials = [
  {
    name: "Nusrat J.",
    place: "Gulshan, Dhaka",
    text: "We found our flat in one week. The visit was booked in two clicks.",
    rating: 5,
  },
  {
    name: "Tanvir A.",
    place: "Agrabad, Chattogram",
    text: "Clear prices and quick answers. No running after brokers.",
    rating: 5,
  },
  {
    name: "Farhana R.",
    place: "Zindabazar, Sylhet",
    text: "The team approved our rent request the same day. Very smooth.",
    rating: 5,
  },
  {
    name: "Imran H.",
    place: "Uttara, Dhaka",
    text: "I loved seeing every step of my booking in the dashboard.",
    rating: 4,
  },
  {
    name: "Sadia K.",
    place: "Bashundhara, Dhaka",
    text: "Photos matched the real home exactly. That is rare!",
    rating: 5,
  },
  {
    name: "Rakib M.",
    place: "Narayanganj",
    text: "Bought land for our family home. Honest people, fair deal.",
    rating: 5,
  },
  {
    name: "Mitu S.",
    place: "Dhanmondi, Dhaka",
    text: "Paying the booking money was easy and I got a receipt at once.",
    rating: 5,
  },
  {
    name: "Arif C.",
    place: "Gazipur",
    text: "Great support on the phone. They answered every small question.",
    rating: 4,
  },
];
