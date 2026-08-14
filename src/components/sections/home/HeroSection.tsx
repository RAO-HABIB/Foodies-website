"use client";

import React from "react";
import Button from "@/components/ui/Button";
import { SITE_CONFIG } from "@/lib/data";

export default function HeroSection() {
  return (
    <section className="relative h-screen w-full overflow-hidden flex items-center justify-center bg-primary">
      {/* Background Image with Ken Burns animation */}
      <div className="absolute inset-0 z-0">
        <div
          className="w-full h-full bg-cover bg-center animate-kenburns opacity-60"
          style={{
            backgroundImage: `url('https://lh3.googleusercontent.com/aida-public/AB6AXuAmVCdN4C6b7scwXxBcz1vqNJ_hbqUgEVXd2TcZtNhvCUeCBoVTFfbiG9wVxOgbokH3j4BE-bv9fFPVqhKNhfXKw3GsWkBQdHPijqMvKSpOgPgmp4dXfeZSxwpHQ5WVKiTOY0eTYIavXyLqeL7ZzJza7PQny8-rJi2kAFMJ3VpQSMaSUhBIlEog3JXqH_YjHMRw8Rn0Tsc7slSvLbgUymXMT4VAO6WoNRsQ0ey-nccb9hUtj5_S8XVCGw')`,
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-primary/80 via-transparent to-primary/40" />
      </div>

      {/* Hero Content */}
      <div className="z-10 text-center px-5 md:px-16 flex flex-col items-center mt-20 md:mt-24 max-w-[900px]">
        <span className="font-label-caps text-label-caps text-surface-variant/90 mb-6 uppercase tracking-[3px] block">
          {SITE_CONFIG.tagline}
        </span>
        <h1 className="font-headline-xl-mobile md:font-headline-xl text-headline-xl-mobile md:text-headline-xl text-surface mb-8">
          Culinary Artistry,
          <br />
          Redefined.
        </h1>
        <div className="flex flex-col sm:flex-row gap-4 mt-2 w-full sm:w-auto">
          <Button href="/reservation" variant="light" size="lg" className="w-full sm:w-auto">
            Reserve Now
          </Button>
          <Button
            href="/menu"
            variant="outline"
            size="lg"
            className="w-full sm:w-auto text-surface border-surface hover:bg-surface/10 hover:border-surface hover:text-surface"
          >
            View Menu
          </Button>
        </div>
      </div>
    </section>
  );
}
