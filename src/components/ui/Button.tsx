import React from "react";
import Link from "next/link";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "outline" | "text" | "light" | "brass";
  size?: "sm" | "md" | "lg";
  href?: string;
  children: React.ReactNode;
  className?: string;
}

export default function Button({
  variant = "primary",
  size = "md",
  href,
  children,
  className = "",
  ...props
}: ButtonProps) {
  const baseStyles =
    "inline-flex items-center justify-center font-label-caps text-label-caps uppercase tracking-widest transition-all duration-300 rounded cursor-pointer select-none";

  const sizeStyles = {
    sm: "px-5 py-2.5 text-[11px]",
    md: "px-7 py-3.5 text-[12px]",
    lg: "px-9 py-4 text-[13px]",
  };

  const variantStyles = {
    primary:
      "bg-primary-container text-on-primary hover:opacity-85 active:scale-[0.98]",
    secondary:
      "bg-surface text-primary border border-outline hover:bg-surface-variant active:scale-[0.98]",
    outline:
      "bg-transparent text-on-surface border border-outline hover:border-primary hover:bg-surface-container active:scale-[0.98]",
    text: "bg-transparent text-on-surface hover:text-secondary border-b border-on-surface pb-1 rounded-none px-0 py-0",
    light:
      "bg-surface text-primary hover:bg-surface-variant hover:opacity-95 active:scale-[0.98]",
    brass:
      "bg-brass text-charcoal hover:opacity-90 active:scale-[0.98] font-medium",
  };

  const combinedClass = `${baseStyles} ${sizeStyles[size]} ${variantStyles[variant]} ${className}`;

  if (href) {
    return (
      <Link href={href} className={combinedClass}>
        {children}
      </Link>
    );
  }

  return (
    <button className={combinedClass} {...props}>
      {children}
    </button>
  );
}
