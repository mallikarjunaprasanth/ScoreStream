import React from "react";
import {
  HiOutlineMagnifyingGlass,
  HiOutlineBell,
  HiOutlineEnvelope,
  HiOutlineHeart,
  HiOutlineBars3,
  HiOutlineChevronDown,
} from "react-icons/hi2";
import { Avatar } from "../common/Avatar";
import { navLinks } from "../../data/dummyData";

export const Header = ({
  onMenuClick,
  activeNavId,
  onNavChange,
}) => {
  return (
    <header
      data-testid="top-header"
      className="sticky top-0 z-30 flex min-w-0 items-center gap-2 px-3 py-2.5 sm:gap-3 sm:px-4 md:gap-4 md:px-6 md:py-3 bg-card border-b border-border"
    >
      <button
        type="button"
        data-testid="menu-btn"
        onClick={onMenuClick}
        className="md:hidden h-10 w-10 shrink-0 flex items-center justify-center rounded-xl bg-primary text-primary-foreground"
        aria-label="Open menu"
      >
        <HiOutlineBars3 className="h-5 w-5" />
      </button>

      <nav
        aria-label="Primary"
        className="hidden min-w-0 max-w-[46vw] flex-1 items-center gap-0.5 overflow-x-auto overscroll-x-contain whitespace-nowrap py-1 [scrollbar-width:thin] md:flex lg:max-w-none lg:flex-none lg:gap-1 lg:overflow-visible lg:whitespace-normal lg:py-0"
      >
        {navLinks.map((link) => {
          const isActive = activeNavId === link.id;
          return (
            <button
              key={link.id}
              type="button"
              onClick={() => onNavChange(link.id)}
              data-testid={`nav-${link.id}`}
              className={`relative shrink-0 rounded-full px-3 py-2 text-sm font-semibold transition-colors lg:px-4 ${
                isActive
                  ? "text-foreground"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              {link.label}
              {isActive && (
                <span className="absolute -top-1.5 left-1/2 hidden h-[3px] w-8 -translate-x-1/2 rounded-full bg-primary md:block" />
              )}
            </button>
          );
        })}
      </nav>

      <div className="min-w-0 flex-1 md:max-w-xl md:flex-none lg:mx-auto lg:max-w-xl">
        <label className="relative block">
          <span className="sr-only">Search</span>
          <HiOutlineMagnifyingGlass className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground sm:left-4" />
          <input
            data-testid="search-input"
            type="search"
            enterKeyHint="search"
            placeholder="Search…"
            className="w-full rounded-full border border-border bg-secondary py-2 pl-9 pr-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary/40 placeholder:text-muted-foreground sm:py-2.5 sm:pl-10 sm:pr-4"
          />
        </label>
      </div>

      <div className="flex shrink-0 items-center gap-1 sm:gap-2">
        <IconBtn testId="header-bell" badge>
          <HiOutlineBell className="h-5 w-5" />
        </IconBtn>
        <IconBtn testId="header-mail">
          <HiOutlineEnvelope className="h-5 w-5" />
        </IconBtn>
        <IconBtn testId="header-fav">
          <HiOutlineHeart className="h-5 w-5" />
        </IconBtn>

        <div className="hidden items-center gap-2 border-l border-border pl-2 sm:flex md:pl-3 md:ml-0">
          <Avatar
            src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=120&q=80"
            alt="Jane Doe"
            size={36}
            ring
          />
          <span className="hidden text-sm font-semibold md:inline">Jane Doe</span>
          <HiOutlineChevronDown className="hidden h-4 w-4 text-muted-foreground md:inline" />
        </div>
      </div>
    </header>
  );
};

const IconBtn = ({ children, badge = false, testId, onClick, title }) => (
  <button
    type="button"
    data-testid={testId}
    onClick={onClick}
    title={title}
    className="relative flex h-9 w-9 items-center justify-center rounded-full text-muted-foreground hover:bg-secondary hover:text-foreground sm:h-10 sm:w-10"
  >
    {children}
    {badge && (
      <span className="absolute top-1.5 right-1.5 h-2 w-2 rounded-full bg-primary sm:top-2 sm:right-2" />
    )}
  </button>
);
