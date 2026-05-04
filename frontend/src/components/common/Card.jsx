import React from "react";

export const Card = ({ children, className = "", as = "div", ...rest }) => {
  const Tag = as;
  return (
    <Tag
      className={`bg-card text-card-foreground border border-border rounded-2xl transition-all duration-300 ${className}`}
      {...rest}
    >
      {children}
    </Tag>
  );
};

export const CardHeader = ({ children, className = "" }) => (
  <div className={`flex items-center justify-between px-5 pt-5 pb-3 ${className}`}>
    {children}
  </div>
);

export const CardBody = ({ children, className = "" }) => (
  <div className={`px-5 pb-5 ${className}`}>{children}</div>
);

export const CardTitle = ({ children, className = "" }) => (
  <h3 className={`text-base font-bold tracking-tight ${className}`}>
    {children}
  </h3>
);
