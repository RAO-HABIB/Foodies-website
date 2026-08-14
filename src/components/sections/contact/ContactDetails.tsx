import React from "react";
import { MapPin, Phone, Mail } from "lucide-react";
import { SITE_CONFIG } from "@/lib/data";

export default function ContactDetails() {
  return (
    <div className="flex flex-col space-y-8 pr-0 md:pr-8">
      <div>
        <h2 className="font-headline-lg-mobile md:font-headline-lg text-headline-lg-mobile md:text-headline-lg text-on-surface mb-4">
          Reach Out
        </h2>
        <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed">
          Whether you have an inquiry about a private gathering, dietary requirements, or simply
          wish to secure a table for a special evening, our team is at your disposal.
        </p>
      </div>

      <div className="space-y-6">
        <div className="flex items-start">
          <MapPin className="w-5 h-5 text-secondary mr-4 mt-1 shrink-0" />
          <div>
            <h3 className="font-label-caps text-label-caps uppercase tracking-widest text-on-surface mb-1">
              Address
            </h3>
            <p className="font-body-sm text-body-sm text-on-surface-variant leading-relaxed">
              {SITE_CONFIG.address}
            </p>
          </div>
        </div>

        <div className="flex items-start">
          <Phone className="w-5 h-5 text-secondary mr-4 mt-1 shrink-0" />
          <div>
            <h3 className="font-label-caps text-label-caps uppercase tracking-widest text-on-surface mb-1">
              Telephone
            </h3>
            <p className="font-body-sm text-body-sm text-on-surface-variant">
              {SITE_CONFIG.phone}
            </p>
          </div>
        </div>

        <div className="flex items-start">
          <Mail className="w-5 h-5 text-secondary mr-4 mt-1 shrink-0" />
          <div>
            <h3 className="font-label-caps text-label-caps uppercase tracking-widest text-on-surface mb-1">
              Email
            </h3>
            <p className="font-body-sm text-body-sm text-on-surface-variant">
              {SITE_CONFIG.email}
            </p>
          </div>
        </div>
      </div>

      <div className="pt-6 border-t border-outline-variant/30">
        <h3 className="font-label-caps text-label-caps uppercase tracking-widest text-on-surface mb-4">
          Hours of Service
        </h3>
        <div className="space-y-2.5">
          {SITE_CONFIG.hours.map((h, i) => (
            <div key={i} className="flex justify-between font-body-sm text-body-sm">
              <span className="text-on-surface font-medium">{h.days}</span>
              <span className="text-on-surface-variant">
                {h.dinner !== "Closed" ? `${h.dinner}` : "Closed"}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
