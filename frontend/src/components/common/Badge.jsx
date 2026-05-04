import React from "react";

const tones = {
  default: "bg-secondary text-secondary-foreground",
  primary: "bg-primary/15 text-primary",
  success: "bg-emerald-500/15 text-emerald-500",
  live: "bg-red-500/15 text-red-500",
  neutral: "bg-muted text-muted-foreground",
  outline: "border border-border text-foreground",
};

export const Badge = ({
  children,
  tone = "default",
  className = "",
  dot = false,
  ...rest
}) => {
  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold uppercase tracking-wide ${tones[tone]} ${className}`}
      {...rest}
    >
      {dot && (
        <span className="relative inline-flex h-1.5 w-1.5">
          <span className="absolute inline-flex h-full w-full rounded-full bg-current opacity-75 live-dot"></span>
          <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-current"></span>
        </span>
      )}
      {children}
    </span>
  );
};
