"use client";

import { useState } from "react";
import { Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { signIn } from "@/lib/auth-client";
import { getRedirectPath } from "@/lib/redirectPath";
import GoogleIcon from "./GoogleIcon";

// "Continue with Google" button (works for both sign in and sign up)
export default function GoogleButton() {
  const [loading, setLoading] = useState(false);

  async function handleGoogle() {
    setLoading(true);
    // Sends the user to Google, then back to the homepage
    await signIn.social({
      provider: "google",
      callbackURL: getRedirectPath(),
      errorCallbackURL: "/login",
    });
  }

  return (
    <Button
      type="button"
      variant="outline"
      onClick={handleGoogle}
      disabled={loading}
      className="h-12 w-full gap-3 rounded-xl border-white/10 bg-white/5 text-sm font-medium text-white transition-all hover:-translate-y-0.5 hover:border-white/25 hover:bg-white/10 hover:text-white dark:bg-white/5 animate-in fade-in slide-in-from-bottom-4 duration-700 fill-mode-both delay-75"
    >
      {loading ? <Loader2 className="size-5 animate-spin" /> : <GoogleIcon />}
      Continue with Google
    </Button>
  );
}
