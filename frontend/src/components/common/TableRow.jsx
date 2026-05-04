import React from "react";

export const TableRow = ({ row, columns, dense = false, onClick, testId }) => {
  return (
    <tr
      onClick={onClick}
      data-testid={testId}
      className={`group bg-secondary/40 hover:bg-primary/10 transition-colors duration-200 ${
        onClick ? "cursor-pointer" : ""
      }`}
    >
      {columns.map((col, ci) => {
        const value = col.render ? col.render(row) : row[col.key];
        return (
          <td
            key={col.key}
            className={`px-2.5 ${dense ? "py-1.5" : "py-2.5"} text-sm text-foreground ${
              col.align === "right"
                ? "text-right"
                : col.align === "center"
                ? "text-center"
                : "text-left"
            } ${ci === 0 ? "rounded-l-xl" : ""} ${
              ci === columns.length - 1 ? "rounded-r-xl" : ""
            }`}
          >
            {value}
          </td>
        );
      })}
    </tr>
  );
};
