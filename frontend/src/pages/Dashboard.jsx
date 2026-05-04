import React, { useState } from "react";
import { Sidebar } from "../components/layout/Sidebar";
import { Header } from "../components/layout/Header";
import { MatchList } from "../components/matches/MatchList";
import { LeagueTable } from "../components/matches/LeagueTable";
import { Card } from "../components/common/Card";
import { Badge } from "../components/common/Badge";
import { Button } from "../components/common/Button";
import { Avatar } from "../components/common/Avatar";
import {
  HiOutlineArrowLeft,
  HiOutlineArrowRight,
  HiOutlineClock,
  HiOutlineMapPin,
  HiArrowRight,
} from "react-icons/hi2";
import { GiSoccerBall } from "react-icons/gi";
import {
  liveMatch,
  heroMatch,
  latestMatches,
  premierLeagueTableProps,
  laLigaTableProps,
  trendingMatch,
  navLinks,
} from "../data/dummyData";

export default function Dashboard() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSportId, setActiveSportId] = useState("football");
  const [activeNavId, setActiveNavId] = useState(
    () => navLinks.find((l) => l.active)?.id || "live",
  );

  return (
    <div className="min-h-screen bg-background text-foreground flex">
      <Sidebar
        activeId={activeSportId}
        onSelect={setActiveSportId}
        mobileOpen={mobileMenuOpen}
        onMobileClose={() => setMobileMenuOpen(false)}
        activeNavId={activeNavId}
        onNavSelect={setActiveNavId}
      />

      <div className="flex-1 min-w-0 flex flex-col min-h-0">
        <Header
          onMenuClick={() => setMobileMenuOpen(true)}
          activeNavId={activeNavId}
          onNavChange={setActiveNavId}
        />

        <main className="flex-1 p-4 md:p-6 grid grid-cols-12 gap-4">
          {/* LEFT COLUMN — live matches + standings + trending */}
          <aside className="col-span-12 xl:col-span-4 flex flex-col gap-4 order-2 xl:order-1">
            <LiveMatchCard match={liveMatch} />
            <LeagueTable {...premierLeagueTableProps} />
            <LeagueTable {...laLigaTableProps} />
            <TrendingNow match={trendingMatch} />
          </aside>

          {/* RIGHT COLUMN — hero + match list */}
          <section className="col-span-12 xl:col-span-8 flex flex-col gap-4 order-1 xl:order-2">
            <HeroBanner match={heroMatch} />
            <MatchList matches={latestMatches} title="Latest Matches" />
          </section>
        </main>
      </div>
    </div>
  );
}

/* ----------------- LIVE MATCH CARD ----------------- */
const LiveMatchCard = ({ match }) => (
  <Card className="p-3.5 rise-in">
    <div className="flex items-center justify-between mb-2">
      <h3 className="text-base font-bold tracking-tight">Live Matches</h3>
      <div className="flex items-center gap-1">
        <button data-testid="live-prev" className="h-7 w-7 flex items-center justify-center rounded-full hover:bg-secondary text-muted-foreground hover:text-foreground transition-colors">
          <HiOutlineArrowLeft className="h-3.5 w-3.5" />
        </button>
        <button data-testid="live-next" className="h-7 w-7 flex items-center justify-center rounded-full hover:bg-secondary text-primary transition-colors">
          <HiOutlineArrowRight className="h-3.5 w-3.5" />
        </button>
      </div>
    </div>

    <div className="rounded-xl border border-border bg-secondary/30 p-3">
      <div className="grid grid-cols-3 items-center gap-1.5">
        <div className="flex flex-col items-center gap-1">
          <Avatar src={match.home.logo} alt={match.home.name} size={40} />
          <span className="text-sm font-semibold leading-tight text-center">{match.home.name}</span>
        </div>
        <div className="flex flex-col items-center">
          <Badge tone="neutral" className="mb-1 px-2 py-0.5 inline-flex items-center gap-1">
            {match.leagueFlagUrl ? (
              <img
                src={match.leagueFlagUrl}
                alt=""
                className="h-3 w-3 rounded-full object-cover ring-1 ring-border shrink-0"
                loading="lazy"
              />
            ) : null}
            {match.league}
          </Badge>
          <div className="text-xl font-bold tracking-tight leading-none tabular-nums">
            {match.homeScore} : {match.awayScore}
          </div>
          <div className="mt-0.5 inline-flex items-center gap-1 text-xs font-semibold text-red-500">
            <span className="relative flex h-1.5 w-1.5">
              <span className="absolute inline-flex h-full w-full rounded-full bg-red-500 opacity-75 live-dot" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-red-500" />
            </span>
            {match.minute}
          </div>
        </div>
        <div className="flex flex-col items-center gap-1">
          <Avatar src={match.away.logo} alt={match.away.name} size={40} />
          <span className="text-sm font-semibold leading-tight text-center">{match.away.name}</span>
        </div>
      </div>

      <div className="mt-2.5 grid grid-cols-3 gap-1.5">
        {match.odds.map((o) => (
          <button
            key={o.label}
            data-testid={`odd-${o.label}`}
            className="rounded-lg border border-border bg-card py-1.5 text-sm font-semibold hover:border-primary hover:text-primary transition-colors"
          >
            {o.value}
          </button>
        ))}
      </div>
    </div>
  </Card>
);

