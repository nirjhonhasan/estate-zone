import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Building, Search } from "lucide-react";
import Reveal from "@/components/motion/Reveal";
import Container from "@/components/layout/Container";

const cards = [
  {
    icon: Search,
    eyebrow: "Looking for a home?",
    title: "Find the one that fits your life",
    button: "Start searching",
    href: "/properties",
    image: "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=1400&q=80",
  },
  {
    icon: Building,
    eyebrow: "Own a property?",
    title: "Sell or rent it out with our team",
    button: "Talk to us",
    href: "/contact",
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1400&q=80",
  },
];

// Two big photo cards at the end of the page
export default function HomeCTA() {
  return (
    <Container as="section" className="grid grid-cols-1 gap-6 pb-24 lg:grid-cols-2">
      {cards.map(({ icon: Icon, eyebrow, title, button, href, image }, i) => (
        <Reveal key={href} from="scale" delay={i * 150}>
          <Link
            href={href}
            className="group relative flex min-h-[22rem] flex-col justify-end overflow-hidden rounded-[2rem] border border-white/10 p-8 sm:p-10"
          >
            <Image
              src={image}
              alt=""
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover opacity-60 transition-all duration-1000 group-hover:scale-105 group-hover:opacity-75"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-transparent" />

            <div className="relative">
              <span className="flex size-12 items-center justify-center rounded-2xl bg-primary text-black transition-transform duration-500 group-hover:rotate-12">
                <Icon className="size-5" />
              </span>
              <p className="mt-6 text-xs uppercase tracking-[0.3em] text-primary">{eyebrow}</p>
              <h2 className="mt-3 max-w-md text-3xl leading-tight font-light text-white md:text-4xl">
                {title}
              </h2>
              <span className="mt-6 inline-flex items-center gap-2 border-b border-primary/50 pb-1 text-sm text-white transition-colors group-hover:text-primary">
                {button}
                <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1.5" />
              </span>
            </div>
          </Link>
        </Reveal>
      ))}
    </Container>
  );
}
