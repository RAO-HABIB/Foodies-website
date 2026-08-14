import type { Metadata } from "next";
import PrivateDiningHero from "@/components/sections/private-dining/PrivateDiningHero";
import CuratedEnvironments from "@/components/sections/private-dining/CuratedEnvironments";
import SpacesBentoGrid from "@/components/sections/private-dining/SpacesBentoGrid";
import PrivateDiningInquiryForm from "@/components/sections/private-dining/PrivateDiningInquiryForm";

export const metadata: Metadata = {
  title: "Private Dining | Foodies Fine Dining",
  description:
    "Exclusive private dining spaces tailored for intimate gatherings, celebrations, and corporate events.",
};

export default function PrivateDiningPage() {
  return (
    <>
      <PrivateDiningHero />
      <CuratedEnvironments />
      <SpacesBentoGrid />
      <PrivateDiningInquiryForm />
    </>
  );
}
