import React from "react";
import Container from "@/components/ui/Container";

export default function StoryTeaser() {
  return (
    <section className="py-24 md:py-32 bg-surface text-center">
      <Container className="flex flex-col items-center">
        <span className="font-label-caps text-label-caps text-on-surface-variant mb-4 uppercase tracking-[2px] block">
          Our Story
        </span>
        <h2 className="font-headline-lg-mobile md:font-headline-lg text-headline-lg-mobile md:text-headline-lg text-on-surface max-w-[800px] mb-8 leading-tight">
          We believe that dining is an emotional journey. Every plate we construct is a quiet
          dialogue between seasonal ingredients, artisanal technique, and the raw beauty of
          nature.
        </h2>
        <p className="font-body-md text-body-md text-on-surface-variant max-w-[600px] leading-relaxed">
          Founded in 2018, Foodies is a sanctuary for those who appreciate the understated elegance
          of modern gastronomy. We strip away the unnecessary, focusing entirely on flavor,
          texture, and a sense of place.
        </p>
      </Container>
    </section>
  );
}
