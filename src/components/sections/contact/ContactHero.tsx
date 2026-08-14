import React from "react";
import Container from "@/components/ui/Container";

export default function ContactHero() {
  return (
    <header className="w-full h-[380px] md:h-[480px] relative flex items-center justify-center overflow-hidden bg-surface-container-highest">
      <div className="absolute inset-0 z-0">
        <img
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuDiOrQEterHC9bqGD_ZWp4NVuvBN9jMtrVWNqUOP5sNhGxs5h82TnaIySA6fUnWaRGaGG_RysdJLX0kSDbBDW1wdL-549mYYmSfpUFkW1jC3ecIcwAJSd27cDog3TnnlDwRZdoZjhN_hfVulpR2gbNH01_OwNGzJ-77Z5qVAlpr-A7TAb-KRdM_G6qah3Dpbc_ZyGspus1jeNR9VAnXX3X29GCJU5-tzsK65QukcF_grgJeM-VGZXpQ4A"
          alt="Atmospheric fine dining restaurant interior"
          className="w-full h-full object-cover opacity-75 animate-kenburns"
        />
        <div className="absolute inset-0 bg-surface/50 backdrop-blur-[2px]" />
      </div>

      <Container className="relative z-10 text-center mt-12">
        <span className="font-label-caps text-label-caps text-on-surface-variant uppercase tracking-[3px] block mb-2">
          Reach Out
        </span>
        <h1 className="font-headline-xl-mobile md:font-headline-xl text-headline-xl-mobile md:text-headline-xl text-on-surface mb-3">
          Contact
        </h1>
        <p className="font-body-md text-body-md text-on-surface-variant max-w-lg mx-auto">
          We look forward to welcoming you.
        </p>
      </Container>
    </header>
  );
}
