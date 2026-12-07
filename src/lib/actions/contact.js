"use server";

import { db } from "@/lib/db";
import { subjects } from "@/components/contact/contactInfo";

// Saves a contact-form message to the "contactMessages" collection.
// Anyone can call this (no sign-in needed), so we check every field here.
export async function sendContactMessage(data) {
  const name = String(data.name || "").trim();
  const email = String(data.email || "").trim();
  const phone = String(data.phone || "").trim();
  const subject = String(data.subject || "");
  const message = String(data.message || "").trim();

  if (name.length < 2 || name.length > 80) {
    return { ok: false, error: "Please enter your name." };
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 120) {
    return { ok: false, error: "Please enter a valid email." };
  }
  if (phone.length > 20) {
    return { ok: false, error: "Phone number is too long." };
  }
  if (!subjects.includes(subject)) {
    return { ok: false, error: "Please choose a topic." };
  }
  if (message.length < 10 || message.length > 2000) {
    return { ok: false, error: "Message must be 10 to 2000 characters." };
  }

  await db.collection("contactMessages").insertOne({
    name,
    email,
    phone,
    subject,
    message,
    status: "new",
    createdAt: new Date(),
  });

  return { ok: true };
}
