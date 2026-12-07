import AboutHero from "@/components/about/AboutHero";
import StorySection from "@/components/about/StorySection";
import StatsBand from "@/components/about/StatsBand";
import ValuesSection from "@/components/about/ValuesSection";
import MarqueeBand from "@/components/about/MarqueeBand";
import ProcessSection from "@/components/about/ProcessSection";
import AboutCTA from "@/components/about/AboutCTA";

export const metadata = {
  title: "About Us | Estate Zone",
  description: "Who we are, what we believe in and how we help you find a home.",
};

export default function AboutPage() {
  return (
    <main className="bg-background">
      <AboutHero />
      <StorySection />
      <StatsBand />
      <ValuesSection />
      <MarqueeBand />
      <ProcessSection />
      <AboutCTA />
    </main>
  );
}
