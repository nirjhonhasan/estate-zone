import Link from "next/link";
import { navLinks } from "./links";

// Desktop menu (hidden on small screens)
export default function NavLinks() {
  return (
    <ul className="hidden items-center gap-6 md:flex lg:gap-10">
      {navLinks.map((link) => (
        <li key={link.href}>
          <Link
            href={link.href}
            className="relative text-xs font-medium uppercase tracking-[0.2em] text-white/70 transition-colors hover:text-white after:absolute after:-bottom-2 after:left-0 after:h-px after:w-0 after:bg-amber-400 after:transition-all after:duration-300 hover:after:w-full"
          >
            {link.label}
          </Link>
        </li>
      ))}
    </ul>
  );
}
