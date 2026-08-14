import React from "react";
import Container from "@/components/ui/Container";

export default function MenuHero() {
  return (
    <section className="pt-32 pb-12 md:pt-40 md:pb-16 bg-surface text-center">
      <Container className="max-w-3xl flex flex-col items-center">
        <span className="font-label-caps text-label-caps text-on-surface-variant mb-3 uppercase tracking-[2.5px] block">
          Artisanal Gastronomy
        </span>
        <h1 className="font-headline-xl-mobile md:font-headline-xl text-headline-xl-mobile md:text-headline-xl text-on-surface mb-6">
          Our Menu
        </h1>
        <p className="font-body-md text-body-md text-on-surface-variant max-w-xl leading-relaxed">
          A curated selection of seasonal ingredients, prepared with meticulous attention to detail
          and modern European culinary techniques.
        </p>
      </Container>
    </section>
  );
}
