"use client";

import { useEffect, useState } from "react";
import Logo from "./Logo";
import NavLinks from "./NavLinks";
import AuthButtons from "./AuthButtons";
import MobileMenu from "./MobileMenu";
import Container from "@/components/layout/Container";

export default function Navbar() {
  // true when the page is scrolled down a little
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // At the top: see-through with a soft dark fade.
  // After scrolling: dark glass (blur) with a thin border.
  const background = scrolled
    ? "h-16 border-b border-white/10 bg-black/70 shadow-2xl shadow-black/40 backdrop-blur-xl"
    : "h-20 bg-gradient-to-b from-black/70 to-transparent";

  return (
    <header
      // Keeps the navbar still during page change animations (see globals.css)
      style={{ viewTransitionName: "site-header" }}
      className={`fixed inset-x-0 top-0 z-50 w-full transition-all duration-700 animate-in fade-in slide-in-from-top-4 ${background}`}
    >
      <Container as="nav" className="flex h-full items-center justify-between">
        <Logo />
        <NavLinks />
        <div className="hidden md:block">
          <AuthButtons />
        </div>
        <MobileMenu />
      </Container>
    </header>
  );
}
