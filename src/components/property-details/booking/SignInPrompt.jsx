import Link from "next/link";
import { LockKeyhole } from "lucide-react";

// Shown instead of the form when nobody is signed in.
// After signing in, the visitor comes back to this property.
export default function SignInPrompt({ propertyId, action }) {
  const back = encodeURIComponent(`/properties/${propertyId}`);

  return (
    <div className="text-center animate-in fade-in duration-500">
      <span className="mx-auto flex size-14 items-center justify-center rounded-2xl border border-primary/30 bg-primary/10 text-primary">
        <LockKeyhole className="size-6" />
      </span>
      <p className="mt-4 font-medium text-white">Sign in to {action}</p>
      <p className="mt-1 text-xs text-white/50">
        It takes a few seconds and keeps all your requests in one place.
      </p>
      <div className="mt-5 grid grid-cols-2 gap-2">
        <Link
          href={`/login?redirect=${back}`}
          className="flex h-11 items-center justify-center rounded-full bg-primary text-sm font-semibold text-black transition-colors hover:bg-amber-300"
        >
          Sign in
        </Link>
        <Link
          href={`/register?redirect=${back}`}
          className="flex h-11 items-center justify-center rounded-full border border-white/15 text-sm text-white transition-colors hover:border-primary hover:text-primary"
        >
          Create account
        </Link>
      </div>
    </div>
  );
}
