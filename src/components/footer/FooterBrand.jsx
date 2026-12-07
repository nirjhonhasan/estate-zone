import { Mail, Phone } from "lucide-react";
import Logo from "@/components/navbar/Logo";
import SocialIcon from "./SocialIcon";
import { contact, socials } from "./footerData";

// Logo, short text, contact and social buttons
export default function FooterBrand() {
  return (
    <div className="min-w-0">
      <Logo />
      <p className="mt-5 max-w-sm text-sm leading-relaxed text-white/50">
        Honest listings, real photos and people who care. We help you find the place you&apos;ll
        call home.
      </p>

      <ul className="mt-6 space-y-3 text-sm">
        <li>
          <a
            href={contact.phoneHref}
            className="group inline-flex items-center gap-3 text-white/70 transition-colors hover:text-primary"
          >
            <span className="flex size-8 items-center justify-center rounded-lg bg-white/5 transition-colors group-hover:bg-primary group-hover:text-black">
              <Phone className="size-4" />
            </span>
            {contact.phone}
          </a>
        </li>
        <li>
          <a
            href={contact.emailHref}
            className="group inline-flex max-w-full items-center gap-3 text-white/70 transition-colors hover:text-primary"
          >
            <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-white/5 transition-colors group-hover:bg-primary group-hover:text-black">
              <Mail className="size-4" />
            </span>
            <span className="truncate">{contact.email}</span>
          </a>
        </li>
      </ul>

      <div className="mt-6 flex gap-3">
        {socials.map((social) => (
          <a
            key={social.name}
            href={social.href}
            aria-label={social.name}
            className="flex size-10 items-center justify-center rounded-full border border-white/10 text-white/60 transition-all duration-300 hover:-translate-y-1 hover:border-primary hover:bg-primary hover:text-black"
          >
            <SocialIcon name={social.name} />
          </a>
        ))}
      </div>
    </div>
  );
}
