import React from "react";
import { TableRow } from "./TableRow";

/**
 * Reusable Table component
 * Props:
 *  - columns: [{ key, label, align?, render?(row) }]
 *  - data: array of row objects
 *  - rowKey: (row, idx) => unique key
 *  - onRowClick?: (row) => void
 *  - dense?: boolean
 *  - className?: string
 */
export const Table = ({
  columns = [],
  data = [],
  rowKey = (_, i) => i,
  onRowClick,
  dense = false,
  className = "",
}) => {
  return (
    <div className={`w-full overflow-x-auto rounded-xl ${className}`}>
      <table className="w-full text-left border-separate border-spacing-y-0.5">
        <thead>
          <tr className="text-xs uppercase tracking-wider text-muted-foreground">
            {columns.map((col) => (
              <th
                key={col.key}
                className={`px-2.5 ${dense ? "py-1.5" : "py-2.5"} font-semibold ${
                  col.align === "right"
                    ? "text-right"
                    : col.align === "center"
                    ? "text-center"
                    : "text-left"
                }`}
              >
                {col.label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {data.map((row, idx) => (
            <TableRow
              key={rowKey(row, idx)}
              row={row}
              columns={columns}
              dense={dense}
              onClick={onRowClick ? () => onRowClick(row) : undefined}
              testId={`table-row-${idx}`}
            />
          ))}
        </tbody>
      </table>
    </div>
  );
};
