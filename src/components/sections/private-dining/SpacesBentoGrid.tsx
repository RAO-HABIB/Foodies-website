import React from "react";
import Container from "@/components/ui/Container";
import { PRIVATE_DINING_SPACES } from "@/lib/data";

export default function SpacesBentoGrid() {
  return (
    <section className="py-20 md:py-28 bg-surface">
      <Container>
        <div className="text-center mb-16 max-w-2xl mx-auto">
          <span className="font-label-caps text-label-caps text-outline uppercase tracking-[2.5px] block mb-3">
            Available Venues
          </span>
          <h2 className="font-headline-lg-mobile md:font-headline-lg text-headline-lg-mobile md:text-headline-lg text-on-surface">
            Our Spaces
          </h2>
        </div>

        {/* Bento Grid of Spaces */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 auto-rows-[340px] md:auto-rows-[400px]">
          {PRIVATE_DINING_SPACES.map((space) => (
            <div
              key={space.id}
              className={`${space.aspectSpan} relative group overflow-hidden rounded border border-outline-variant/30`}
            >
              <img
                src={space.image}
                alt={space.title}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent" />
              <div className="absolute bottom-0 left-0 p-6 md:p-8 w-full text-surface-bright">
                <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
                  <div>
                    <h3 className="font-headline-lg text-2xl md:text-3xl text-surface mb-1">
                      {space.title}
                    </h3>
                    <p className="font-body-sm text-body-sm text-surface-bright/80">
                      {space.capacity}
                    </p>
                  </div>
                  <span className="bg-surface-container-lowest/20 backdrop-blur-md text-surface-bright font-label-caps text-[10px] tracking-widest px-3 py-1 rounded w-max border border-surface-bright/20">
                    {space.tag}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
