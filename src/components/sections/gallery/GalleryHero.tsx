import React from "react";
import Container from "@/components/ui/Container";

export default function GalleryHero() {
  return (
    <section className="pt-32 pb-8 md:pt-40 md:pb-12 bg-surface">
      <Container className="text-center md:text-left">
        <span className="font-label-caps text-label-caps text-on-surface-variant uppercase tracking-[2.5px] block mb-2">
          Visual Narrative
        </span>
        <h1 className="font-headline-xl-mobile md:font-headline-xl text-headline-xl-mobile md:text-headline-xl text-on-surface mb-4">
          Gallery
        </h1>
        <p className="font-body-md text-body-md text-on-surface-variant max-w-2xl leading-relaxed">
          A curated visual journey through our culinary philosophy, the ambiance of our dining room,
          and the meticulously sourced ingredients that form the foundation of our seasonal menu.
        </p>
      </Container>
    </section>
  );
}
