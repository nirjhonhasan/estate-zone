import { Quote, Star } from "lucide-react";
import SectionHeading from "./SectionHeading";
import { testimonials } from "./homeData";
import Container from "@/components/layout/Container";

// Two rows of review cards sliding in opposite directions.
// Hover a row to pause it. The edges fade out with a mask.
export default function Testimonials() {
  const half = Math.ceil(testimonials.length / 2);
  const rows = [testimonials.slice(0, half), testimonials.slice(half)];

  return (
    <section className="w-full overflow-hidden py-24 md:py-32">
      <Container>
        <SectionHeading
          center
          eyebrow="Kind words"
          title={
            <>
              People who found <span className="text-primary">their place</span>
            </>
          }
        />
      </Container>

      <div className="mx-auto max-w-7xl space-y-6 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
        {rows.map((row, r) => (
          // The list is doubled so the loop has no gap
          <div
            key={r}
            className={`flex w-max gap-6 hover:[animation-play-state:paused] motion-reduce:animate-none ${
              r === 0 ? "animate-marquee" : "animate-marquee-reverse"
            }`}
          >
            {[...row, ...row].map((review, i) => (
              <ReviewCard key={i} review={review} hidden={i >= row.length} />
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}

// One review. Copies made for the loop are hidden from screen readers.
function ReviewCard({ review, hidden }) {
  return (
    <figure
      aria-hidden={hidden || undefined}
      className="relative w-[18rem] shrink-0 rounded-3xl border border-white/10 bg-white/[0.03] p-6 transition-colors duration-300 hover:border-primary/40 sm:w-[22rem]"
    >
      <Quote className="absolute top-5 right-5 size-8 text-primary/15" />
      <div className="flex gap-1">
        {[1, 2, 3, 4, 5].map((n) => (
          <Star
            key={n}
            className={`size-4 ${n <= review.rating ? "fill-primary text-primary" : "text-white/20"}`}
          />
        ))}
      </div>
      <blockquote className="mt-4 text-sm leading-relaxed text-white/75">
        &ldquo;{review.text}&rdquo;
      </blockquote>
      <figcaption className="mt-5 flex items-center gap-3">
        <span className="flex size-10 items-center justify-center rounded-full bg-gradient-to-br from-amber-300 to-amber-600 text-sm font-semibold text-black">
          {review.name[0]}
        </span>
        <span>
          <span className="block text-sm text-white">{review.name}</span>
          <span className="block text-xs text-white/45">{review.place}</span>
        </span>
      </figcaption>
    </figure>
  );
}
