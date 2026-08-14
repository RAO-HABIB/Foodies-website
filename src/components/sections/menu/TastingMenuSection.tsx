import React from "react";
import Link from "next/link";
import Container from "@/components/ui/Container";
import { TASTING_MENU } from "@/lib/data";

export default function TastingMenuSection() {
  return (
    <section className="bg-surface-container-high py-24 md:py-32">
      <Container>
        <div className="max-w-4xl mx-auto flex flex-col md:flex-row gap-12 md:gap-16 items-center">
          {/* Image */}
          <div className="w-full md:w-1/2">
            <div
              className="bg-cover bg-center w-full aspect-square rounded shadow-sm border border-outline-variant/30 relative overflow-hidden group"
              style={{ backgroundImage: `url('${TASTING_MENU.image}')` }}
            >
              <div className="absolute inset-0 bg-primary/10 opacity-0 group-hover:opacity-100 transition-opacity duration-700 ease-out" />
            </div>
          </div>

          {/* Description */}
          <div className="w-full md:w-1/2 flex flex-col items-center md:items-start text-center md:text-left">
            <span className="font-label-caps text-label-caps uppercase tracking-[2.5px] text-secondary mb-2 block">
              Signature Experience
            </span>
            <h2 className="font-headline-lg-mobile md:font-headline-lg text-headline-lg-mobile md:text-headline-lg text-on-surface mb-4">
              {TASTING_MENU.name}
            </h2>
            <p className="font-body-md text-body-md text-on-surface-variant mb-6 leading-relaxed">
              {TASTING_MENU.description}
            </p>

            <div className="flex items-baseline gap-3 mb-6">
              <span className="font-price-display text-3xl font-semibold text-on-surface">
                ${TASTING_MENU.price}
              </span>
              <span className="font-body-sm text-body-sm text-on-surface-variant">
                {TASTING_MENU.unit}
              </span>
            </div>

            <p className="font-body-sm text-body-sm text-on-surface-variant mb-8 italic border-l-2 border-secondary/50 pl-4 py-1">
              {TASTING_MENU.winePairingNote}
            </p>

            <Link
              href="/reservation"
              className="border border-outline font-label-caps text-label-caps uppercase tracking-widest px-7 py-3.5 rounded hover:bg-surface-container-highest hover:border-primary transition-all duration-300"
            >
              Reserve Experience
            </Link>
          </div>
        </div>
      </Container>
    </section>
  );
}
