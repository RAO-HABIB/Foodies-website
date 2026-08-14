import { Suspense } from "react";
import type { Metadata } from "next";
import ReservationFlow from "@/components/sections/reservation/ReservationFlow";

export const metadata: Metadata = {
  title: "Reserve a Table | Foodies Fine Dining",
  description:
    "Secure your table for an evening of Michelin-starred culinary artistry at Foodies.",
};

export default function ReservationPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-charcoal text-surface-bright flex items-center justify-center font-label-caps uppercase tracking-widest text-sm">
          Loading Reservation Experience...
        </div>
      }
    >
      <ReservationFlow />
    </Suspense>
  );
}
