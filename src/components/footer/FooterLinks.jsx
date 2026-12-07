import Link from "next/link";
import { linkGroups } from "./footerData";

// The link columns
export default function FooterLinks() {
  return (
    <div className="grid min-w-0 grid-cols-2 gap-8 sm:grid-cols-3">
      {linkGroups.map((group) => (
        <div key={group.title} className="min-w-0">
          <h3 className="text-xs uppercase tracking-[0.25em] text-white">{group.title}</h3>
          <ul className="mt-5 space-y-3">
            {group.links.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="group inline-flex items-center text-sm text-white/50 transition-colors hover:text-white"
                >
                  {/* Small gold line that grows on hover */}
                  <span className="h-px w-0 bg-primary transition-all duration-300 group-hover:mr-2 group-hover:w-3" />
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
