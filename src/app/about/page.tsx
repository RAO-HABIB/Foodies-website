import type { Metadata } from "next";
import AboutHero from "@/components/sections/about/AboutHero";
import GenesisSection from "@/components/sections/about/GenesisSection";
import PhilosophyGrid from "@/components/sections/about/PhilosophyGrid";

export const metadata: Metadata = {
  title: "About Us | Foodies Fine Dining",
  description:
    "Learn about our heritage, culinary philosophy, and dedicated partnership with local artisans.",
};

export default function AboutPage() {
  return (
    <>
      <AboutHero />
      <GenesisSection />
      <PhilosophyGrid />
    </>
  );
}
