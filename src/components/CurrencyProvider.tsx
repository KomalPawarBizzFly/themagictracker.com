"use client";

import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import {
  BILLING_CURRENCY,
  COUNTRIES,
  FALLBACK_RATES,
  FALLBACK_RATES_DATE,
  formatMoney,
  getCountry,
  getCurrency,
  type RatesPayload,
} from "@/lib/currency";

const STORAGE_KEY = "mt.region";

interface StoredRegion {
  country: string;
  currency: string;
}

interface CurrencyContextValue {
  country: string;
  currency: string;
  isBillingCurrency: boolean;
  /** True once the visitor has picked a country (now or in an earlier visit). */
  hasSavedChoice: boolean;
  rates: RatesPayload;
  setCountry: (countryCode: string) => void;
  setCurrency: (currencyCode: string) => void;
  /** Converts a billing-currency (USD) amount to the display currency. */
  convert: (usd: number) => number;
  /** Formatted display price, e.g. "₹2,791" or "$29.99". */
  format: (usd: number) => string;
  /** Exact billing price, e.g. "$29.99". */
  formatBilling: (usd: number) => string;
}

const CurrencyContext = createContext<CurrencyContextValue | null>(null);

const DEFAULT_RATES: RatesPayload = {
  base: "USD",
  rates: FALLBACK_RATES,
  updatedAt: FALLBACK_RATES_DATE,
  source: "fallback",
};

function readStored(): StoredRegion | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as StoredRegion;
    if (getCountry(parsed.country) && getCurrency(parsed.currency).code === parsed.currency) {
      return parsed;
    }
  } catch {
    /* ignore malformed storage */
  }
  return null;
}

export function CurrencyProvider({ children }: { children: React.ReactNode }) {
  const [region, setRegion] = useState<StoredRegion>({ country: "US", currency: BILLING_CURRENCY });
  const [rates, setRates] = useState<RatesPayload>(DEFAULT_RATES);
  const [hasSavedChoice, setHasSavedChoice] = useState(false);

  // Restore the saved choice after hydration, and follow changes made in other tabs.
  useEffect(() => {
    const stored = readStored();
    if (stored) {
      // One-time sync from localStorage after hydration (server always renders USD).
      /* eslint-disable react-hooks/set-state-in-effect */
      setRegion(stored);
      setHasSavedChoice(true);
      /* eslint-enable react-hooks/set-state-in-effect */
    }
    const onStorage = (e: StorageEvent) => {
      if (e.key === STORAGE_KEY) {
        const next = readStored();
        if (next) setRegion(next);
      }
    };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  // Rates are only needed once a non-billing currency is chosen.
  const needsRates = region.currency !== BILLING_CURRENCY;
  useEffect(() => {
    if (!needsRates || rates.source === "live") return;
    let active = true;
    fetch("/api/fx")
      .then((r) => (r.ok ? (r.json() as Promise<RatesPayload>) : null))
      .then((data) => {
        if (active && data?.rates) setRates(data);
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, [needsRates, rates.source]);

  const persist = useCallback((next: StoredRegion) => {
    setRegion(next);
    setHasSavedChoice(true);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      /* storage unavailable: keep in memory only */
    }
  }, []);

  const value = useMemo<CurrencyContextValue>(() => {
    const rate = rates.rates[region.currency] ?? FALLBACK_RATES[region.currency] ?? 1;
    const convert = (usd: number) => usd * rate;
    return {
      country: region.country,
      currency: region.currency,
      isBillingCurrency: region.currency === BILLING_CURRENCY,
      hasSavedChoice,
      rates,
      setCountry: (code) => {
        const c = COUNTRIES.find((x) => x.code === code);
        if (c) persist({ country: c.code, currency: c.currency });
      },
      setCurrency: (code) => persist({ country: region.country, currency: getCurrency(code).code }),
      convert,
      format: (usd) =>
        region.currency === BILLING_CURRENCY
          ? formatMoney(usd, BILLING_CURRENCY, { exact: true })
          : formatMoney(convert(usd), region.currency),
      formatBilling: (usd) => formatMoney(usd, BILLING_CURRENCY, { exact: true }),
    };
  }, [region, rates, persist, hasSavedChoice]);

  return <CurrencyContext.Provider value={value}>{children}</CurrencyContext.Provider>;
}

export function useCurrency(): CurrencyContextValue {
  const ctx = useContext(CurrencyContext);
  if (!ctx) throw new Error("useCurrency must be used inside <CurrencyProvider>");
  return ctx;
}
