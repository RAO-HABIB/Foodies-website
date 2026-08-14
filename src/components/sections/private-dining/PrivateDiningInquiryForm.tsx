"use client";

import React, { useState } from "react";
import Container from "@/components/ui/Container";

export default function PrivateDiningInquiryForm() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section className="bg-surface-container-low py-24 md:py-32 border-t border-outline-variant/20">
      <Container className="max-w-3xl">
        <div className="text-center mb-12">
          <span className="font-label-caps text-label-caps text-outline uppercase tracking-[2.5px] block mb-2">
            Reservations & Events
          </span>
          <h2 className="font-headline-lg-mobile md:font-headline-lg text-headline-lg-mobile md:text-headline-lg text-on-surface mb-4">
            Enquire Now
          </h2>
          <p className="font-body-md text-body-md text-on-surface-variant max-w-lg mx-auto">
            Please provide details of your intended event, and our dedicated events sommelier and
            coordinator will contact you within 24 hours.
          </p>
        </div>

        {submitted ? (
          <div className="bg-surface-container-lowest p-10 md:p-12 rounded border border-outline-variant/30 text-center">
            <h3 className="font-headline-lg text-2xl text-on-surface mb-4">
              Thank You for Your Inquiry
            </h3>
            <p className="font-body-md text-body-md text-on-surface-variant max-w-md mx-auto mb-6">
              Our events team has received your request and will reach out shortly to tailor your
              private dining experience.
            </p>
            <button
              onClick={() => setSubmitted(false)}
              className="font-label-caps text-label-caps uppercase tracking-widest border-b border-primary pb-1 hover:text-secondary"
            >
              Submit Another Inquiry
            </button>
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            className="bg-surface-container-lowest p-8 md:p-12 rounded border border-outline-variant/30 shadow-[0_20px_40px_rgba(28,27,26,0.02)]"
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
              <div className="flex flex-col gap-2">
                <label className="font-label-caps text-label-caps uppercase tracking-widest text-on-surface-variant">
                  First Name
                </label>
                <input
                  type="text"
                  required
                  placeholder="Jane"
                  className="bg-transparent border-0 border-b border-outline-variant focus:border-brass focus:ring-0 px-0 py-2 font-body-md text-on-surface placeholder:text-outline-variant/50 outline-none transition-colors"
                />
              </div>
              <div className="flex flex-col gap-2">
                <label className="font-label-caps text-label-caps uppercase tracking-widest text-on-surface-variant">
                  Last Name
                </label>
                <input
                  type="text"
                  required
                  placeholder="Doe"
                  className="bg-transparent border-0 border-b border-outline-variant focus:border-brass focus:ring-0 px-0 py-2 font-body-md text-on-surface placeholder:text-outline-variant/50 outline-none transition-colors"
                />
              </div>
              <div className="flex flex-col gap-2">
                <label className="font-label-caps text-label-caps uppercase tracking-widest text-on-surface-variant">
                  Email Address
                </label>
                <input
                  type="email"
                  required
                  placeholder="jane@example.com"
                  className="bg-transparent border-0 border-b border-outline-variant focus:border-brass focus:ring-0 px-0 py-2 font-body-md text-on-surface placeholder:text-outline-variant/50 outline-none transition-colors"
                />
              </div>
              <div className="flex flex-col gap-2">
                <label className="font-label-caps text-label-caps uppercase tracking-widest text-on-surface-variant">
                  Phone Number
                </label>
                <input
                  type="tel"
                  required
                  placeholder="+1 (555) 000-0000"
                  className="bg-transparent border-0 border-b border-outline-variant focus:border-brass focus:ring-0 px-0 py-2 font-body-md text-on-surface placeholder:text-outline-variant/50 outline-none transition-colors"
                />
              </div>
              <div className="flex flex-col gap-2">
                <label className="font-label-caps text-label-caps uppercase tracking-widest text-on-surface-variant">
                  Proposed Date
                </label>
                <input
                  type="date"
                  required
                  className="bg-transparent border-0 border-b border-outline-variant focus:border-brass focus:ring-0 px-0 py-2 font-body-md text-on-surface outline-none transition-colors cursor-pointer"
                />
              </div>
              <div className="flex flex-col gap-2">
                <label className="font-label-caps text-label-caps uppercase tracking-widest text-on-surface-variant">
                  Guest Count
                </label>
                <select
                  required
                  className="bg-transparent border-0 border-b border-outline-variant focus:border-brass focus:ring-0 px-0 py-2 font-body-md text-on-surface outline-none transition-colors cursor-pointer"
                >
                  <option value="">Select a range</option>
                  <option value="up-to-8">Up to 8 guests</option>
                  <option value="9-15">9 – 15 guests</option>
                  <option value="16-24">16 – 24 guests</option>
                  <option value="25-40">25 – 40 guests</option>
                  <option value="buyout">Full Restaurant Buyout (40+)</option>
                </select>
              </div>
            </div>

            <div className="flex flex-col gap-2 mb-10">
              <label className="font-label-caps text-label-caps uppercase tracking-widest text-on-surface-variant">
                Additional Event Details & Dietary Preferences
              </label>
              <textarea
                rows={3}
                placeholder="Tell us about the occasion, dietary restrictions, or specific beverage requests..."
                className="bg-transparent border-0 border-b border-outline-variant focus:border-brass focus:ring-0 px-0 py-2 font-body-md text-on-surface placeholder:text-outline-variant/50 outline-none transition-colors resize-none"
              />
            </div>

            <div className="flex justify-center">
              <button
                type="submit"
                className="bg-primary-container text-on-primary font-label-caps text-label-caps uppercase tracking-widest px-8 py-4 rounded hover:opacity-90 transition-opacity duration-300 w-full md:w-auto min-w-[220px] cursor-pointer"
              >
                Submit Inquiry
              </button>
            </div>
          </form>
        )}
      </Container>
    </section>
  );
}
