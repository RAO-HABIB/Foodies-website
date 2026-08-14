import React from "react";
import Container from "@/components/ui/Container";

export default function GenesisSection() {
  return (
    <section className="py-24 md:py-32 bg-surface">
      <Container>
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 items-center">
          <div className="md:col-span-6 lg:col-span-5 md:col-start-1 lg:col-start-2">
            <span className="font-label-caps text-label-caps text-outline uppercase tracking-[2.5px] block mb-4">
              The Genesis
            </span>
            <h2 className="font-headline-lg-mobile md:font-headline-lg text-headline-lg-mobile md:text-headline-lg text-on-surface mb-6 leading-tight">
              A return to the essence of fine dining.
            </h2>
            <p className="font-body-md text-body-md text-on-surface-variant mb-6 leading-relaxed">
              Founded on the principle that true luxury lies in simplicity and impeccable sourcing,
              Foodies was born from a desire to strip away the pretense of modern gastronomy.
            </p>
            <p className="font-body-sm text-body-sm text-on-surface-variant leading-relaxed">
              We believe in the power of an ingredient allowed to speak for itself. Our journey
              began in the quiet countryside, learning the rhythms of the seasons and the language of
              the soil. Today, that connection to the earth remains the foundation of every plate we
              serve.
            </p>
          </div>

          <div className="md:col-span-6 lg:col-span-5 md:col-start-7 lg:col-start-8 mt-6 md:mt-0">
            <div className="relative aspect-[3/4] w-full overflow-hidden rounded shadow-sm border border-outline-variant/30">
              <img
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuBvh7la9Wp2f0M-IfsJoXXQ06a7QHw6isdQnF_kKbJCLrg18IQw_0UshwSJWSQnG6v72H9xEi6y2xKxu5T38PNcARXZB1NbWjRRH68xU1mCV4wtEGTB2Jm6SHLVRZ_tx7pOazOkB5aCKeCbEC9_PKyqfvU5LfN0fxvqcjXPYPFRGFn-qWuv1sajgu-U-Tb2vw9BybePEOvekGVwWsM66KkcPUlfsmQ2Emzgyv9n5xhJrWzp1ok9MJ0M_Q"
                alt="Chef's hands delicately garnishing plate"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
