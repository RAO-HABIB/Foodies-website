"use client";

import React, { useState } from "react";
import { X } from "lucide-react";
import Container from "@/components/ui/Container";
import { GALLERY_ITEMS, GalleryItem } from "@/lib/data";

type FilterType = "all" | "interior" | "dishes" | "ingredients" | "events";

const FILTERS: { key: FilterType; label: string }[] = [
  { key: "all", label: "All" },
  { key: "interior", label: "Interior" },
  { key: "dishes", label: "Dishes" },
  { key: "ingredients", label: "Ingredients" },
  { key: "events", label: "Events" },
];

export default function GalleryView() {
  const [activeFilter, setActiveFilter] = useState<FilterType>("all");
  const [selectedImage, setSelectedImage] = useState<GalleryItem | null>(null);

  const filteredItems = GALLERY_ITEMS.filter((item) =>
    activeFilter === "all" ? true : item.category === activeFilter
  );

  return (
    <section className="pb-24 md:pb-32 bg-surface">
      {/* Category Filters */}
      <Container className="mb-10">
        <div className="flex flex-wrap gap-3 justify-center md:justify-start">
          {FILTERS.map((f) => (
            <button
              key={f.key}
              onClick={() => setActiveFilter(f.key)}
              className={`px-6 py-2 rounded-full font-label-caps text-label-caps uppercase tracking-widest transition-all duration-300 cursor-pointer ${
                activeFilter === f.key
                  ? "bg-outline-variant text-on-surface font-semibold shadow-sm"
                  : "bg-surface-container-high text-on-surface-variant hover:bg-outline-variant/60"
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>
      </Container>

      {/* Gallery Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-1.5 w-full max-w-[1600px] mx-auto px-1.5">
        {filteredItems.map((item) => (
          <div
            key={item.id}
            onClick={() => setSelectedImage(item)}
            className={`relative h-[360px] md:h-[420px] w-full overflow-hidden cursor-pointer group bg-surface-container-high ${
              item.span || ""
            }`}
          >
            <img
              src={item.image}
              alt={item.alt}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
              <div>
                <p className="font-label-caps text-label-caps text-surface-bright uppercase tracking-widest mb-1">
                  {item.title}
                </p>
                <p className="font-body-sm text-[12px] text-surface-bright/70 line-clamp-1">
                  {item.alt}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Lightbox Modal */}
      {selectedImage && (
        <div
          onClick={() => setSelectedImage(null)}
          className="fixed inset-0 z-[100] bg-charcoal/95 backdrop-blur-md flex items-center justify-center p-4 md:p-8 animate-fadeIn cursor-zoom-out"
        >
          <button
            onClick={() => setSelectedImage(null)}
            className="absolute top-6 right-6 text-surface-bright/80 hover:text-surface-bright transition-colors p-2 cursor-pointer"
            aria-label="Close Lightbox"
          >
            <X size={32} />
          </button>
          <div
            onClick={(e) => e.stopPropagation()}
            className="max-w-[90vw] max-h-[85vh] flex flex-col items-center cursor-default"
          >
            <img
              src={selectedImage.image}
              alt={selectedImage.alt}
              className="max-w-full max-h-[75vh] object-contain rounded shadow-2xl"
            />
            <div className="text-center mt-4 text-surface-bright">
              <h3 className="font-label-caps text-label-caps uppercase tracking-widest text-base">
                {selectedImage.title}
              </h3>
              <p className="font-body-sm text-surface-bright/70 text-sm mt-1 max-w-lg">
                {selectedImage.alt}
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
