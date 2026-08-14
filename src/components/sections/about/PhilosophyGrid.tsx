import React from "react";
import { Leaf, MapPin, Compass } from "lucide-react";
import Container from "@/components/ui/Container";
import { PHILOSOPHY_TENETS } from "@/lib/data";

const ICONS: Record<string, React.ReactNode> = {
  eco: <Leaf className="w-8 h-8 text-secondary mb-4" />,
  location_on: <MapPin className="w-8 h-8 text-secondary mb-4" />,
  architecture: <Compass className="w-8 h-8 text-secondary mb-4" />,
};

export default function PhilosophyGrid() {
  return (
    <section className="py-24 md:py-32 bg-surface-container-low">
      <Container>
        <div className="text-center mb-16 max-w-2xl mx-auto">
          <span className="font-label-caps text-label-caps text-outline uppercase tracking-[2.5px] block mb-3">
            Core Tenets
          </span>
          <h2 className="font-headline-lg-mobile md:font-headline-lg text-headline-lg-mobile md:text-headline-lg text-on-surface">
            Our Philosophy
          </h2>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 max-w-5xl mx-auto">
          {PHILOSOPHY_TENETS.map((tenet) => (
            <div
              key={tenet.id}
              className="bg-surface-container-lowest p-8 md:p-10 border border-outline-variant/30 rounded flex flex-col items-center text-center shadow-[0_4px_20px_rgba(28,27,26,0.02)] hover:border-outline transition-colors duration-300"
            >
              {ICONS[tenet.icon] || <Leaf className="w-8 h-8 text-secondary mb-4" />}
              <h3 className="font-headline-lg text-2xl text-on-surface mb-3">
                {tenet.title}
              </h3>
              <p className="font-body-sm text-body-sm text-on-surface-variant leading-relaxed">
                {tenet.description}
              </p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
