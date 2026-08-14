import React from "react";

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center" | "right";
  className?: string;
  theme?: "light" | "dark";
}

export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = "center",
  className = "",
  theme = "light",
}: SectionHeadingProps) {
  const alignClass = {
    left: "text-left items-start",
    center: "text-center items-center mx-auto",
    right: "text-right items-end ml-auto",
  }[align];

  const textColor = theme === "dark" ? "text-surface-bright" : "text-on-surface";
  const eyebrowColor =
    theme === "dark" ? "text-outline-variant" : "text-on-surface-variant";
  const descColor =
    theme === "dark" ? "text-outline-variant" : "text-on-surface-variant";

  return (
    <div className={`flex flex-col max-w-3xl mb-12 md:mb-16 ${alignClass} ${className}`}>
      {eyebrow && (
        <span
          className={`font-label-caps text-label-caps uppercase tracking-[2.5px] mb-3 block ${eyebrowColor}`}
        >
          {eyebrow}
        </span>
      )}
      <h2
        className={`font-headline-lg-mobile md:font-headline-lg text-headline-lg-mobile md:text-headline-lg tracking-tight ${textColor}`}
      >
        {title}
      </h2>
      {description && (
        <p className={`font-body-md text-body-md mt-4 leading-relaxed ${descColor}`}>
          {description}
        </p>
      )}
    </div>
  );
}
