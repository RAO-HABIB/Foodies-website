"use client";

import React, { useState } from "react";
import { useSearchParams } from "next/navigation";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import Container from "@/components/ui/Container";

export default function ReservationFlow() {
  const searchParams = useSearchParams();
  const initialDate = searchParams?.get("date") || "";
  const initialTime = searchParams?.get("time") || "19:00";
  const initialParty = searchParams?.get("party") || "2";

  const [date, setDate] = useState(initialDate);
  const [time, setTime] = useState(initialTime);
  const [party, setParty] = useState(initialParty);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [notes, setNotes] = useState("");
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center bg-charcoal text-surface-bright pt-24 pb-20 px-5 md:px-16 overflow-hidden">
      {/* Background Ambience */}
      <div className="absolute inset-0 z-0 opacity-20 pointer-events-none">
        <div
          className="bg-cover bg-center w-full h-full animate-kenburns"
          style={{
            backgroundImage: `url('https://lh3.googleusercontent.com/aida-public/AB6AXuAYW1sO-59-Fp1t5T-5y3vHW4OwvBjrGgQQkvH9DdDKvNg_lsZzEyio0xA8isjFQPZsm47pJfX_BVeS4VBykKxZmFj5g2q9s-nf1d3LMCtPWWFadzZ2rwHhYalj1EP4zcotCGf1DFV7_Xq4dM81py6I-tpVJC7qLMbFvne-6D4FXmodj3Nqa4Ycyei4QDeBRgjIlo99klRUPEmP_CM5rt1jgml7kHCS4J711b8pyAzw8rizl7Skgm940w')`,
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-charcoal/80 to-transparent" />
      </div>

      <Container className="relative z-10 max-w-[620px]">
        {isSubmitted ? (
          <div className="ambient-shadow-dark p-8 md:p-12 border border-outline-variant/20 rounded bg-charcoal/90 backdrop-blur-md text-center">
            <CheckCircle2 className="w-12 h-12 text-brass mx-auto mb-4" />
            <h2 className="font-headline-lg text-3xl md:text-4xl text-surface-bright mb-3">
              Reservation Confirmed
            </h2>
            <p className="font-body-md text-body-md text-outline-variant mb-6 leading-relaxed">
              Thank you, <strong className="text-surface-bright">{name || "Valued Guest"}</strong>.
              Your table for <strong className="text-surface-bright">{party} guests</strong> is reserved on{" "}
              <strong className="text-surface-bright">{date || "your selected date"}</strong> at{" "}
              <strong className="text-surface-bright">{time}</strong>.
            </p>
            <p className="font-body-sm text-[13px] text-outline-variant/80 border-t border-outline-variant/20 pt-4 mb-8">
              A confirmation email has been dispatched to {email || "your email"}.
            </p>
            <a
              href="/"
              className="inline-block bg-brass text-charcoal font-label-caps text-label-caps uppercase tracking-widest px-8 py-3.5 rounded hover:opacity-90 transition-opacity"
            >
              Return Home
            </a>
          </div>
        ) : (
          <div>
            <div className="text-center mb-10">
              <span className="font-label-caps text-label-caps uppercase tracking-[3px] text-brass mb-2 block">
                Exclusive Table
              </span>
              <h1 className="font-headline-xl-mobile md:font-headline-xl text-headline-xl-mobile md:text-headline-xl mb-3 text-surface-bright">
                Reservations
              </h1>
              <p className="font-body-md text-body-md text-outline-variant max-w-md mx-auto leading-relaxed">
                Join us for an evening of exceptional culinary artistry. Please select your
                preferred date, time, and party size.
              </p>
            </div>

            <form
              onSubmit={handleSubmit}
              className="space-y-8 ambient-shadow-dark p-8 md:p-12 border border-outline-variant/20 rounded bg-charcoal/85 backdrop-blur-md"
            >
              {/* Date & Time Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="relative group">
                  <label
                    htmlFor="res-date"
                    className="block font-label-caps text-label-caps uppercase tracking-widest text-outline-variant mb-2 group-focus-within:text-brass transition-colors"
                  >
                    Date
                  </label>
                  <input
                    id="res-date"
                    type="date"
                    required
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="w-full bg-transparent border-0 border-b border-outline-variant/40 text-surface-bright pb-2 px-0 focus:ring-0 focus:border-brass outline-none transition-colors duration-300 font-body-md cursor-pointer"
                  />
                </div>

                <div className="relative group">
                  <label
                    htmlFor="res-time"
                    className="block font-label-caps text-label-caps uppercase tracking-widest text-outline-variant mb-2 group-focus-within:text-brass transition-colors"
                  >
                    Time
                  </label>
                  <select
                    id="res-time"
                    required
                    value={time}
                    onChange={(e) => setTime(e.target.value)}
                    className="w-full bg-transparent border-0 border-b border-outline-variant/40 text-surface-bright pb-2 px-0 focus:ring-0 focus:border-brass outline-none transition-colors duration-300 font-body-md cursor-pointer appearance-none"
                  >
                    <option className="bg-charcoal text-surface-bright" value="17:30">
                      5:30 PM
                    </option>
                    <option className="bg-charcoal text-surface-bright" value="18:00">
                      6:00 PM
                    </option>
                    <option className="bg-charcoal text-surface-bright" value="18:30">
                      6:30 PM
                    </option>
                    <option className="bg-charcoal text-surface-bright" value="19:00">
                      7:00 PM
                    </option>
                    <option className="bg-charcoal text-surface-bright" value="19:30">
                      7:30 PM
                    </option>
                    <option className="bg-charcoal text-surface-bright" value="20:00">
                      8:00 PM
                    </option>
                    <option className="bg-charcoal text-surface-bright" value="20:30">
                      8:30 PM
                    </option>
                    <option className="bg-charcoal text-surface-bright" value="21:00">
                      9:00 PM
                    </option>
                  </select>
                </div>
              </div>

              {/* Party Size Selector */}
              <div className="relative group">
                <label className="block font-label-caps text-label-caps uppercase tracking-widest text-outline-variant mb-4 group-focus-within:text-brass transition-colors">
                  Party Size
                </label>
                <div className="flex flex-wrap gap-3">
                  {["1", "2", "3", "4", "5", "6+"].map((count) => (
                    <button
                      key={count}
                      type="button"
                      onClick={() => setParty(count)}
                      className={`w-12 h-12 flex items-center justify-center border rounded font-body-md transition-all duration-300 cursor-pointer ${
                        party === count
                          ? "border-brass text-brass bg-brass/10 font-semibold"
                          : "border-outline-variant/30 text-outline-variant hover:border-surface-bright hover:text-surface-bright"
                      }`}
                    >
                      {count}
                    </button>
                  ))}
                </div>
              </div>

              {/* Guest Details */}
              <div className="space-y-6 pt-4 border-t border-outline-variant/20">
                <div className="relative group">
                  <label
                    htmlFor="res-name"
                    className="block font-label-caps text-label-caps uppercase tracking-widest text-outline-variant mb-2 group-focus-within:text-brass transition-colors"
                  >
                    Full Name
                  </label>
                  <input
                    id="res-name"
                    type="text"
                    required
                    placeholder="e.g. Jane Doe"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full bg-transparent border-0 border-b border-outline-variant/40 text-surface-bright pb-2 px-0 focus:ring-0 focus:border-brass outline-none transition-colors duration-300 font-body-md placeholder:text-outline-variant/40"
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="relative group">
                    <label
                      htmlFor="res-email"
                      className="block font-label-caps text-label-caps uppercase tracking-widest text-outline-variant mb-2 group-focus-within:text-brass transition-colors"
                    >
                      Email Address
                    </label>
                    <input
                      id="res-email"
                      type="email"
                      required
                      placeholder="jane@example.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full bg-transparent border-0 border-b border-outline-variant/40 text-surface-bright pb-2 px-0 focus:ring-0 focus:border-brass outline-none transition-colors duration-300 font-body-md placeholder:text-outline-variant/40"
                    />
                  </div>

                  <div className="relative group">
                    <label
                      htmlFor="res-phone"
                      className="block font-label-caps text-label-caps uppercase tracking-widest text-outline-variant mb-2 group-focus-within:text-brass transition-colors"
                    >
                      Phone Number
                    </label>
                    <input
                      id="res-phone"
                      type="tel"
                      required
                      placeholder="+1 (555) 000-0000"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full bg-transparent border-0 border-b border-outline-variant/40 text-surface-bright pb-2 px-0 focus:ring-0 focus:border-brass outline-none transition-colors duration-300 font-body-md placeholder:text-outline-variant/40"
                    />
                  </div>
                </div>

                <div className="relative group">
                  <label
                    htmlFor="res-notes"
                    className="block font-label-caps text-label-caps uppercase tracking-widest text-outline-variant mb-2 group-focus-within:text-brass transition-colors"
                  >
                    Special Requests & Dietary Notes (Optional)
                  </label>
                  <input
                    id="res-notes"
                    type="text"
                    placeholder="Anniversary, allergies, seating preference..."
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    className="w-full bg-transparent border-0 border-b border-outline-variant/40 text-surface-bright pb-2 px-0 focus:ring-0 focus:border-brass outline-none transition-colors duration-300 font-body-md placeholder:text-outline-variant/40"
                  />
                </div>
              </div>

              {/* Submit Button */}
              <div className="pt-4">
                <button
                  type="submit"
                  className="w-full bg-surface-bright text-primary-container font-label-caps text-label-caps uppercase tracking-widest py-4 px-8 rounded hover:bg-brass hover:text-surface-bright transition-all duration-300 flex items-center justify-center gap-2 group cursor-pointer"
                >
                  <span>Reserve a Table</span>
                  <ArrowRight
                    size={16}
                    className="group-hover:translate-x-1 transition-transform duration-300"
                  />
                </button>
                <p className="text-center font-body-sm text-xs text-outline-variant mt-4 opacity-75 leading-relaxed">
                  A confirmation email will be sent upon completion.
                  <br />
                  For parties larger than 6, please visit our Private Dining page.
                </p>
              </div>
            </form>
          </div>
        )}
      </Container>
    </section>
  );
}
