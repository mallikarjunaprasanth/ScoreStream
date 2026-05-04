import React, { useEffect, useMemo, useState } from "react";
import {
  HiOutlineSquares2X2,
  HiOutlineUsers,
  HiOutlineChartBar,
  HiOutlinePlus,
  HiOutlineSun,
  HiOutlineMoon,
  HiOutlineBars3,
  HiOutlineEllipsisHorizontal,
  HiOutlineXMark,
} from "react-icons/hi2";
import {
  GiSoccerBall,
  GiAmericanFootballBall,
  GiShuttlecock,
  GiPingPongBat,
  GiCricketBat,
  GiTennisBall,
  GiBasketballBall,
} from "react-icons/gi";
import {
  appBranding,
  navLinks,
  sidebarSports,
  sidebarSportsInitialVisible,
} from "../../data/dummyData";
import { useTheme } from "../../context/ThemeContext";

const iconMap = {
  grid: HiOutlineSquares2X2,
  users: HiOutlineUsers,
  chart: HiOutlineChartBar,
  football: GiSoccerBall,
  rugby: GiAmericanFootballBall,
  badminton: GiShuttlecock,
  tabletennis: GiPingPongBat,
  cricket: GiCricketBat,
  tennis: GiTennisBall,
  basketball: GiBasketballBall,
};

