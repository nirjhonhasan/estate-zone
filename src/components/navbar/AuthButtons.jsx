"use client";

import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { useSession, signOut } from "@/lib/auth-client";

export default function AuthButtons() {
  const { data: session, isPending } = useSession();

  // While checking the session, keep the space empty
  if (isPending) return <div className="h-9 w-40" />;

  // Signed in: show the user's name and a sign-out button
  if (session) {
    return (
      <div className="flex items-center gap-4">
        <span className="text-sm text-white/80">Hi, {session.user.name}</span>
        <button
          onClick={() => signOut()}
          className={cn(buttonVariants({ variant: "outline" }), "border-white/20 bg-transparent text-white hover:bg-white/10 hover:text-white")}
        >
          Sign out
        </button>
      </div>
    );
  }

  // Signed out: show sign-in and sign-up buttons
  return (
    <div className="flex items-center gap-3">
      <Link
        href="/login"
        className={cn(buttonVariants({ variant: "ghost" }), "text-white hover:bg-white/10 hover:text-white")}
      >
        Sign in
      </Link>
      <Link
        href="/register"
        className={cn(buttonVariants(), "bg-amber-400 px-4 text-black hover:bg-amber-300")}
      >
        Get Started
      </Link>
    </div>
  );
}
