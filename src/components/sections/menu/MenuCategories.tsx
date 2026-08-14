"use client";

import React, { useState } from "react";
import Container from "@/components/ui/Container";
import { FULL_MENU_ITEMS, MenuItem } from "@/lib/data";

type Category = "starters" | "mains" | "desserts" | "drinks";

const CATEGORIES: { key: Category; label: string }[] = [
  { key: "starters", label: "Starters" },
  { key: "mains", label: "Mains" },
  { key: "desserts", label: "Desserts" },
  { key: "drinks", label: "Drinks" },
];

export default function MenuCategories() {
  const [activeCategory, setActiveCategory] = useState<Category>("starters");

  const filteredItems = FULL_MENU_ITEMS.filter(
    (item) => item.category === activeCategory
  );

  return (
    <section className="pb-24 md:pb-32 bg-surface">
      <Container>
        {/* Category Tabs */}
        <div className="flex flex-wrap justify-center gap-x-8 md:gap-x-12 gap-y-4 mb-16 font-label-caps text-label-caps uppercase tracking-widest text-on-surface-variant border-b border-outline-variant/20 pb-4 max-w-2xl mx-auto">
          {CATEGORIES.map((cat) => (
            <button
              key={cat.key}
              onClick={() => setActiveCategory(cat.key)}
              className={`relative pb-2 transition-colors duration-300 cursor-pointer ${
                activeCategory === cat.key
                  ? "text-primary font-semibold after:absolute after:bottom-[-1px] after:left-0 after:w-full after:h-[2px] after:bg-primary"
                  : "hover:text-primary"
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Menu Grid (2 Columns with Dotted Leaders) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-16 lg:gap-x-24 gap-y-10 md:gap-y-14 max-w-5xl mx-auto">
          {filteredItems.map((item: MenuItem) => (
            <article key={item.id} className="flex flex-col group">
              <div className="flex items-baseline justify-between mb-1.5">
                <h3 className="font-body-md text-body-md font-medium text-on-surface group-hover:text-secondary transition-colors duration-300">
                  {item.name}
                </h3>
                <div className="menu-leader" />
                <span className="font-price-display text-price-display text-on-surface font-semibold">
                  {item.price}
                </span>
              </div>
              <p className="font-body-sm text-body-sm text-on-surface-variant leading-relaxed">
                {item.description}
              </p>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
