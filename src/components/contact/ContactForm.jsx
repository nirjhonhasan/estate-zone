"use client";

import { useRef, useState } from "react";
import { Mail, Phone, User } from "lucide-react";
import { Field, FieldError, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Textarea } from "@/components/ui/textarea";
import IconInput from "@/components/auth/IconInput";
import SubmitButton from "@/components/auth/SubmitButton";
import { sendContactMessage } from "@/lib/actions/contact";
import SubjectPicker from "./SubjectPicker";
import SuccessMessage from "./SuccessMessage";

const label = "text-xs uppercase tracking-[0.2em] text-white/60";

export default function ContactForm() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [sentName, setSentName] = useState(""); // name of the person after sending
  const boxRef = useRef(null); // used to scroll to the success message

  async function handleSubmit(e) {
    e.preventDefault(); // stop the page from reloading
    setError("");

    // 1. Collect all the form values
    const formData = new FormData(e.currentTarget);
    const data = Object.fromEntries(formData.entries());
    // data = { name, email, phone, subject, message }

    // 2. Send them to the server (saved in MongoDB)
    setLoading(true);
    const result = await sendContactMessage(data);
    setLoading(false);

    // 3. Show an error, or the success message
    if (!result.ok) {
      setError(result.error);
      return;
    }
    setSentName(data.name.split(" ")[0]);
    boxRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
  }

  if (sentName) {
    return (
      <div ref={boxRef}>
        <SuccessMessage name={sentName} onReset={() => setSentName("")} />
      </div>
    );
  }

  return (
    <form ref={boxRef} onSubmit={handleSubmit}>
      <div className="mb-8">
        <h2 className="text-3xl font-light text-white">Send us a message</h2>
        <p className="mt-2 text-sm text-white/50">Fill in the form and we&apos;ll be in touch.</p>
      </div>

      <FieldGroup className="gap-5">
        <div className="grid gap-5 sm:grid-cols-2">
          <Field>
            <FieldLabel htmlFor="name" className={label}>
              Your name
            </FieldLabel>
            <IconInput icon={User} id="name" name="name" placeholder="John Doe" required />
          </Field>
          <Field>
            <FieldLabel htmlFor="email" className={label}>
              Email
            </FieldLabel>
            <IconInput
              icon={Mail}
              id="email"
              name="email"
              type="email"
              placeholder="you@example.com"
              required
            />
          </Field>
        </div>

        <Field>
          <FieldLabel htmlFor="phone" className={label}>
            Phone <span className="normal-case tracking-normal text-white/30">(optional)</span>
          </FieldLabel>
          <IconInput
            icon={Phone}
            id="phone"
            name="phone"
            type="tel"
            placeholder="+880 1XXX-XXXXXX"
          />
        </Field>

        <Field>
          <FieldLabel className={label}>I&apos;m interested in</FieldLabel>
          <SubjectPicker />
        </Field>

        <Field>
          <FieldLabel htmlFor="message" className={label}>
            Message
          </FieldLabel>
          <Textarea
            id="message"
            name="message"
            rows={5}
            required
            placeholder="Tell us what you're looking for..."
            className="min-h-32 resize-none rounded-xl border-white/10 bg-white/5 p-4 text-white placeholder:text-white/30 focus-visible:border-amber-400/60 focus-visible:ring-amber-400/20 dark:bg-white/5"
          />
        </Field>

        {error && (
          <FieldError className="rounded-lg border border-red-500/30 bg-red-500/10 px-3 py-2 text-red-300 animate-in fade-in zoom-in-95">
            {error}
          </FieldError>
        )}

        <SubmitButton loading={loading}>Send message</SubmitButton>
      </FieldGroup>
    </form>
  );
}
