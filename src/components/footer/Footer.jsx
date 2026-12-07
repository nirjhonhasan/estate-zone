import { cacheLife } from "next/cache";
import NewsletterBand from "./NewsletterBand";
import FooterBrand from "./FooterBrand";
import FooterLinks from "./FooterLinks";
import BackToTop from "./BackToTop";
import Wordmark from "./Wordmark";

// The year for "© 2026". Cached, so Next.js can pre-render the footer.
async function getCurrentYear() {
  "use cache";
  cacheLife("max");
  return new Date().getFullYear();
}

export default async function Footer() {
  const year = await getCurrentYear();

  return (
    <footer className="relative mt-auto overflow-hidden border-t border-white/10 bg-black">
      {/* Gold line and glow on top */}
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary to-transparent" />
      <div className="pointer-events-none absolute -top-40 left-1/2 h-80 w-[60rem] max-w-full -translate-x-1/2 rounded-full bg-primary/10 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-4 pt-16 sm:px-6 lg:px-12">
        <div className="mt-16 grid grid-cols-1 gap-12 lg:grid-cols-[1.2fr_2fr]">
          <FooterBrand />
          <FooterLinks />
        </div>

        {/* Bottom bar */}
        <div className="mt-16 flex flex-col-reverse items-center justify-between gap-6 border-t border-white/10 py-8 sm:flex-row">
          <p className="text-center text-xs text-white/40 sm:text-left">
            © {year} Estate Zone. Made with <span className="text-primary">♥</span> for every home
            seeker.
          </p>
          <BackToTop />
        </div>
      </div>

      <Wordmark />
    </footer>
  );
}
