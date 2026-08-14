import React from "react";

interface ContainerProps {
  children: React.ReactNode;
  className?: string;
  as?: React.ElementType;
}

export default function Container({
  children,
  className = "",
  as: Component = "div",
}: ContainerProps) {
  return (
    <Component
      className={`max-w-[1440px] mx-auto px-5 md:px-16 w-full ${className}`}
    >
      {children}
    </Component>
  );
}
