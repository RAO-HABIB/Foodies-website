import React from "react";
import { Users, Utensils, Wine } from "lucide-react";
import Container from "@/components/ui/Container";

export default function CuratedEnvironments() {
  return (
    <section className="py-20 md:py-28 bg-surface">
      <Container>
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 items-center">
          <div className="md:col-span-6 lg:col-span-5">
            <span className="font-label-caps text-label-caps text-outline uppercase tracking-[2.5px] block mb-3">
              Tailored Experiences
            </span>
            <h2 className="font-headline-lg-mobile md:font-headline-lg text-headline-lg-mobile md:text-headline-lg text-on-surface mb-6 leading-tight">
              Curated Environments
            </h2>
            <p className="font-body-md text-body-md text-on-surface-variant mb-8 leading-relaxed">
              Whether hosting an intimate family celebration or a critical board dinner, our
              private rooms provide a sanctuary of taste. Each space is designed with a tactile
              minimalist aesthetic, ensuring the focus remains on the cuisine and your guests.
            </p>
            <div className="flex flex-col gap-4 font-body-sm text-body-sm text-on-surface">
              <div className="flex items-center gap-3">
                <Users className="w-5 h-5 text-secondary shrink-0" />
                <span>Capacities ranging from 8 to 40 guests</span>
              </div>
              <div className="flex items-center gap-3">
                <Utensils className="w-5 h-5 text-secondary shrink-0" />
                <span>Bespoke tasting menus crafted with the Executive Chef</span>
              </div>
              <div className="flex items-center gap-3">
                <Wine className="w-5 h-5 text-secondary shrink-0" />
                <span>Dedicated sommelier service and rare vintage cellar access</span>
              </div>
            </div>
          </div>

          <div className="md:col-span-6 lg:col-span-6 md:col-start-7">
            <div className="bg-surface-container-lowest border border-outline-variant/30 rounded-lg p-2 h-[420px] md:h-[480px]">
              <img
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCqfbvX78XT1RAKVmoYL_aJJu4HZDrD7AjtoqTMFbO_EqyJ7zG8meCrFWOkRGGYqprpVOGyYyP-9u_TGHPR8vGXm-Luxyz8kI9XWzGkDGgrHZQbW4IcWvQvHxoFuLfA8yNpFvK8p5zSnGX5uhcoIm1p5Ip1ISkVilw_oUWP9QjqEnH-f7KxLjS10Z6V6wmZ5I9cSd6P3zDMq3blkfso9xTcXVBl3CsRX0-NY0CZ2hkQDAxzmBGQbCPYsw"
                alt="Table Setting Detail"
                className="w-full h-full object-cover rounded"
              />
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
