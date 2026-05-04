import React from "react";

const variants = {
  primary:
    "bg-primary text-primary-foreground hover:opacity-90 shadow-lg shadow-primary/25",
  outline:
    "border border-border text-foreground hover:bg-secondary",
  ghost: "text-foreground hover:bg-secondary",
  white:
    "bg-white text-primary hover:bg-white/95 shadow-md",
};

const sizes = {
  sm: "px-3 py-1.5 text-sm rounded-full",
  md: "px-5 py-2.5 text-sm rounded-full",
  lg: "px-7 py-3 text-base rounded-full",
};

export const Button = ({
  children,
  variant = "primary",
  size = "md",
  className = "",
  iconRight,
  iconLeft,
  ...rest
}) => {
  return (
    <button
      className={`inline-flex items-center justify-center gap-2 font-semibold transition-all duration-200 active:scale-[0.97] focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 focus:ring-offset-background ${variants[variant]} ${sizes[size]} ${className}`.trim()}
      {...rest}
    >
      {iconLeft}
      {children}
      {iconRight}
    </button>
  );
};
