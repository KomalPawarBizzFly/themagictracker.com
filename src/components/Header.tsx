"use client";

import React, { useState, useEffect, useRef, useCallback } from "react";
import Link from "next/link";
import Image from "next/image";
import { ChevronDown, Menu, X, Search, ArrowRight } from "lucide-react";
import { NAV_ITEMS } from "@/data/site";
import { SearchModal } from "./SearchModal";
import { ThemeToggle } from "./ThemeToggle";

/* Desktop navigation appears at xl (1280px). Below that the hamburger drawer
   is used, because the full nav plus the action cluster does not fit. */
const DESKTOP_QUERY = "(min-width: 1280px)";

const focusRing =
  "outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg-main)]";

const pillBase = `items-center justify-center gap-1.5 rounded-full font-semibold whitespace-nowrap transition-[background-color,border-color,color,box-shadow,translate] duration-200 motion-reduce:transition-none ${focusRing}`;

/* Shared pill styles, driven by theme tokens so light and dark stay in step. */
const pillPrimary = `${pillBase} bg-[var(--acc-fill)] text-[var(--acc-fill-fg)] hover:bg-[var(--acc-fill-hover)] hover:shadow-md hover:-translate-y-0.5 motion-reduce:hover:translate-y-0`;

const pillSecondary = `${pillBase} border border-[var(--border-subtle)] bg-[var(--bg-card)] text-[var(--text-primary)] hover:bg-[var(--bg-muted)] hover:border-[var(--border-strong)] hover:shadow-md hover:-translate-y-0.5 motion-reduce:hover:translate-y-0`;

const navLink = `inline-flex items-center gap-1 px-2.5 py-2 rounded-full text-[15px] font-medium whitespace-nowrap transition-colors motion-reduce:transition-none ${focusRing}`;

/* Hover background comes from the sliding pill, not each link. */
const navIdle = "text-[var(--text-secondary)] hover:text-[var(--text-primary)]";

/* Mega menus stay open briefly after the pointer leaves, so diagonal moves
   toward a panel don't close it. */
const CLOSE_DELAY_MS = 140;

const iconButton = `items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-card)] text-[var(--text-primary)] hover:bg-[var(--bg-muted)] hover:border-[var(--border-strong)] transition-colors motion-reduce:transition-none shrink-0 ${focusRing}`;

