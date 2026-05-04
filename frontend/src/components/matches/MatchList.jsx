import React, { useState } from "react";
import { MatchCard } from "./MatchCard";
import { HiOutlineChevronDown } from "react-icons/hi2";
import { filterOptions } from "../../data/dummyData";

export const MatchList = ({ matches = [], title = "Latest Matches" }) => {
  const [sport, setSport] = useState(filterOptions.sport[0]);
  const [region, setRegion] = useState(filterOptions.region[0]);

  return (
    <section data-testid="match-list" className="rise-in -mx-1 px-1 sm:mx-0 sm:px-0">
      <div className="mb-3 flex flex-col gap-3">
        <div className="flex items-start justify-between gap-3 pr-0.5">
          <h2 className="min-w-0 text-base font-bold tracking-tight">{title}</h2>
          <button
            type="button"
            data-testid="view-all"
            className="shrink-0 pl-2 text-sm font-semibold hover:text-primary"
          >
            View All
          </button>
        </div>

        <div className="flex min-w-0 flex-wrap items-center gap-x-2 gap-y-2 text-sm">
          <span className="shrink-0 text-muted-foreground">Filter :</span>
          <FilterPill
            value={sport}
            options={filterOptions.sport}
            onChange={setSport}
            testId="filter-sport"
          />
          <FilterPill
            value={region}
            options={filterOptions.region}
            onChange={setRegion}
            testId="filter-region"
          />
        </div>
      </div>

      <div className="flex flex-col gap-2">
        {matches.map((m, i) => (
          <div key={m.id} className="rise-in" style={{ animationDelay: `${i * 60}ms` }}>
            <MatchCard match={m} />
          </div>
        ))}
      </div>
    </section>
  );
};

const FilterPill = ({ value, options, onChange, testId }) => {
  const [open, setOpen] = useState(false);
  return (
    <div className="relative min-w-0">
      <button
        type="button"
        data-testid={testId}
        onClick={() => setOpen((o) => !o)}
        className="inline-flex max-w-full items-center gap-1 rounded-full border border-primary bg-card px-2.5 py-1.5 text-xs font-semibold text-foreground hover:bg-primary/10 sm:gap-1.5 sm:px-3 sm:text-sm"
      >
        <span className="truncate">{value}</span>
        <HiOutlineChevronDown className="h-3.5 w-3.5 shrink-0" />
      </button>
      {open && (
        <div className="absolute left-0 right-auto z-20 mt-2 w-max min-w-[9rem] max-w-[min(100vw-2rem,16rem)] rounded-xl border border-border bg-popover py-1.5 shadow-xl sm:right-0 sm:left-auto">
          {options.map((opt) => (
            <button
              key={opt}
              type="button"
              onClick={() => {
                onChange(opt);
                setOpen(false);
              }}
              data-testid={`${testId}-${opt}`}
              className={`block w-full px-3 py-1.5 text-left text-sm hover:bg-secondary ${
                opt === value ? "font-semibold text-primary" : ""
              }`}
            >
              {opt}
            </button>
          ))}
        </div>
      )}
    </div>
  );
};
