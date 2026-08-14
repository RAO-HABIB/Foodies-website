import React from "react";
import HeroSection from "@/components/sections/home/HeroSection";
import StoryTeaser from "@/components/sections/home/StoryTeaser";
import FeaturedDishes from "@/components/sections/home/FeaturedDishes";
import QuickReservation from "@/components/sections/home/QuickReservation";
import LocationSection from "@/components/sections/home/LocationSection";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <StoryTeaser />
      <FeaturedDishes />
      <QuickReservation />
      <LocationSection />
    </>
  );
}
