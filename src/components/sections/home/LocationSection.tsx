import React from "react";
import Link from "next/link";
import Container from "@/components/ui/Container";
import { SITE_CONFIG } from "@/lib/data";

export default function LocationSection() {
  return (
    <section className="py-24 md:py-32 bg-surface">
      <Container>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-16 items-center">
          <div className="w-full aspect-square md:aspect-[4/5] bg-surface-container-high rounded overflow-hidden">
            <img
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuCsACPSfGStZQFJIm6Hx1hfXqrnJVDFEYgAlzxrp-TlHd9EeHR6eg7sdUBLR62kP0LUJizaP-0zgUKrxaChy431YZoyS1qJ4RpKA50jK-tCEZ60G3gn0GLEvPFufSWhQgz7IyopKKEOlbV1i64CsY415aAzrVjKzoYrvxncWVy3EPiMjl6sVE9IEWXKFty5WnlMzCu4jGyoVKflopvVBkqCqVHONbYs7FkYu5nLkjCO5HhTK6vXxWGQEA"
              alt="Foodies dining room in Paris"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="flex flex-col md:pl-8 lg:pl-12">
            <span className="font-label-caps text-label-caps text-on-surface-variant mb-3 uppercase tracking-[2.5px]">
              Location & Hours
            </span>
            <h2 className="font-headline-lg-mobile md:font-headline-lg text-headline-lg-mobile md:text-headline-lg text-on-surface mb-6">
              Find Us
            </h2>
            <div className="font-body-md text-body-md text-on-surface-variant mb-6 leading-relaxed">
              <p className="font-medium text-on-surface">{SITE_CONFIG.address}</p>
              <p className="mt-1">{SITE_CONFIG.phone}</p>
            </div>
            <div className="font-body-md text-body-md text-on-surface-variant mb-8 space-y-2">
              <p>
                <strong className="text-on-surface">Dinner:</strong> Wed – Sun, 6:00 PM – 10:30 PM
              </p>
              <p>
                <strong className="text-on-surface">Lunch:</strong> Fri – Sun, 12:00 PM – 2:00 PM
              </p>
              <p className="text-sm opacity-75">Closed on Mondays.</p>
            </div>
            <Link
              href="/contact"
              className="font-label-caps text-label-caps text-on-surface hover:text-secondary transition-colors uppercase border-b border-on-surface pb-1 w-max tracking-widest"
            >
              Get Directions & Details
            </Link>
          </div>
        </div>
      </Container>
    </section>
  );
}
