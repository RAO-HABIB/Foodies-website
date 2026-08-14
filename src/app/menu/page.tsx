import type { Metadata } from "next";
import MenuHero from "@/components/sections/menu/MenuHero";
import MenuCategories from "@/components/sections/menu/MenuCategories";
import TastingMenuSection from "@/components/sections/menu/TastingMenuSection";
import MenuPdfDownload from "@/components/sections/menu/MenuPdfDownload";

export const metadata: Metadata = {
  title: "Menu | Foodies Fine Dining",
  description:
    "Explore our hyper-seasonal culinary offerings, from delicate crudos to our signature seven-course Chef's Tasting Menu.",
};

export default function MenuPage() {
  return (
    <>
      <MenuHero />
      <MenuCategories />
      <TastingMenuSection />
      <MenuPdfDownload />
    </>
  );
}
