"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { navLinks } from "./links";
import AuthButtons from "./AuthButtons";

// Menu for small screens (hidden on desktop)
export default function MobileMenu() {
  const [open, setOpen] = useState(false);

  return (
    <div className="md:hidden">
      {/* Open / close button */}
      <button
        onClick={() => setOpen(!open)}
        aria-label="Toggle menu"
        className="text-white"
      >
        {open ? <X className="size-6" /> : <Menu className="size-6" />}
      </button>

      {/* Dropdown panel */}
      {open && (
        <div className="absolute inset-x-0 top-full border-b border-white/10 bg-black/90 px-6 py-6 backdrop-blur-xl animate-in fade-in slide-in-from-top-2">
          <ul className="flex flex-col gap-5">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="text-sm uppercase tracking-[0.2em] text-white/80 hover:text-amber-400"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-6 border-t border-white/10 pt-6">
            <AuthButtons />
          </div>
        </div>
      )}
    </div>
  );
}
