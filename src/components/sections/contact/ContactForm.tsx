"use client";

import React, { useState } from "react";

export default function ContactForm() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="flex flex-col space-y-8">
      {/* Embedded Map Graphic */}
      <div className="w-full h-64 md:h-72 bg-surface-container-high rounded border border-outline-variant/30 overflow-hidden relative">
        <img
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuDuUxC0LT_Up_p-CADxn-n-e_GdddIPcata-8qA2vGj8IOlCPUVwXP5NGqloOFJjsKEO4InlGBxQe1c8-W8S2HTXsNGtfWrVN7pjmXt70woFJquEuy_jjHd3zGMkR0GXk0ssv0Z5ETlk_UbyUfkzEr2YL6tolmEnSfxLs6RdCCiOqV6yUQH7sL1OYuX5pwTPtcwDCw_O_o3i1v__CV0FKVw4wnJD6uexWvG9zCu7kAyKi7PgaXcgDbOhw"
          alt="Location Map View"
          className="w-full h-full object-cover grayscale opacity-80 mix-blend-multiply"
        />
        {/* Conceptual map marker */}
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 flex items-center justify-center">
          <div className="w-4 h-4 bg-primary rounded-full shadow-lg relative z-10" />
          <div className="w-8 h-8 bg-primary/20 rounded-full absolute animate-ping" />
        </div>
      </div>

      {/* Form Container */}
      <div className="bg-surface-container-lowest p-6 md:p-8 rounded border border-outline-variant/30">
        {submitted ? (
          <div className="text-center py-8">
            <h3 className="font-headline-lg text-2xl text-on-surface mb-2">Message Sent</h3>
            <p className="font-body-sm text-body-sm text-on-surface-variant mb-4">
              Thank you for contacting Foodies. We will respond promptly.
            </p>
            <button
              onClick={() => setSubmitted(false)}
              className="font-label-caps text-label-caps uppercase tracking-widest border-b border-primary pb-1"
            >
              Send Another Note
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="flex flex-col">
                <label
                  htmlFor="contact-name"
                  className="font-label-caps text-label-caps uppercase tracking-widest text-on-surface mb-2"
                >
                  Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  required
                  placeholder="Jane Doe"
                  className="bg-transparent border-0 border-b border-outline-variant focus:border-secondary focus:ring-0 px-0 py-2 font-body-sm text-on-surface outline-none transition-colors"
                />
              </div>
              <div className="flex flex-col">
                <label
                  htmlFor="contact-email"
                  className="font-label-caps text-label-caps uppercase tracking-widest text-on-surface mb-2"
                >
                  Email
                </label>
                <input
                  id="contact-email"
                  type="email"
                  required
                  placeholder="jane@example.com"
                  className="bg-transparent border-0 border-b border-outline-variant focus:border-secondary focus:ring-0 px-0 py-2 font-body-sm text-on-surface outline-none transition-colors"
                />
              </div>
            </div>

            <div className="flex flex-col">
              <label
                htmlFor="contact-phone"
                className="font-label-caps text-label-caps uppercase tracking-widest text-on-surface mb-2"
              >
                Phone (Optional)
              </label>
              <input
                id="contact-phone"
                type="tel"
                placeholder="+1 (555) 000-0000"
                className="bg-transparent border-0 border-b border-outline-variant focus:border-secondary focus:ring-0 px-0 py-2 font-body-sm text-on-surface outline-none transition-colors"
              />
            </div>

            <div className="flex flex-col">
              <label
                htmlFor="contact-message"
                className="font-label-caps text-label-caps uppercase tracking-widest text-on-surface mb-2"
              >
                Message
              </label>
              <textarea
                id="contact-message"
                required
                rows={4}
                placeholder="How may we assist you?"
                className="bg-transparent border border-outline-variant focus:border-secondary focus:ring-0 p-3 font-body-sm text-on-surface rounded outline-none transition-colors resize-none"
              />
            </div>

            <div>
              <button
                type="submit"
                className="w-full md:w-auto inline-flex items-center justify-center bg-primary-container text-on-primary uppercase font-label-caps text-label-caps tracking-widest px-8 py-3.5 rounded hover:opacity-90 transition-opacity duration-300 cursor-pointer"
              >
                Send Message
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
