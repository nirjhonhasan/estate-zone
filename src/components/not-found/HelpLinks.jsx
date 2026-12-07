import Link from "next/link";
import { helpLinks } from "./notFoundLinks";

// Small glass chips with useful pages
export default function HelpLinks() {
  return (
    <div className="flex flex-wrap justify-center gap-2">
      {helpLinks.map(({ label, href, icon: Icon }) => (
        <Link
          key={href}
          href={href}
          className="flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs text-white/70 backdrop-blur-md transition-all hover:-translate-y-0.5 hover:border-primary/50 hover:text-primary"
        >
          <Icon className="size-3.5" />
          {label}
        </Link>
      ))}
    </div>
  );
}
