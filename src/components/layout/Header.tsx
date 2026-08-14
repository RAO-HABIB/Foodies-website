"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, ArrowRight } from "lucide-react";
import { SITE_CONFIG } from "@/lib/data";

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  const isReservationPage = pathname === "/reservation";

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [pathname]);

  if (isReservationPage) {
    return (
      <header className="fixed top-0 left-0 w-full z-50 bg-charcoal/90 backdrop-blur-md border-b border-outline-variant/10">
        <div className="flex justify-between items-center w-full px-5 md:px-16 py-5 max-w-[1440px] mx-auto">
          <Link
            href="/"
            className="font-headline-lg-mobile md:font-headline-lg text-headline-lg-mobile md:text-headline-lg uppercase tracking-tighter text-on-primary hover:opacity-80 transition-opacity duration-300"
          >
            {SITE_CONFIG.name}
          </Link>
          <Link
            href="/"
            className="font-label-caps text-label-caps uppercase tracking-widest text-outline-variant hover:text-surface-bright transition-colors duration-300 flex items-center gap-2"
          >
            <X size={16} />
            Cancel
          </Link>
        </div>
      </header>
    );
  }

  return (
    <header
      className={`fixed top-0 left-0 w-full z-50 flex flex-col items-center transition-all duration-300 ${isScrolled
        ? "bg-surface/95 dark:bg-primary/95 backdrop-blur-md shadow-sm border-b border-outline-variant/30"
        : "bg-surface/90 dark:bg-primary/90 backdrop-blur-md border-b border-outline-variant/20"
        }`}
    >
      {/* Desktop Top Notification Bar */}
      <div className="w-full bg-inverse-primary text-primary py-2 px-5 md:px-16 hidden md:flex justify-between items-center text-[11px] font-label-caps">
        <span className="opacity-80 tracking-widest hover:text-inverse-surface">
          {SITE_CONFIG.address} | {SITE_CONFIG.phone}
        </span>
        <a
          href="#newsletter"
          className="hover:text-inverse-surface transition-colors duration-300 uppercase tracking-widest"
        >
          Join our newsletter
        </a>
      </div>

      {/* Main Nav Bar */}
      <div className="w-full max-w-[1440px] mx-auto px-5 md:px-16 py-4 md:py-5 flex justify-between items-center">
        <Link
          href="/"
          className="font-headline-lg-mobile md:font-headline-lg text-headline-lg-mobile md:text-headline-lg uppercase tracking-tighter text-primary dark:text-inverse-primary hover:opacity-80 transition-opacity duration-300"
        >
          {SITE_CONFIG.name}
        </Link>

        {/* Desktop Links */}
        <nav className="hidden lg:flex gap-8 lg:gap-10 items-center">
          {SITE_CONFIG.navLinks.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`font-label-caps text-label-caps uppercase tracking-widest transition-all duration-300 relative py-1 ${isActive
                  ? "text-on-primary font-semibold after:absolute after:bottom-0 after:left-0 after:w-full after:h-[1px] after:bg-on-primary"
                  : "text-surface-bright/85 hover:text-inverse-primary after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[1px] after:bg-on-primary hover:after:w-full after:transition-all after:duration-300"
                  }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        {/* Desktop Reservation Button */}
        <div className="hidden lg:block">
          <Link
            href="/reservation"
            className="inline-block bg-on-primary text-primary px-7 py-3.5 rounded font-label-caps text-label-caps uppercase tracking-widest hover:opacity-85 active:scale-95 transition-all duration-200"
          >
            Reserve a Table
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="lg:hidden text-on-primary p-2 focus:outline-none"
          aria-label="Toggle Navigation Menu"
        >
          {isMobileMenuOpen ? <X size={26} /> : <Menu size={26} />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {isMobileMenuOpen && (
        <div className="lg:hidden w-full bg-surface-container-low border-b border-outline-variant/30 px-6 py-8 flex flex-col gap-6 shadow-xl animate-fadeIn">
          <nav className="flex flex-col gap-4">
            {SITE_CONFIG.navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`font-label-caps text-[14px] uppercase tracking-widest py-2 border-b border-outline-variant/10 flex justify-between items-center ${isActive
                    ? "text-primary font-bold border-primary"
                    : "text-on-surface-variant hover:text-primary"
                    }`}
                >
                  <span>{link.label}</span>
                  <ArrowRight size={14} className="opacity-40" />
                </Link>
              );
            })}
          </nav>
          <div className="pt-4 flex flex-col gap-4">
            <Link
              href="/reservation"
              className="w-full text-center bg-primary text-on-primary py-4 rounded font-label-caps text-label-caps uppercase tracking-widest"
            >
              Reserve a Table
            </Link>
            <div className="text-center font-body-sm text-[13px] text-on-surface-variant opacity-80 pt-2">
              {SITE_CONFIG.address}
              <br />
              {SITE_CONFIG.phone}
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
