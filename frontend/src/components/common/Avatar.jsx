import React from "react";

export const Avatar = ({ src, alt = "", size = 36, className = "", ring = false }) => {
  return (
    <div
      className={`relative inline-flex items-center justify-center overflow-hidden rounded-full bg-secondary ${ring ? "ring-2 ring-primary/40 ring-offset-2 ring-offset-background" : ""} ${className}`}
      style={{ width: size, height: size, minWidth: size }}
    >
      {src ? (
        <img
          src={src}
          alt={alt}
          className="h-full w-full object-cover"
          loading="lazy"
        />
      ) : (
        <span className="text-xs font-bold text-muted-foreground">
          {alt?.slice(0, 2).toUpperCase()}
        </span>
      )}
    </div>
  );
};
