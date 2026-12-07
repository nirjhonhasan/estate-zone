import Link from "next/link";

// "Don't have an account? Create one" line under the form
export default function AuthSwitch({ text, linkText, href }) {
  return (
    <p className="mt-8 text-center text-sm text-white/50 animate-in fade-in duration-700 fill-mode-both delay-700">
      {text}{" "}
      <Link href={href} className="font-medium text-amber-400 hover:text-amber-300 hover:underline">
        {linkText}
      </Link>
    </p>
  );
}
