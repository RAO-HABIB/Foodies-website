import React from "react";
import Link from "next/link";
import Container from "@/components/ui/Container";
import { FEATURED_DISHES } from "@/lib/data";

export default function FeaturedDishes() {
  return (
    <section className="py-24 md:py-32 border-t border-outline-variant/30 bg-surface">
      <Container>
        <div className="flex justify-between items-end mb-12">
          <div>
            <span className="font-label-caps text-label-caps text-on-surface-variant uppercase tracking-[2px] block mb-2">
              Culinary Highlights
            </span>
            <h3 className="font-headline-lg-mobile md:font-headline-lg text-headline-lg-mobile md:text-headline-lg text-on-surface">
              Featured Dishes
            </h3>
          </div>
          <Link
            href="/menu"
            className="font-label-caps text-label-caps text-on-surface hover:text-secondary transition-colors uppercase border-b border-on-surface pb-1 hidden sm:block tracking-widest"
          >
            View Full Menu
          </Link>
        </div>

        {/* 3-Column Dish Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
          {FEATURED_DISHES.map((dish) => (
            <article key={dish.id} className="flex flex-col group cursor-pointer">
              <div className="w-full aspect-[4/5] overflow-hidden rounded bg-surface-container-high mb-4">
                {dish.image && (
                  <img
                    src={dish.image}
                    alt={dish.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                  />
                )}
              </div>
              <div className="flex justify-between items-baseline mb-2">
                <h4 className="font-body-md text-body-md font-medium text-on-surface">
                  {dish.name}
                </h4>
                <span className="font-price-display text-price-display text-on-surface font-semibold">
                  {dish.price}
                </span>
              </div>
              <p className="font-body-sm text-body-sm text-on-surface-variant leading-relaxed">
                {dish.description}
              </p>
            </article>
          ))}
        </div>

        {/* Mobile View Full Menu Button */}
        <div className="mt-10 flex justify-center sm:hidden">
          <Link
            href="/menu"
            className="border border-outline text-on-surface px-7 py-3.5 rounded font-label-caps text-label-caps uppercase w-full text-center tracking-widest hover:bg-surface-container transition-colors"
          >
            View Full Menu
          </Link>
        </div>
      </Container>
    </section>
  );
}
