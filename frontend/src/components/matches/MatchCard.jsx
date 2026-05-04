import React from "react";
import { HiOutlineClock, HiOutlineMapPin, HiHeart } from "react-icons/hi2";
import { Avatar } from "../common/Avatar";

/**
 * Reusable MatchCard
 * Props: match { home, away, time, location, favorite, featured }
 *        variant: 'row' | 'compact'
 */
export const MatchCard = ({ match, variant = "row", onView = () => {} }) => {
  const { home, away, time, location, favorite, featured, countryFlagUrl } = match;

  if (variant === "compact") {
    return (
      <div
        data-testid={`match-compact-${match.id}`}
        className="rounded-2xl border border-border bg-card p-3 hover:border-primary/40 transition-colors"
      >
        <div className="flex items-center justify-between gap-3">
          <TeamCol team={home} align="left" />
          <div className="flex flex-col items-center gap-1">
            <span className="text-xs font-bold uppercase tracking-wide text-muted-foreground">VS</span>
            <span className="text-sm font-semibold">{time}</span>
          </div>
          <TeamCol team={away} align="right" />
        </div>
        <div className="mt-2 flex items-center justify-center gap-1 text-sm text-muted-foreground">
          <HiOutlineMapPin className="h-3.5 w-3.5 shrink-0" />
          {location}
        </div>
      </div>
    );
  }

  const shell =
    "rounded-2xl border transition-all duration-300 " +
    (featured
      ? "bg-primary border-primary text-primary-foreground shadow-lg shadow-primary/25 dark:bg-card dark:border-2 dark:border-primary dark:text-card-foreground dark:shadow-none"
      : "bg-card border-border hover:border-primary/40 hover:bg-secondary/40");

  const metaIcon = (Icon, extra) => (
    <Icon
      className={`h-4 w-4 shrink-0 ${
        featured
          ? `text-primary-foreground/75 dark:text-muted-foreground ${extra || ""}`
          : `text-muted-foreground ${extra || ""}`
      }`}
    />
  );

  const metaText = featured
    ? "text-primary-foreground/90 dark:text-muted-foreground"
    : "text-foreground/80";

  return (
    <div data-testid={`match-row-${match.id}`} className={`group ${shell}`}>
      {/* — Mobile / &lt;sm: stacked so names and actions are not crushed — */}
      <div className="flex flex-col gap-3 p-3 sm:hidden">
        <div className="flex items-center gap-2.5 min-w-0">
          <TeamMini team={home} featured={featured} stacked />
        </div>
        <div className="flex justify-center">
          <span
            className={`rounded-full px-3 py-0.5 text-xs font-bold uppercase tracking-wide ${
              featured
                ? "bg-black/10 text-primary-foreground dark:bg-secondary dark:text-muted-foreground"
                : "bg-secondary text-muted-foreground"
            }`}
          >
            VS
          </span>
        </div>
        <div className="flex items-center gap-2.5 min-w-0">
          <TeamMini team={away} featured={featured} stacked />
        </div>

        <div
          className={`flex flex-wrap items-center justify-between gap-x-4 gap-y-2 border-t pt-3 text-sm ${metaText} ${
            featured ? "border-white/20 dark:border-border" : "border-border"
          }`}
        >
          <span className="inline-flex min-w-0 items-center gap-2">
            {metaIcon(HiOutlineClock)}
            <span className="font-medium tabular-nums">{time}</span>
          </span>
          <span className="inline-flex min-w-0 max-w-[min(100%,12rem)] items-center gap-1.5">
            {metaIcon(HiOutlineMapPin)}
            {countryFlagUrl ? (
              <img
                src={countryFlagUrl}
                alt=""
                className={`h-4 w-4 shrink-0 rounded-full object-cover ring-1 ${
                  featured ? "ring-white/35 dark:ring-border" : "ring-border"
                }`}
                loading="lazy"
              />
            ) : null}
            <span className="min-w-0 break-words font-medium">{location}</span>
          </span>
        </div>

        <div className="flex items-center justify-end gap-3 pt-0.5">
          <button
            type="button"
            data-testid={`fav-${match.id}-stack`}
            className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full transition-colors ${
              favorite
                ? "text-red-500"
                : featured
                  ? "text-primary-foreground/80 hover:text-red-400 dark:text-muted-foreground dark:hover:text-red-500"
                  : "text-muted-foreground hover:text-red-500"
            }`}
            aria-label="favorite"
          >
            <HiHeart className="h-5 w-5" />
          </button>
          <button
            type="button"
            data-testid={`view-${match.id}-stack`}
            onClick={() => onView(match)}
            className={`inline-flex items-center gap-1 text-sm font-semibold transition-colors ${
              featured
                ? "text-primary-foreground hover:underline dark:text-foreground dark:hover:text-primary"
                : "text-foreground hover:text-primary"
            }`}
          >
            View Details
            <span className="transition-transform group-hover:translate-x-0.5">→</span>
          </button>
        </div>
      </div>

      {/* — sm+: horizontal grid — */}
      <div className="hidden sm:grid sm:grid-cols-12 sm:items-center sm:gap-3 sm:px-4 sm:py-2.5">
        <div className="col-span-12 sm:col-span-5 lg:col-span-4 flex min-w-0 items-center gap-2 sm:gap-3">
          <TeamMini team={home} featured={featured} />
          <div className="flex shrink-0 flex-col items-center px-0.5">
            <span
              className={`h-5 w-px ${featured ? "bg-white/35 dark:bg-border" : "bg-border"}`}
            />
            <span
              className={`py-0.5 text-xs font-bold uppercase tracking-wide ${
                featured
                  ? "text-primary-foreground/85 dark:text-muted-foreground"
                  : "text-muted-foreground"
              }`}
            >
              VS
            </span>
            <span
              className={`h-5 w-px ${featured ? "bg-white/35 dark:bg-border" : "bg-border"}`}
            />
          </div>
          <TeamMini team={away} featured={featured} />
        </div>

        <div
          className={`col-span-12 sm:col-span-2 flex min-w-0 items-center gap-2 text-sm sm:col-start-auto ${
            featured
              ? "text-primary-foreground/90 dark:text-muted-foreground"
              : "text-foreground/80"
          }`}
        >
          {metaIcon(HiOutlineClock)}
          <span className="tabular-nums">{time}</span>
        </div>

        <div
          className={`col-span-12 sm:col-span-3 lg:col-span-4 flex min-w-0 items-center gap-1.5 text-sm ${
            featured
              ? "text-primary-foreground/90 dark:text-muted-foreground"
              : "text-foreground/80"
          }`}
        >
          {metaIcon(HiOutlineMapPin)}
          {countryFlagUrl ? (
            <img
              src={countryFlagUrl}
              alt=""
              className={`h-4 w-4 shrink-0 rounded-full object-cover ring-1 ${
                featured ? "ring-white/35 dark:ring-border" : "ring-border"
              }`}
              loading="lazy"
            />
          ) : null}
          <span className="min-w-0 truncate" title={location}>
            {location}
          </span>
        </div>

        <div className="col-span-12 flex shrink-0 items-center justify-end gap-2 sm:col-span-2">
          <button
            type="button"
            data-testid={`fav-${match.id}`}
            className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-colors ${
              favorite
                ? "text-red-500"
                : featured
                  ? "text-primary-foreground/70 hover:text-red-400 dark:text-muted-foreground dark:hover:text-red-500"
                  : "text-muted-foreground hover:text-red-500"
            }`}
            aria-label="favorite"
          >
            <HiHeart className="h-4 w-4" />
          </button>
          <button
            type="button"
            data-testid={`view-${match.id}`}
            onClick={() => onView(match)}
            className={`inline-flex items-center gap-1 whitespace-nowrap text-sm font-semibold transition-colors ${
              featured
                ? "text-primary-foreground hover:text-white dark:text-foreground dark:hover:text-primary"
                : "text-foreground hover:text-primary"
            }`}
          >
            View Details
            <span className="transition-transform group-hover:translate-x-1">→</span>
          </button>
        </div>
      </div>
    </div>
  );
};

const TeamMini = ({ team, featured = false, stacked = false }) => (
  <div
    className={
      stacked
        ? "flex min-w-0 w-full items-center gap-2.5"
        : "flex min-w-0 flex-1 items-center gap-2 sm:gap-2.5"
    }
  >
    <Avatar
      src={team.logo}
      alt={team.name}
      size={stacked ? 40 : 36}
      className="shrink-0"
    />
    <span
      className={`min-w-0 text-sm font-semibold ${
        stacked ? "break-words leading-snug" : "truncate"
      } ${featured ? "text-primary-foreground dark:text-foreground" : ""}`}
    >
      {team.name}
    </span>
  </div>
);

const TeamCol = ({ team }) => (
  <div className="flex min-w-0 flex-col items-center gap-1.5">
    <Avatar src={team.logo} alt={team.name} size={44} />
    <span className="max-w-[96px] truncate text-sm font-medium">{team.name}</span>
  </div>
);
