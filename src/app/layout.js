import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { TooltipProvider } from "@/components/ui/tooltip";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

// Site name and tab titles. Pages set only their own part, e.g. title: "Contact Us"
// -> "Contact Us | Estate Zone" (the template below adds the brand).
export const metadata = {
  title: {
    default: "Estate Zone | Buy, Rent & Visit Homes in Bangladesh",
    template: "%s | Estate Zone",
  },
  description:
    "Find apartments, houses, villas and land across Bangladesh. Book a visit, get approved and pay online with Estate Zone.",
  applicationName: "Estate Zone",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      // overflow-x-clip: things sliding in from the side (scroll animations) can't make
      // the page scroll sideways on phones. It must be on <html>: a body setting is moved to the page anyway.
      className={`dark ${geistSans.variable} ${geistMono.variable} h-full overflow-x-clip antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <TooltipProvider>{children}</TooltipProvider>
      </body>
    </html>
  );
}
