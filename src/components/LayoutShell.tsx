"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { Header } from "./Header";
import { Footer } from "./Footer";
import { ThemeToggle } from "./ThemeToggle";
import { CurrencyProvider } from "./CurrencyProvider";
import { ScrollExtras } from "./ScrollExtras";
import { SITE_CONFIG } from "@/data/site";

const AUTH_ROUTES = new Set([
  "/signup",
  "/signup/create",
  "/signup/check-email",
  "/signup/success",
  "/login",
  "/login/another-way",
  "/forgot-password",
]);

/* Full-screen split auth pages bring their own chrome (back link, copyright); the master Footer is for public pages only. */
const FULLSCREEN_ROUTES = new Set(["/login", "/register", "/signed-out", "/signup/create"]);

export function LayoutShell({ children }: { children: React.ReactNode }) {
  return (
    <CurrencyProvider>
      <ShellContent>{children}</ShellContent>
    </CurrencyProvider>
  );
}

function ShellContent({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isAuthPage = pathname ? AUTH_ROUTES.has(pathname) : false;

  if (pathname && FULLSCREEN_ROUTES.has(pathname)) {
    return <>{children}</>;
  }

  if (isAuthPage) {
    const backHref = pathname === "/signup/create" ? "/signup" : "/";
    const backLabel = pathname === "/signup/create" ? "Back to plans" : "Back to home";

    return (
      <>
        <header
          data-site-header=""
          className="w-full bg-[var(--bg-header)] backdrop-blur-sm border-b border-[var(--border-subtle)]"
        >
          <div className="container-x h-16 flex items-center justify-between gap-2 sm:gap-4">
            <Link
              href="/"
              className="flex min-h-11 items-center gap-1.5 min-[375px]:gap-2 shrink-0 min-w-0 rounded-lg group whitespace-nowrap outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg-main)]"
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
                {SITE_CONFIG.name}
              </span>
            </Link>

            <div className="flex items-center gap-1.5 sm:gap-3 shrink-0">
              <ThemeToggle className="inline-flex size-9" />
              <Link
                href={backHref}
                aria-label={backLabel}
                className="inline-flex items-center gap-1.5 min-h-11 px-2 rounded-full text-sm font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors motion-reduce:transition-none whitespace-nowrap outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
              >
                <ArrowLeft className="w-4 h-4" />
                <span className="hidden min-[400px]:inline">{backLabel}</span>
              </Link>
            </div>
          </div>
        </header>

        <main className="flex-1 bg-[var(--bg-section)]/60">{children}</main>

        <footer className="bg-[var(--bg-section)]/60 border-t border-[var(--border-subtle)]/60 py-6">
          <div className="container-x flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[var(--text-muted)]">
            <p>© {new Date().getFullYear()} {SITE_CONFIG.name}. All rights reserved.</p>
            <div className="flex flex-wrap items-center gap-4">
              <Link href="/privacy" className="tap hover:text-[var(--text-primary)]">Privacy Policy</Link>
              <Link href="/terms" className="tap hover:text-[var(--text-primary)]">Terms of Service</Link>
              <Link href="/cookies" className="tap hover:text-[var(--text-primary)]">Cookie Policy</Link>
              <Link href="/contact" className="tap hover:text-[var(--text-primary)]">Contact</Link>
            </div>
          </div>
        </footer>
      </>
    );
  }

  return (
    <>
      <Header />
      <main className="flex-1">{children}</main>
      <Footer />
      <ScrollExtras />
    </>
  );
}