export function Header() {
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [compact, setCompact] = useState(false);
  const [pill, setPill] = useState<{ left: number; width: number; visible: boolean }>({ left: 0, width: 0, visible: false });
  const navRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLElement>(null);
  const closeTimer = useRef<number | undefined>(undefined);

  useEffect(() => {
    // Hysteresis: compact after 48px, expand again only near the very top,
    // so the bar never flickers around a single threshold.
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 12);
      setCompact((c) => (c ? y > 8 : y > 48));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const openNow = useCallback((id: string | null) => {
    window.clearTimeout(closeTimer.current);
    setOpenMenu(id);
  }, []);

  const closeSoon = useCallback(() => {
    window.clearTimeout(closeTimer.current);
    closeTimer.current = window.setTimeout(() => setOpenMenu(null), CLOSE_DELAY_MS);
  }, []);

  useEffect(() => () => window.clearTimeout(closeTimer.current), []);

  // Click or tap outside the header closes an open menu.
  useEffect(() => {
    if (!openMenu) return;
    const onDown = (e: MouseEvent) => {
      if (!headerRef.current?.contains(e.target as Node)) setOpenMenu(null);
    };
    document.addEventListener("mousedown", onDown);
    return () => document.removeEventListener("mousedown", onDown);
  }, [openMenu]);

  /** Slide the highlight pill under a nav item (hover or keyboard focus). */
  const movePill = (el: HTMLElement | null) => {
    const nav = navRef.current;
    if (!el || !nav) return;
    const a = el.getBoundingClientRect();
    const n = nav.getBoundingClientRect();
    setPill({ left: a.left - n.left, width: a.width, visible: true });
  };
  const pillHandlers = {
    onMouseEnter: (e: React.MouseEvent<HTMLElement>) => movePill(e.currentTarget),
    onFocus: (e: React.FocusEvent<HTMLElement>) => movePill(e.currentTarget),
  };

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const isTyping =
        target &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.tagName === "SELECT" ||
          target.isContentEditable);

      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setSearchOpen(true);
      } else if (!isTyping && e.key === "/") {
        e.preventDefault();
        setSearchOpen(true);
      } else if (e.key === "Escape") {
        setOpenMenu(null);
        setMobileOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  // Close the drawer if the viewport grows into desktop layout.
  useEffect(() => {
    const mq = window.matchMedia(DESKTOP_QUERY);
    const onChange = () => {
      if (mq.matches) setMobileOpen(false);
    };
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  // Stop the page behind the open drawer from scrolling.
  useEffect(() => {
    if (!mobileOpen) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, [mobileOpen]);

  return (
    <>
      {/* The header keeps a constant 64px footprint: when compact, the bar
          shrinks to 56px and a transparent strip fills the rest, so page
          content never shifts. Only the bar itself takes pointer events. */}
      <header
        ref={headerRef}
        data-site-header=""
        className="pointer-events-none sticky top-0 z-40 w-full"
        onMouseEnter={() => window.clearTimeout(closeTimer.current)}
        onMouseLeave={closeSoon}
      >
        <div
          className={`pointer-events-auto border-b border-[var(--border-subtle)] bg-[var(--bg-header)] transition-[box-shadow,backdrop-filter] duration-200 motion-reduce:transition-none ${
            scrolled ? "backdrop-blur-md shadow-[var(--shadow-header)]" : "backdrop-blur-sm"
          }`}
        >
        <div
          className={`container-x flex items-center justify-between gap-2 sm:gap-3 transition-[height] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
            compact ? "h-14" : "h-16"
          }`}
        >
          {/* Brand */}
          <Link
            href="/"
            className={`flex min-h-11 items-center gap-1.5 min-[375px]:gap-2 shrink-0 min-w-0 rounded-lg group whitespace-nowrap ${focusRing}`}
            aria-label="The Magic Tracker Home"
          >
            <Image
              src="/logo.svg"
              alt="The Magic Tracker logo"
              width={38}
              height={28}
              className="h-6 min-[375px]:h-7 w-auto transition-transform duration-200 group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:scale-100"
              priority
            />
            <span className="font-display text-[15px] min-[375px]:text-base sm:text-lg font-extrabold tracking-tight text-[var(--brand-ink)]">
              The Magic Tracker
            </span>
          </Link>

          {/* Desktop Nav (≥1280px) */}
          <nav
            ref={navRef}
            className="relative hidden xl:flex items-center gap-0.5 min-w-0"
            aria-label="Primary navigation"
            onMouseLeave={() => setPill((p) => ({ ...p, visible: false }))}
            onBlur={(e) => {
              if (!e.currentTarget.contains(e.relatedTarget as Node)) setPill((p) => ({ ...p, visible: false }));
            }}
          >
            <span
              aria-hidden="true"
              className={`pointer-events-none absolute inset-y-0 my-auto h-9 rounded-full bg-[var(--bg-muted)] transition-[left,width,opacity] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
                pill.visible ? "opacity-100" : "opacity-0"
              }`}
              style={{ left: pill.left, width: pill.width }}
            />
            <Link
              href="/"
              className={`${navLink} ${navIdle} relative`}
              {...pillHandlers}
              onMouseEnter={(e) => {
                pillHandlers.onMouseEnter(e);
                openNow(null);
              }}
            >
              Home
            </Link>
            {NAV_ITEMS.map((item, index) => {
              const isOpen = openMenu === item.id;
              // Later menus open toward the left so the panel stays on screen.
              const alignRight = index >= NAV_ITEMS.length - 2;
              return (
                <div
                  key={item.id}
                  className="relative"
                  onMouseEnter={() => openNow(item.id)}
                >
                  <button
                    type="button"
                    onClick={() => openNow(isOpen ? null : item.id)}
                    aria-expanded={isOpen}
                    aria-controls={`mega-${item.id}`}
                    {...pillHandlers}
                    className={`relative ${navLink} ${
                      isOpen
                        ? "text-[var(--accent-deep)] bg-[var(--accent-soft)]"
                        : navIdle
                    }`}
                  >
                    {item.label}
                    <ChevronDown
                      className={`w-3.5 h-3.5 transition-transform duration-150 motion-reduce:transition-none ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>

                  {/* Always mounted so it can animate out; invisible panels
                      are skipped by keyboard and screen readers. */}
                  <div
                    id={`mega-${item.id}`}
                    data-open={isOpen}
                    className={`mega-panel absolute ${alignRight ? "right-0 origin-top-right" : "left-0 origin-top-left"} top-full pt-2 w-[min(620px,calc(100vw-2rem))] z-50 ${
                      isOpen ? "visible" : "invisible pointer-events-none"
                    }`}
                  >
                      <div className="mega-surface bg-[var(--bg-card-elevated)] border border-[var(--border-subtle)] rounded-2xl shadow-[var(--shadow-elevated)] p-5 grid grid-cols-2 gap-6">
                        {item.columns.map((col) => (
                          <div key={col.heading} className="flex flex-col">
                            <p className="text-[11px] font-semibold uppercase tracking-wider text-[var(--text-muted)] mb-2.5 px-2">
                              {col.heading}
                            </p>
                            <ul className="space-y-1 flex-1">
                              {col.links.map((link, linkIndex) => (
                                <li
                                  key={link.href}
                                  className="mega-link"
                                  style={{ "--i": linkIndex } as React.CSSProperties}
                                >
                                  <Link
                                    href={link.href}
                                    tabIndex={isOpen ? undefined : -1}
                                    onClick={() => setOpenMenu(null)}
                                    className={`block px-2.5 py-2 rounded-lg hover:bg-[var(--bg-muted)] transition-colors motion-reduce:transition-none group ${focusRing}`}
                                  >
                                    <div className="text-sm font-semibold text-[var(--text-primary)] group-hover:text-[var(--accent-deep)] transition-colors motion-reduce:transition-none">
                                      {link.label}
                                    </div>
                                    {link.desc && (
                                      <div className="text-xs text-[var(--text-muted)] line-clamp-1 mt-0.5">
                                        {link.desc}
                                      </div>
                                    )}
                                  </Link>
                                </li>
                              ))}
                            </ul>
                            <Link
                              href={col.hubHref}
                              tabIndex={isOpen ? undefined : -1}
                              onClick={() => setOpenMenu(null)}
                              className={`mt-3 pt-2.5 border-t border-[var(--border-subtle)] px-2 text-xs font-semibold text-[var(--accent-deep)] hover:text-[var(--accent)] inline-flex items-center gap-1 rounded-sm ${focusRing}`}
                            >
                              {col.hubLabel}
                              <ArrowRight className="w-3.5 h-3.5" />
                            </Link>
                          </div>
                        ))}
                      </div>
                  </div>
                </div>
              );
            })}

            <Link
              href="/pricing"
              className={`${navLink} ${navIdle} relative`}
              {...pillHandlers}
              onMouseEnter={(e) => {
                pillHandlers.onMouseEnter(e);
                openNow(null);
              }}
            >
              Pricing
            </Link>
          </nav>

          {/* Right actions */}
          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0 whitespace-nowrap">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="Search all 300 pages"
              className={`${iconButton} inline-flex size-10 md:size-auto md:h-9 md:gap-1.5 md:px-3 md:border-[var(--accent)]/45 text-[0.92rem] font-medium md:text-[var(--text-secondary)]`}
            >
              <Search className="w-4 h-4 md:w-3.5 md:h-3.5 text-[var(--accent)]" />
              <span className="hidden md:inline">Search</span>
              <kbd className="hidden lg:max-xl:inline-flex min-[1440px]:inline-flex items-center justify-center w-5 h-5 text-[11px] font-mono bg-[var(--bg-muted)] border border-[var(--border-subtle)] rounded-full text-[var(--text-muted)]">
                /
              </kbd>
            </button>

            <ThemeToggle className="hidden sm:inline-flex size-9" />

            <Link
              href="/contact"
              className={`hidden min-[1440px]:inline-flex items-center px-2.5 py-2 rounded-full text-[0.92rem] font-medium ${navIdle} transition-colors motion-reduce:transition-none ${focusRing}`}
            >
              Contact
            </Link>

            <Link href="/login" className={`${pillSecondary} hidden md:inline-flex h-9 px-3.5 text-[14.5px]`}>
              Sign in
            </Link>

            <Link href="/signup" className={`${pillPrimary} hidden sm:inline-flex h-9 px-3.5 text-[14.5px] group`}>
              Get started
              <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5 motion-reduce:transition-none motion-reduce:group-hover:translate-x-0" />
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation"
              className={`${iconButton} inline-flex xl:hidden size-10 min-[375px]:size-11 rounded-xl`}
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        </div>

        {/* Mobile / tablet drawer (<1280px) */}
        {mobileOpen && (
          <div
            id="mobile-navigation"
            className="pointer-events-auto animate-slide-down xl:hidden border-b border-[var(--border-subtle)] bg-[var(--bg-card)] max-h-[calc(100dvh-4rem)] overflow-y-auto overscroll-contain"
          >
            <nav aria-label="Mobile navigation" className="container-x py-3 sm:py-5">
              <div className="grid gap-2 md:grid-cols-2 md:gap-x-8">
                {NAV_ITEMS.map((item) => (
                  <div
                    key={item.id}
                    className="border-b border-[var(--border-subtle)] pb-3 md:border-b-0"
                  >
                    <Link
                      href={item.href}
                      onClick={() => setMobileOpen(false)}
                      className={`flex items-center justify-between min-h-12 px-3 rounded-xl font-display font-bold text-base text-[var(--text-primary)] hover:bg-[var(--bg-muted)] transition-colors motion-reduce:transition-none ${focusRing}`}
                    >
                      {item.label}
                      <ArrowRight className="w-4 h-4 text-[var(--accent)]" />
                    </Link>
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-1 lg:grid-cols-2 gap-x-2">
                      {item.columns
                        .flatMap((c) => c.links)
                        .map((link) => (
                          <Link
                            key={link.href}
                            href={link.href}
                            onClick={() => setMobileOpen(false)}
                            className={`flex items-center min-h-11 px-3 rounded-lg text-[15px] text-[var(--text-secondary)] hover:text-[var(--accent-deep)] hover:bg-[var(--bg-muted)] transition-colors motion-reduce:transition-none ${focusRing}`}
                          >
                            {link.label}
                          </Link>
                        ))}
                      {/* The same section indexes the desktop menu links to. */}
                      {item.columns
                        .filter((col) => col.hubHref !== item.href)
                        .map((col) => (
                          <Link
                            key={col.hubHref}
                            href={col.hubHref}
                            onClick={() => setMobileOpen(false)}
                            className={`flex items-center gap-1 min-h-11 px-3 rounded-lg text-[15px] font-semibold text-[var(--accent-deep)] hover:bg-[var(--bg-muted)] transition-colors motion-reduce:transition-none ${focusRing}`}
                          >
                            {col.hubLabel}
                            <ArrowRight className="w-4 h-4 shrink-0" />
                          </Link>
                        ))}
                    </div>
                  </div>
                ))}
              </div>

              {/* Theme toggle lives here on phones, where the bar has no room. */}
              <div className="sm:hidden flex items-center justify-between min-h-12 px-3 mt-2 rounded-xl bg-[var(--bg-muted)]">
                <span className="text-[15px] font-medium text-[var(--text-primary)]">Appearance</span>
                <ThemeToggle className="inline-flex size-11" />
              </div>

              <div className="grid grid-cols-1 min-[420px]:grid-cols-3 gap-2 pt-4">
                <Link
                  href="/pricing"
                  onClick={() => setMobileOpen(false)}
                  className={`${pillSecondary} flex min-h-12 px-4 text-[15px]`}
                >
                  Pricing
                </Link>
                <Link
                  href="/login"
                  onClick={() => setMobileOpen(false)}
                  className={`${pillSecondary} flex min-h-12 px-4 text-[15px]`}
                >
                  Sign in
                </Link>
                <Link
                  href="/signup"
                  onClick={() => setMobileOpen(false)}
                  className={`${pillPrimary} flex min-h-12 px-4 text-[15px]`}
                >
                  Get started
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </nav>
          </div>
        )}
        {/* Fills the 8px the compact bar gives up, keeping layout stable. */}
        <div
          aria-hidden="true"
          className={`transition-[height] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${compact ? "h-2" : "h-0"}`}
        />
      </header>

      <SearchModal open={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  );
}
