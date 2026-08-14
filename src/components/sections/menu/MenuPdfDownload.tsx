"use client";

import React from "react";
import { Download } from "lucide-react";
import Container from "@/components/ui/Container";

export default function MenuPdfDownload() {
  return (
    <section className="py-20 md:py-28 bg-surface text-center">
      <Container className="flex flex-col items-center justify-center max-w-xl">
        <p className="font-body-md text-body-md mb-6 text-on-surface-variant leading-relaxed">
          For a complete overview of our seasonal cellar, reserve list, and private party packages,
          download our latest print edition.
        </p>
        <a
          href="#"
          onClick={(e) => {
            e.preventDefault();
            alert("The Foodies Seasonal Menu PDF is being generated.");
          }}
          className="inline-flex items-center gap-2 border-b border-on-surface pb-1 font-label-caps text-label-caps uppercase tracking-widest hover:text-secondary hover:border-secondary transition-colors duration-300"
        >
          <Download size={16} />
          <span>Download PDF Menu</span>
        </a>
      </Container>
    </section>
  );
}
