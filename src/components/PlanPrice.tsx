"use client";

import React from "react";
import type { LivePlan } from "@/lib/api";
import { BILLING_CURRENCY } from "@/lib/currency";
import { useCurrency } from "./CurrencyProvider";

export type BillingCycle = "monthly" | "yearly";

interface PlanPriceProps {
  live?: LivePlan;
  cycle: BillingCycle;
  loading: boolean;
  /** Price shown when live pricing is unavailable and the plan is free. */
  staticFree?: boolean;
}

/**
 * Price block shared by the homepage pricing and the signup plan picker.
 * Converted currencies are marked "≈" and always show the real billing
 * amount underneath, so an estimate is never mistaken for the charge.
 */
export function PlanPrice({ live, cycle, loading, staticFree = false }: PlanPriceProps) {
  const { format, formatBilling, isBillingCurrency } = useCurrency();
  const unit = cycle === "monthly" ? "month" : "year";

  if (loading) {
    return (
      <div className="mt-5 pb-5 border-b border-[var(--border-subtle)]">
        <span className="skeleton inline-block h-8 w-32 align-middle" aria-label="Loading price" />
        <span className="skeleton mt-2 block h-3 w-40" aria-hidden="true" />
      </div>
    );
  }

  const isFree = live ? Number(live.price_monthly) === 0 && Number(live.price_yearly) === 0 : staticFree;

  let main: React.ReactNode;
  let sub: string;

  if (isFree) {
    main = "Free";
    sub = "Free forever. No credit card needed.";
  } else if (!live) {
    main = <span className="text-xl font-bold text-[var(--text-secondary)]">Price unavailable</span>;
    sub = "Live pricing couldn't be loaded. Refresh the page to try again.";
  } else {
    const usd = Number(cycle === "monthly" ? live.price_monthly : live.price_yearly);
    main = (
      <>
        {!isBillingCurrency && (
          <span className="mr-0.5 text-[var(--text-muted)]" aria-label="approximately">
            ≈
          </span>
        )}
        {format(usd)}
        <span className="ml-1 text-sm font-medium text-[var(--text-muted)]">/ {unit}</span>
      </>
    );
    if (isBillingCurrency) {
      sub =
        cycle === "monthly"
          ? `or ${formatBilling(Number(live.price_yearly))} billed yearly`
          : `about ${formatBilling(Number(live.price_yearly) / 12)} a month, billed yearly`;
    } else {
      sub = `Billed in ${BILLING_CURRENCY}: ${formatBilling(usd)} / ${unit}`;
    }
  }

  return (
    <div className="mt-5 pb-5 border-b border-[var(--border-subtle)]">
      <div
        key={`${cycle}-${sub}`}
        className="font-display text-3xl font-extrabold text-[var(--text-primary)] animate-swap tabular-nums"
        aria-live="polite"
      >
        {main}
      </div>
      <p key={`note-${cycle}-${sub}`} className="text-xs text-[var(--text-muted)] mt-1 animate-swap">
        {sub}
      </p>
    </div>
  );
}

/** One-line disclosure shown under the plans when an estimate is on screen. */
export function CurrencyDisclosure() {
  const { currency, isBillingCurrency, rates } = useCurrency();
  if (isBillingCurrency) return null;
  return (
    <p className="mt-6 text-center text-xs leading-relaxed text-[var(--text-muted)]" role="note">
      Prices in {currency} are estimates converted from {BILLING_CURRENCY}
      {rates.source === "live" ? (
        <>
          {" "}
          using{" "}
          <a
            href="https://www.exchangerate-api.com"
            target="_blank"
            rel="noopener noreferrer"
            className="underline underline-offset-2 hover:text-[var(--text-primary)]"
          >
            rates by Exchange Rate API
          </a>{" "}
          ({rates.updatedAt})
        </>
      ) : (
        <> using reference rates from {rates.updatedAt}</>
      )}
      . Plans are billed and charged in {BILLING_CURRENCY}.
    </p>
  );
}