/* Large faint ball + rings — light: on yellow; dark: subtle on navy hero */
const HeroBannerArt = () => (
  <div
    className="pointer-events-none hidden md:block absolute inset-y-0 left-0 w-[min(100%,420px)] overflow-hidden z-[2]"
    aria-hidden
  >
    <GiSoccerBall className="absolute -bottom-[8%] -left-[12%] h-[115%] max-h-[260px] w-auto text-white/[0.13] dark:text-white/[0.06] drop-shadow-none" />
    <div className="absolute bottom-[12%] left-[18%] h-[72%] w-[72%] rounded-full border-[3px] border-white/[0.08] dark:border-white/[0.05]" />
    <div className="absolute bottom-[22%] left-[28%] h-[48%] w-[48%] rounded-full border-2 border-dashed border-white/[0.06] dark:border-white/[0.04]" />
  </div>
);

/* ----------------- HERO BANNER ----------------- */
const HeroBanner = ({ match }) => (
  <div
    data-testid="hero-banner"
    className="hero-stripes relative overflow-hidden rounded-2xl md:rounded-3xl border border-white/20 dark:border-border min-h-[200px] md:min-h-[220px] rise-in shadow-xl shadow-black/10 dark:shadow-xl dark:shadow-black/40"
    style={{
      background:
        "linear-gradient(135deg, hsl(var(--hero-from)) 0%, hsl(var(--hero-to)) 100%)",
    }}
  >
    {/* Light mode only: warm yellow highlight panels on the right */}
    <div className="absolute -right-[10%] top-1/2 z-[1] h-[155%] w-[min(58%,520px)] -translate-y-1/2 rounded-l-[min(200px,40vw)] bg-[hsl(48_100%_96%/0.18)] dark:hidden" />
    <div className="absolute -right-[18%] top-1/2 z-0 h-[130%] w-[48%] -translate-y-1/2 rounded-l-[180px] bg-white/10 dark:hidden" />
    {/* Dark mode: subtle depth curve (still navy, no yellow) */}
    <div className="hidden dark:block absolute -right-[12%] top-1/2 z-[1] h-[150%] w-[min(52%,480px)] -translate-y-1/2 rounded-l-[min(200px,40vw)] bg-black/20" />
    <div className="hidden dark:block absolute -right-[20%] top-1/2 z-0 h-[125%] w-[45%] -translate-y-1/2 rounded-l-[180px] bg-black/12" />

    <HeroBannerArt />

    <div className="relative z-10 grid grid-cols-12 gap-3 md:gap-4 p-4 md:p-5 h-full min-h-[200px] md:min-h-[220px]">
      {/* Narrow spacer — artwork bleeds from left; names use wider middle column */}
      <div className="hidden md:block md:col-span-1 shrink-0" />

      {/* Center: extended headline + meta */}
      <div className="col-span-12 md:col-span-8 flex flex-col justify-center min-w-0 md:col-start-2">
        <h2 className="mb-2 w-full min-w-0 text-xl sm:text-2xl md:text-3xl lg:text-4xl font-extrabold leading-[1.08] tracking-tight text-white dark:text-foreground flex flex-wrap items-baseline gap-x-2 sm:gap-x-3 gap-y-0.5">
          <span className="break-words">{match.home.name.toUpperCase()}</span>
          <span
            className="text-white/50 dark:text-muted-foreground font-semibold shrink-0 select-none text-[0.95em] sm:text-[1em]"
            aria-hidden
          >
            /
          </span>
          <span className="break-words">{match.away.name.toUpperCase()}</span>
        </h2>

        <div className="flex items-center gap-2 mb-1.5">
          <Avatar src={match.home.logo} alt="" size={24} />
          <span className="text-white/85 dark:text-muted-foreground font-semibold text-sm">VS</span>
          <Avatar src={match.away.logo} alt="" size={24} />
        </div>

        <div className="flex flex-wrap items-center gap-x-3 gap-y-0.5 text-sm text-white/90 dark:text-muted-foreground">
          <span className="inline-flex items-center gap-1.5">
            <HiOutlineClock className="h-4 w-4 shrink-0 opacity-90 dark:opacity-80" />
            {match.time}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <HiOutlineMapPin className="h-4 w-4 shrink-0 opacity-90 dark:opacity-80" />
            {match.countryFlagUrl ? (
              <img
                src={match.countryFlagUrl}
                alt=""
                className="h-4 w-4 rounded-full object-cover ring-1 ring-white/30 dark:ring-border shrink-0"
                loading="lazy"
              />
            ) : null}
            {match.location}
          </span>
        </div>
      </div>

      {/* Right: promo */}
      <div className="col-span-12 md:col-span-3 md:col-start-10 flex flex-col justify-center items-start md:items-end gap-2 text-left md:text-right">
        <div className="text-white dark:text-foreground drop-shadow-sm dark:drop-shadow-none">
          <div className="text-xs font-medium uppercase tracking-wider text-white/80 dark:text-muted-foreground">
            Up To
          </div>
          <div className="text-2xl md:text-3xl font-extrabold leading-none mt-0.5">
            {match.promo.amount}
          </div>
          <div className="text-xs font-medium text-white/90 dark:text-muted-foreground mt-0.5">
            {match.promo.title}
          </div>
        </div>
        <Button
          variant="white"
          size="sm"
          iconRight={
            <HiArrowRight className="h-4 w-4 dark:text-slate-900" />
          }
          className="dark:bg-white dark:text-slate-900 dark:hover:bg-white/90 dark:shadow-md"
          data-testid="hero-cta"
        >
          Join Now
        </Button>
      </div>
    </div>
  </div>
);

