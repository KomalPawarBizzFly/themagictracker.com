import { NextResponse } from "next/server";
import {
  CURRENCIES,
  FALLBACK_RATES,
  FALLBACK_RATES_DATE,
  type RatesPayload,
} from "@/lib/currency";

/**
 * Display exchange rates (USD base) for the pricing currency selector.
 * Source is configurable with FX_RATES_URL; it must return
 * { rates: { CODE: number } } with USD as base. Defaults to the free
 * ExchangeRate-API open endpoint, cached for 12 hours.
 */
const RATES_URL = process.env.FX_RATES_URL || "https://open.er-api.com/v6/latest/USD";

export async function GET() {
  const fallback: RatesPayload = {
    base: "USD",
    rates: FALLBACK_RATES,
    updatedAt: FALLBACK_RATES_DATE,
    source: "fallback",
  };

  try {
    const res = await fetch(RATES_URL, { next: { revalidate: 43200 } });
    if (!res.ok) return NextResponse.json(fallback);
    const data = (await res.json()) as {
      rates?: Record<string, number>;
      time_last_update_utc?: string;
    };
    if (!data.rates) return NextResponse.json(fallback);

    const rates: Record<string, number> = {};
    for (const { code } of CURRENCIES) {
      const value = Number(data.rates[code]);
      rates[code] = Number.isFinite(value) && value > 0 ? value : FALLBACK_RATES[code];
    }
    rates.USD = 1;

    const payload: RatesPayload = {
      base: "USD",
      rates,
      updatedAt: data.time_last_update_utc
        ? new Date(data.time_last_update_utc).toISOString().slice(0, 10)
        : new Date().toISOString().slice(0, 10),
      source: "live",
    };
    return NextResponse.json(payload);
  } catch {
    return NextResponse.json(fallback);
  }
}
