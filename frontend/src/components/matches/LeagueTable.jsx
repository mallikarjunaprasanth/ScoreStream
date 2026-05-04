import React from "react";
import { Table } from "../common/Table";
import { Avatar } from "../common/Avatar";
import { HiOutlineChevronRight } from "react-icons/hi2";

/**
 * LeagueTable — uses the reusable Table component
 * Props:
 *  - league: string
 *  - country: string
 *  - flag: string (emoji, or https URL shown as a small round flag image)
 *  - rows: [{ team, D, L, Ga, Gd, Pts }]
 */
const FlagOrEmoji = ({ value }) => {
  if (typeof value === "string" && value.startsWith("http")) {
    return (
      <img
        src={value}
        alt=""
        className="h-5 w-5 shrink-0 rounded-full object-cover ring-1 ring-border shadow-sm"
        loading="lazy"
        decoding="async"
      />
    );
  }
  return <span className="text-base leading-none">{value}</span>;
};

export const LeagueTable = ({ league, country, flag = "🏴", rows = [] }) => {
  const columns = [
    {
      key: "team",
      label: "Team",
      render: (row) => (
        <div className="flex items-center gap-2 min-w-0">
          <Avatar src={row.team.logo} alt={row.team.name} size={22} />
          <span className="text-sm font-medium truncate">{row.team.name}</span>
        </div>
      ),
    },
    { key: "D", label: "D", align: "center" },
    { key: "L", label: "L", align: "center" },
    { key: "Ga", label: "Ga", align: "center" },
    { key: "Gd", label: "Gd", align: "center" },
    {
      key: "Pts",
      label: "Pts",
      align: "center",
      render: (row) => (
        <span className="text-sm font-bold text-foreground">{row.Pts}</span>
      ),
    },
  ];

  return (
    <div data-testid={`league-table-${league}`} className="rounded-2xl border border-border bg-card p-3">
      <button className="w-full flex items-center justify-between mb-2 group">
        <div className="flex items-center gap-2 min-w-0">
          <FlagOrEmoji value={flag} />
          <span className="text-base font-bold tracking-tight">{league}</span>
          <span className="text-xs text-muted-foreground">{country}</span>
        </div>
        <HiOutlineChevronRight className="h-4 w-4 text-muted-foreground group-hover:text-primary group-hover:translate-x-0.5 transition-all" />
      </button>

      <Table
        columns={columns}
        data={rows}
        rowKey={(r, i) => `${league}-${i}`}
        dense
      />
    </div>
  );
};