/* ----------------- TRENDING NOW ----------------- */
const TrendingNow = ({ match }) => (
  <Card className="p-3.5 rise-in">
    <div className="flex items-center justify-between mb-2">
      <h3 className="text-base font-bold tracking-tight">Trending Now</h3>
      <div className="flex items-center gap-1">
        <button data-testid="trending-prev" className="h-7 w-7 flex items-center justify-center rounded-full hover:bg-secondary text-muted-foreground transition-colors">
          <HiOutlineArrowLeft className="h-3.5 w-3.5" />
        </button>
        <button data-testid="trending-next" className="h-7 w-7 flex items-center justify-center rounded-full hover:bg-secondary text-primary transition-colors">
          <HiOutlineArrowRight className="h-3.5 w-3.5" />
        </button>
      </div>
    </div>

    <div className="rounded-xl border border-border bg-secondary/30 p-3 grid grid-cols-3 items-center gap-1.5">
      <div className="flex flex-col items-center gap-1">
        <Avatar src={match.home.logo} alt={match.home.name} size={38} />
        <span className="text-sm font-semibold leading-tight text-center">{match.home.name}</span>
      </div>
      <div className="flex flex-col items-center">
        <Badge tone="neutral" className="mb-1 px-2 py-0.5 inline-flex items-center gap-1">
          {match.leagueFlagUrl ? (
            <img
              src={match.leagueFlagUrl}
              alt=""
              className="h-3 w-3 rounded-full object-cover ring-1 ring-border shrink-0"
              loading="lazy"
            />
          ) : null}
          {match.league}
        </Badge>
        <div className="text-xl font-bold leading-none tabular-nums">
          {match.homeScore} : {match.awayScore}
        </div>
        <div className="mt-0.5 inline-flex items-center gap-1 text-xs font-semibold text-red-500">
          <span className="relative flex h-1.5 w-1.5">
            <span className="absolute inline-flex h-full w-full rounded-full bg-red-500 opacity-75 live-dot" />
            <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-red-500" />
          </span>
          {match.minute}
        </div>
      </div>
      <div className="flex flex-col items-center gap-1">
        <Avatar src={match.away.logo} alt={match.away.name} size={38} />
        <span className="text-sm font-semibold leading-tight text-center">{match.away.name}</span>
      </div>
    </div>
  </Card>
);