export const Sidebar = ({
  activeId = "football",
  onSelect = () => {},
  mobileOpen = false,
  onMobileClose = () => {},
  activeNavId = "live",
  onNavSelect = () => {},
}) => {
  const { theme, toggle } = useTheme();
  const [labelsOpen, setLabelsOpen] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);

  const initialN = Math.min(
    sidebarSportsInitialVisible,
    sidebarSports.length,
  );
  const primaryItems = useMemo(
    () => sidebarSports.slice(0, initialN),
    [initialN],
  );
  const overflowItems = useMemo(
    () => sidebarSports.slice(initialN),
    [initialN],
  );
  const hasOverflow = overflowItems.length > 0;

  useEffect(() => {
    const inOverflow = sidebarSports
      .slice(initialN)
      .some((i) => i.id === activeId);
    if (inOverflow) {
      setMoreOpen(true);
    }
  }, [activeId, initialN]);

  useEffect(() => {
    if (mobileOpen) {
      setLabelsOpen(true);
      document.body.style.overflow = "hidden";
      return () => {
        document.body.style.overflow = "";
      };
    }
  }, [mobileOpen]);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKey = (e) => {
      if (e.key === "Escape") onMobileClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [mobileOpen, onMobileClose]);

  const collapseToIcons = () => setLabelsOpen(false);

  const rail =
    "hidden md:flex shrink-0 flex-col bg-[hsl(var(--sidebar))] border-r border-border sticky top-0 h-screen min-h-0 transition-[width] duration-200 ease-out";
  const wide = labelsOpen ? "w-[232px]" : "w-[72px]";

  const handleSportSelect = (id) => {
    onSelect(id);
    onMobileClose();
  };

  const renderSportButton = (item, { mobile = false } = {}) => {
    const Icon = iconMap[item.icon];
    const isActive = item.id === activeId;
    const showLabels = mobile || labelsOpen;
    const baseBtn =
      "relative rounded-xl transition-all duration-200 text-left w-full " +
      (isActive
        ? "text-primary bg-secondary/60"
        : "text-muted-foreground hover:text-foreground hover:bg-secondary");

    if (!showLabels) {
      return (
        <button
          key={item.id}
          type="button"
          onClick={() => handleSportSelect(item.id)}
          data-testid={`sidebar-${item.id}`}
          title={item.label}
          className={`${baseBtn} h-11 w-11 shrink-0 flex items-center justify-center mx-auto`}
        >
          {isActive && (
            <span className="absolute left-0 top-1/2 -translate-y-1/2 h-6 w-1 rounded-r-full bg-primary" />
          )}
          <Icon className="h-5 w-5 shrink-0" />
        </button>
      );
    }

    return (
      <button
        key={item.id}
        type="button"
        onClick={() => handleSportSelect(item.id)}
        data-testid={`sidebar-${item.id}${mobile ? "-mobile" : ""}`}
        title={item.label}
        className={`${baseBtn} flex items-center gap-3 px-3 py-2.5 min-h-[44px]`}
      >
        {isActive && (
          <span className="absolute left-0 top-1/2 -translate-y-1/2 h-6 w-1 rounded-r-full bg-primary" />
        )}
        <Icon className="h-5 w-5 shrink-0" />
        <span className="text-sm font-semibold truncate flex-1 min-w-0 text-left">
          {item.label}
        </span>
      </button>
    );
  };

  const renderSportsNav = (mobile = false) => (
    <nav
      className={`scrollbar-sidebar flex-1 min-h-0 overflow-y-auto overflow-x-hidden px-2 py-2 flex flex-col gap-1 ${
        labelsOpen || mobile ? "" : "items-center"
      }`}
    >
      {labelsOpen || mobile ? (
        <>
          {primaryItems.map((item) => renderSportButton(item, { mobile }))}
          {hasOverflow && (
            <button
              type="button"
              data-testid={mobile ? "sidebar-show-more-mobile" : "sidebar-show-more"}
              onClick={() => setMoreOpen((v) => !v)}
              title={moreOpen ? "Show fewer sports" : "Show more sports"}
              className={`flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold transition-colors shrink-0 w-full ${
                moreOpen
                  ? "bg-secondary text-foreground"
                  : "text-muted-foreground hover:text-foreground hover:bg-secondary"
              }`}
            >
              {moreOpen ? (
                <HiOutlineSquares2X2 className="h-5 w-5 shrink-0" />
              ) : (
                <HiOutlineEllipsisHorizontal className="h-5 w-5 shrink-0" />
              )}
              <span className="truncate">{moreOpen ? "Show less" : "More"}</span>
            </button>
          )}
          {hasOverflow && moreOpen && (
            <div className="flex flex-col gap-1 border-t border-border/60 pt-2 mt-0.5">
              {overflowItems.map((item) => renderSportButton(item, { mobile }))}
            </div>
          )}
        </>
      ) : (
        <>
          {primaryItems.map((item) => renderSportButton(item, { mobile }))}
          {hasOverflow && (
            <button
              type="button"
              data-testid="sidebar-show-more-collapsed"
              onClick={() => setMoreOpen((v) => !v)}
              title={moreOpen ? "Hide extra sports" : "Show more sports"}
              className={`relative h-11 w-11 shrink-0 mx-auto flex items-center justify-center rounded-xl transition-colors ${
                moreOpen
                  ? "text-foreground bg-secondary"
                  : "text-muted-foreground hover:text-foreground hover:bg-secondary"
              }`}
            >
              {moreOpen ? (
                <HiOutlineSquares2X2 className="h-5 w-5 shrink-0" aria-hidden />
              ) : (
                <HiOutlineEllipsisHorizontal className="h-5 w-5 shrink-0" aria-hidden />
              )}
            </button>
          )}
          {hasOverflow && moreOpen && (
            <div className="flex flex-col gap-1 items-center w-full pt-1 border-t border-border/60 mt-0.5">
              {overflowItems.map((item) => renderSportButton(item, { mobile }))}
            </div>
          )}
        </>
      )}
    </nav>
  );

  const renderFooter = () => (
    <div className="shrink-0 flex flex-col items-center gap-2 px-2 pb-4 pt-2 border-t border-border/80 bg-[hsl(var(--sidebar))]">
      <button
        type="button"
        onClick={toggle}
        data-testid="theme-toggle-sidebar"
        title={theme === "dark" ? "Light mode" : "Dark mode"}
        className="h-11 w-11 flex items-center justify-center rounded-xl text-muted-foreground hover:text-foreground hover:bg-secondary transition-colors"
      >
        {theme === "dark" ? (
          <HiOutlineSun className="h-5 w-5 text-primary" />
        ) : (
          <HiOutlineMoon className="h-5 w-5 " />
        )}
      </button>

      <button
        type="button"
        data-testid="sidebar-add"
        className="h-11 w-11 flex items-center justify-center rounded-full bg-primary text-primary-foreground shadow-lg shadow-primary/30 hover:scale-105 transition-transform"
      >
        <HiOutlinePlus className="h-5 w-5" />
      </button>
    </div>
  );

  return (
    <>
      {/* Desktop rail */}
      <aside data-testid="sidebar" className={`${rail} ${wide}`}>
        <div className="shrink-0 flex flex-col items-center gap-2 px-2 pt-3 pb-2 border-b border-border">
          <button
            type="button"
            data-testid="sidebar-brand"
            onClick={labelsOpen ? collapseToIcons : () => setLabelsOpen(true)}
            title={labelsOpen ? appBranding.name : "Expand sidebar"}
            className={`flex items-center justify-center rounded-xl transition-colors hover:bg-secondary/80 ${
              labelsOpen
                ? "w-full max-w-[200px] min-h-[44px] px-2 py-1.5"
                : "h-11 w-11 shrink-0"
            }`}
          >
            {labelsOpen ? (
              <span className="text-primary font-bold text-lg font-sans select-none text-center w-full">
                {appBranding.name}
              </span>
            ) : (
              <HiOutlineBars3 className="h-5 w-5 shrink-0" aria-hidden />
            )}
          </button>
        </div>

        {renderSportsNav(false)}
        {renderFooter()}
      </aside>

      {/* Mobile drawer + backdrop */}
      <div
        className={`md:hidden fixed inset-0 z-50 flex ${
          mobileOpen ? "pointer-events-auto" : "pointer-events-none"
        }`}
        aria-hidden={!mobileOpen}
      >
        <button
          type="button"
          className={`absolute inset-0 bg-black/60 transition-opacity duration-200 ${
            mobileOpen ? "opacity-100" : "opacity-0"
          }`}
          onClick={onMobileClose}
          tabIndex={mobileOpen ? 0 : -1}
          aria-label="Close menu"
        />
        <aside
          role="dialog"
          aria-modal="true"
          aria-label="Main menu"
          data-testid="sidebar-mobile"
          className={`relative z-10 flex h-full w-[min(300px,88vw)] max-w-[320px] flex-col bg-[hsl(var(--sidebar))] border-r border-border shadow-2xl transition-transform duration-200 ease-out ${
            mobileOpen ? "translate-x-0" : "-translate-x-full"
          }`}
        >
          <div className="shrink-0 flex items-center justify-between gap-2 border-b border-border px-3 py-3">
            <span className="text-primary font-bold text-base font-sans truncate">
              {appBranding.name}
            </span>
            <button
              type="button"
              data-testid="sidebar-mobile-close"
              onClick={onMobileClose}
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-muted-foreground hover:bg-secondary hover:text-foreground"
              aria-label="Close menu"
            >
              <HiOutlineXMark className="h-6 w-6" />
            </button>
          </div>

          <div className="shrink-0 border-b border-border px-3 py-3">
            <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
              Menu
            </p>
            <div className="flex flex-col gap-0.5">
              {navLinks.map((link) => {
                const isActive = link.id === activeNavId;
                return (
                  <button
                    key={link.id}
                    type="button"
                    data-testid={`mobile-nav-${link.id}`}
                    onClick={() => {
                      onNavSelect(link.id);
                      onMobileClose();
                    }}
                    className={`rounded-xl px-3 py-2.5 text-left text-sm font-semibold transition-colors ${
                      isActive
                        ? "bg-secondary text-foreground"
                        : "text-muted-foreground hover:bg-secondary hover:text-foreground"
                    }`}
                  >
                    {link.label}
                  </button>
                );
              })}
            </div>
          </div>

          <p className="shrink-0 px-3 pt-3 pb-1 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
            Sports
          </p>
          {renderSportsNav(true)}
          {renderFooter()}
        </aside>
      </div>
    </>
  );
};
