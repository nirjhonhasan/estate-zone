import { Suspense } from "react";
import Hero from "@/components/home/Hero";
import CategorySection from "@/components/home/CategorySection";
import FeaturedSection from "@/components/home/FeaturedSection";
import StatsSection from "@/components/home/StatsSection";
import WhySection from "@/components/home/WhySection";
import CitiesSection from "@/components/home/CitiesSection";
import HowItWorks from "@/components/home/HowItWorks";
import Testimonials from "@/components/home/Testimonials";
import HomeCTA from "@/components/home/HomeCTA";
import SectionSkeleton from "@/components/home/SectionSkeleton";

// Homepage. Sections that read the database stream in with <Suspense>,
// the rest is ready right away.
export default function Home() {
  return (
    <main className="bg-background">
      <Hero />

      <Suspense fallback={<SectionSkeleton tall />}>
        <CategorySection />
      </Suspense>

      <Suspense fallback={<SectionSkeleton tall />}>
        <FeaturedSection />
      </Suspense>

      <Suspense fallback={<div className="h-56 border-y border-white/10" />}>
        <StatsSection />
      </Suspense>

      <WhySection />

      <Suspense fallback={<SectionSkeleton />}>
        <CitiesSection />
      </Suspense>

      <HowItWorks />
      <Testimonials />
      <HomeCTA />
    </main>
  );
}
