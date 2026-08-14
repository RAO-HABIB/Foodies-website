import type { Metadata } from "next";
import GalleryHero from "@/components/sections/gallery/GalleryHero";
import GalleryView from "@/components/sections/gallery/GalleryView";

export const metadata: Metadata = {
  title: "Gallery | Foodies Fine Dining",
  description:
    "A visual journey of our Michelin-starred dishes, architectural interiors, and seasonal ingredients.",
};

export default function GalleryPage() {
  return (
    <>
      <GalleryHero />
      <GalleryView />
    </>
  );
}
