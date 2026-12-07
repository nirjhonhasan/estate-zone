import Image from "next/image";
import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";

// Big photo card at the top of the customer dashboard
export default function WelcomeBanner({ user }) {
  return (
    <div className="relative overflow-hidden rounded-2xl border border-border animate-in fade-in slide-in-from-bottom-4 duration-500">
      <Image
        src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1600&q=80"
        alt=""
        fill
        sizes="(min-width: 768px) 80vw, 100vw"
        className="object-cover opacity-50 animate-ken-burns"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-background via-background/80 to-transparent" />
      <div className="relative p-8 md:p-10">
        <p className="mb-2 text-[10px] uppercase tracking-[0.3em] text-primary">My space</p>
        <h1 className="text-3xl font-light md:text-4xl">Hello, {user.name.split(" ")[0]} 👋</h1>
        <p className="mt-2 max-w-md text-sm text-muted-foreground">
          Find your next home. Save the places you love and book a visit in a few clicks.
        </p>
        <Link href="/properties" className={buttonVariants({ size: "lg", className: "mt-6 px-5" })}>
          Explore properties
        </Link>
      </div>
    </div>
  );
}
