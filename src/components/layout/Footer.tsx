"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { SITE_CONFIG } from "@/lib/data";

export default function Footer() {
  const pathname = usePathname();
  const isReservationPage = pathname === "/reservation";

  if (isReservationPage) {
    return (
      <footer className="w-full bg-charcoal text-surface-bright py-8 border-t border-outline-variant/10 text-center">
        <p className="font-body-sm text-[13px] text-outline-variant opacity-70">
          © {new Date().getFullYear()} {SITE_CONFIG.name}. Crafted for the Discerning Palate.
        </p>
      </footer>
    );
  }

  return (
    <footer className="w-full bg-surface-container-highest dark:bg-primary border-t border-outline-variant/20 transition-colors duration-300">
      <div className="max-w-[1440px] mx-auto px-5 md:px-16 py-16 md:py-24">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 items-start">
          {/* Brand Column */}
          <div className="col-span-1 md:col-span-4 flex flex-col justify-between h-full">
            <div>
              <Link
                href="/"
                className="font-headline-lg text-headline-lg-mobile md:text-headline-lg text-on-background dark:text-surface-bright uppercase tracking-tighter block mb-3"
              >
                {SITE_CONFIG.name}
              </Link>
              <p className="font-body-sm text-body-sm text-on-surface-variant dark:text-on-primary max-w-sm">
                A sanctuary for those who appreciate the understated elegance of modern gastronomy.
              </p>
            </div>
            <div className="mt-8 md:mt-12">
              <p className="font-body-sm text-[13px] text-on-surface-variant dark:text-on-tertiary-container">
                © {new Date().getFullYear()} {SITE_CONFIG.name} Restaurant. All rights reserved.
              </p>
            </div>
          </div>

          {/* Navigation Links Columns */}
          <div className="col-span-1 md:col-span-8 grid grid-cols-2 sm:grid-cols-3 gap-8 md:justify-items-end pt-4 md:pt-0">
            <div className="flex flex-col gap-3 font-label-caps text-label-caps uppercase tracking-widest">
              <span className="text-[11px] text-outline-variant opacity-70 mb-1">Explore</span>
              <Link
                href="/menu"
                className="text-on-surface-variant dark:text-on-primary-fixed-variant hover:text-primary dark:hover:text-secondary-fixed transition-colors duration-300"
              >
                Menu
              </Link>
              <Link
                href="/about"
                className="text-on-surface-variant dark:text-on-primary-fixed-variant hover:text-primary dark:hover:text-secondary-fixed transition-colors duration-300"
              >
                About
              </Link>
              <Link
                href="/private-dining"
                className="text-on-surface-variant dark:text-on-primary-fixed-variant hover:text-primary dark:hover:text-secondary-fixed transition-colors duration-300"
              >
                Private Dining
              </Link>
            </div>

            <div className="flex flex-col gap-3 font-label-caps text-label-caps uppercase tracking-widest">
              <span className="text-[11px] text-outline-variant opacity-70 mb-1">Experience</span>
              <Link
                href="/gallery"
                className="text-on-surface-variant dark:text-on-primary-fixed-variant hover:text-primary dark:hover:text-secondary-fixed transition-colors duration-300"
              >
                Gallery
              </Link>
              <Link
                href="/contact"
                className="text-on-surface-variant dark:text-on-primary-fixed-variant hover:text-primary dark:hover:text-secondary-fixed transition-colors duration-300"
              >
                Contact
              </Link>
              <Link
                href="/reservation"
                className="text-on-surface-variant dark:text-on-primary-fixed-variant hover:text-primary dark:hover:text-secondary-fixed transition-colors duration-300"
              >
                Reservations
              </Link>
            </div>

            <div className="flex flex-col gap-3 font-label-caps text-label-caps uppercase tracking-widest">
              <span className="text-[11px] text-outline-variant opacity-70 mb-1">Company</span>
              <a
                href="#careers"
                className="text-on-surface-variant dark:text-on-primary-fixed-variant hover:text-primary dark:hover:text-secondary-fixed transition-colors duration-300"
              >
                Careers
              </a>
              <a
                href="#press"
                className="text-on-surface-variant dark:text-on-primary-fixed-variant hover:text-primary dark:hover:text-secondary-fixed transition-colors duration-300"
              >
                Press Kit
              </a>
              <a
                href="#privacy"
                className="text-on-surface-variant dark:text-on-primary-fixed-variant hover:text-primary dark:hover:text-secondary-fixed transition-colors duration-300"
              >
                Privacy Policy
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-outline-variant/20 flex flex-col sm:flex-row justify-between items-center text-center sm:text-left gap-4">
          <span className="font-body-sm text-[12px] text-surface-variant/80 hover:text-on-primary transition-colors normal-case tracking-normal">
            © {new Date().getFullYear()} Made by <span className="text-secondary hover:text-on-primary transition-colors cursor-pointer"><Link href="https://www.linkedin.com/in/habib-ur-rehman-rao-54a755295/">Rao Habib</Link></span>          </span>
          <div className="flex gap-6 font-label-caps text-[11px] uppercase tracking-widest text-surface-variant">
            <a href="https://instagram.com" target="_blank" rel="noreferrer" className="hover:text-on-primary transition-colors">
              Instagram
            </a>
            <a href="https://facebook.com" target="_blank" rel="noreferrer" className="hover:text-on-primary transition-colors">
              Facebook
            </a>
            <a href="https://michelin.com" target="_blank" rel="noreferrer" className="hover:text-on-primary transition-colors">
              Michelin Guide
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
