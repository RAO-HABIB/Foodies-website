"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import Container from "@/components/ui/Container";

export default function QuickReservation() {
  const router = useRouter();
  const [date, setDate] = useState("");
  const [time, setTime] = useState("19:00");
  const [guests, setGuests] = useState("2");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    router.push(`/reservation?date=${encodeURIComponent(date)}&time=${encodeURIComponent(time)}&party=${guests}`);
  };

  return (
    <section className="bg-primary-container text-on-primary py-24 md:py-32">
      <Container className="max-w-[840px] text-center">
        <span className="font-label-caps text-label-caps text-on-primary-container mb-3 uppercase tracking-[2.5px] block">
          Reservations
        </span>
        <h2 className="font-headline-lg-mobile md:font-headline-lg text-headline-lg-mobile md:text-headline-lg text-surface-bright mb-6">
          Secure Your Table
        </h2>
        <p className="font-body-md text-body-md text-on-primary-container mb-12 max-w-lg mx-auto leading-relaxed">
          Reservations open 30 days in advance. For parties larger than six, please contact us
          directly regarding private dining options.
        </p>

        <form onSubmit={handleSubmit} className="flex flex-col gap-8 text-left">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
            <div className="flex flex-col">
              <label className="font-label-caps text-label-caps text-on-primary-container mb-2 uppercase tracking-widest">
                Date
              </label>
              <input
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="bg-transparent border-b border-outline-variant/30 focus:border-secondary-container outline-none py-2 font-body-md text-on-primary placeholder:text-on-primary-container/50 w-full transition-colors rounded-none cursor-pointer"
                required
              />
            </div>
            <div className="flex flex-col">
              <label className="font-label-caps text-label-caps text-on-primary-container mb-2 uppercase tracking-widest">
                Time
              </label>
              <select
                value={time}
                onChange={(e) => setTime(e.target.value)}
                className="bg-transparent border-b border-outline-variant/30 focus:border-secondary-container outline-none py-2 font-body-md text-on-primary w-full transition-colors rounded-none appearance-none cursor-pointer"
              >
                <option className="text-primary bg-surface" value="18:00">6:00 PM</option>
                <option className="text-primary bg-surface" value="18:30">6:30 PM</option>
                <option className="text-primary bg-surface" value="19:00">7:00 PM</option>
                <option className="text-primary bg-surface" value="19:30">7:30 PM</option>
                <option className="text-primary bg-surface" value="20:00">8:00 PM</option>
                <option className="text-primary bg-surface" value="20:30">8:30 PM</option>
                <option className="text-primary bg-surface" value="21:00">9:00 PM</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
            <div className="flex flex-col">
              <label className="font-label-caps text-label-caps text-on-primary-container mb-2 uppercase tracking-widest">
                Guests
              </label>
              <select
                value={guests}
                onChange={(e) => setGuests(e.target.value)}
                className="bg-transparent border-b border-outline-variant/30 focus:border-secondary-container outline-none py-2 font-body-md text-on-primary w-full transition-colors rounded-none appearance-none cursor-pointer"
              >
                <option className="text-primary bg-surface" value="1">1 Person</option>
                <option className="text-primary bg-surface" value="2">2 People</option>
                <option className="text-primary bg-surface" value="3">3 People</option>
                <option className="text-primary bg-surface" value="4">4 People</option>
                <option className="text-primary bg-surface" value="5">5 People</option>
                <option className="text-primary bg-surface" value="6">6 People</option>
              </select>
            </div>
            <div className="flex items-end">
              <button
                type="submit"
                className="bg-surface text-primary w-full py-3.5 rounded font-label-caps text-label-caps hover:bg-surface-variant transition-colors duration-300 uppercase tracking-widest cursor-pointer mt-auto"
              >
                Find a Table
              </button>
            </div>
          </div>
        </form>
      </Container>
    </section>
  );
}
