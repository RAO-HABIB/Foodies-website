import React from "react";
import Container from "@/components/ui/Container";

export default function PrivateDiningHero() {
  return (
    <section className="pt-28 md:pt-36 pb-12 bg-surface">
      <Container>
        <div className="relative w-full h-[450px] md:h-[600px] rounded-lg overflow-hidden flex items-center justify-center text-center px-6">
          <div className="absolute inset-0 z-0">
            <img
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuBE6mzwDf09Sop3-TiNT2JWjXH5KK6IypMmCBu0BkPa0sktrB9LgduicD5RnNrB7_EK5tQs1nCMB9WFUVWrfvV7414JJ2q9Wt1XZQbi6PqGD6K_DMW1mC2eL7BWfntEPualcjew-RzjaEDRguJ_49o9r4j8Z6Y8rWrPdiiFUlFJ1kwrKJ5eTxVCOE7B6So9sMxHQ4VDWmXYP7qOO28W30xa4wdZ0Yg4047ocVypi8f5iDV1ERZZo-xi1g"
              alt="Luxurious private dining room"
              className="w-full h-full object-cover animate-kenburns"
            />
            <div className="absolute inset-0 bg-black/40 backdrop-blur-[1px]" />
          </div>

          <div className="relative z-10 max-w-2xl text-surface-bright">
            <span className="font-label-caps text-label-caps uppercase tracking-[3px] text-surface-variant mb-4 block">
              Bespoke Gatherings
            </span>
            <h1 className="font-headline-xl-mobile md:font-headline-xl text-headline-xl-mobile md:text-headline-xl mb-4 text-surface">
              Private Dining
            </h1>
            <p className="font-body-md text-body-md text-surface-bright/90 max-w-lg mx-auto leading-relaxed">
              Exclusive spaces tailored for your most significant gatherings. Where culinary artistry
              meets uncompromising privacy.
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
}
