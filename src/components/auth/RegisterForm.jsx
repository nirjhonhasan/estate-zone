"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { getRedirectPath } from "@/lib/redirectPath";
import { authChanged } from "@/lib/actions/authChanged";
import { Mail, User } from "lucide-react";
import { Field, FieldDescription, FieldError, FieldGroup, FieldLabel } from "@/components/ui/field";
import { signUp } from "@/lib/auth-client";
import IconInput from "./IconInput";
import PasswordInput from "./PasswordInput";
import SubmitButton from "./SubmitButton";

// Each field fades up one after another (different delay)
const appear = "animate-in fade-in slide-in-from-bottom-4 duration-700 fill-mode-both";
const label = "text-xs uppercase tracking-[0.2em] text-white/60";

export default function RegisterForm() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(e) {
    e.preventDefault(); // stop the page from reloading
    setError("");

    // 1. Collect all the form values
    const formData = new FormData(e.currentTarget);
    const data = Object.fromEntries(formData.entries());
    // data = { name: "...", email: "...", password: "...", confirmPassword: "..." }

    // 2. Check the passwords
    if (data.password.length < 8) {
      setError("Password must be at least 8 characters");
      return;
    }
    if (data.password !== data.confirmPassword) {
      setError("Passwords do not match");
      return;
    }

    // 3. Create the account (role is set to "customer" automatically)
    setLoading(true);
    const { error } = await signUp.email({
      name: data.name,
      email: data.email,
      password: data.password,
    });
    setLoading(false);

    // 4. Show an error, or go to the homepage (the user is now signed in)
    if (error) {
      setError(error.message || "Sign up failed");
      return;
    }
    // Forget pages remembered while signed out, then go where the user wanted
    await authChanged();
    router.push(getRedirectPath());
  }

  return (
    <form onSubmit={handleSubmit}>
      <FieldGroup className="gap-5">
        <Field className={`${appear} delay-100`}>
          <FieldLabel htmlFor="name" className={label}>
            Full name
          </FieldLabel>
          <IconInput icon={User} id="name" name="name" placeholder="Your name" required />
        </Field>

        <Field className={`${appear} delay-150`}>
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

        <Field className={`${appear} delay-200`}>
          <FieldLabel htmlFor="password" className={label}>
            Password
          </FieldLabel>
          <PasswordInput
            id="password"
            name="password"
            placeholder="At least 8 characters"
            required
          />
        </Field>

        <Field className={`${appear} delay-300`}>
          <FieldLabel htmlFor="confirmPassword" className={label}>
            Confirm password
          </FieldLabel>
          <PasswordInput
            id="confirmPassword"
            name="confirmPassword"
            placeholder="Type it again"
            required
          />
          <FieldDescription className="text-white/40">Use 8 or more characters.</FieldDescription>
        </Field>

        {error && (
          <FieldError className="rounded-lg border border-red-500/30 bg-red-500/10 px-3 py-2 text-red-300 animate-in fade-in zoom-in-95">
            {error}
          </FieldError>
        )}

        <div className={`${appear} delay-500`}>
          <SubmitButton loading={loading}>Create account</SubmitButton>
        </div>
      </FieldGroup>
    </form>
  );
}
