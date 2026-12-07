/**
 * Display-currency support for public pricing.
 *
 * Plans are priced and billed by the backend in BILLING_CURRENCY (the plans
 * API returns bare USD amounts with no currency field). Every other currency
 * here is a converted *estimate* for reading convenience only: it is never
 * sent to signup or checkout.
 */

export const BILLING_CURRENCY = "USD";

export interface CurrencyInfo {
  code: string;
  name: string;
  locale: string;
}

export const CURRENCIES: CurrencyInfo[] = [
  { code: "USD", name: "US Dollar", locale: "en-US" },
  { code: "INR", name: "Indian Rupee", locale: "en-IN" },
  { code: "AED", name: "UAE Dirham", locale: "en-AE" },
  { code: "GBP", name: "British Pound", locale: "en-GB" },
  { code: "EUR", name: "Euro", locale: "de-DE" },
  { code: "SAR", name: "Saudi Riyal", locale: "en-SA" },
  { code: "QAR", name: "Qatari Riyal", locale: "en-QA" },
  { code: "KWD", name: "Kuwaiti Dinar", locale: "en-KW" },
  { code: "BHD", name: "Bahraini Dinar", locale: "en-BH" },
  { code: "OMR", name: "Omani Rial", locale: "en-OM" },
  { code: "CAD", name: "Canadian Dollar", locale: "en-CA" },
  { code: "AUD", name: "Australian Dollar", locale: "en-AU" },
  { code: "NZD", name: "New Zealand Dollar", locale: "en-NZ" },
  { code: "SGD", name: "Singapore Dollar", locale: "en-SG" },
  { code: "MYR", name: "Malaysian Ringgit", locale: "en-MY" },
  { code: "JPY", name: "Japanese Yen", locale: "ja-JP" },
  { code: "CHF", name: "Swiss Franc", locale: "de-CH" },
  { code: "ZAR", name: "South African Rand", locale: "en-ZA" },
];

export interface CountryInfo {
  code: string;
  name: string;
  flag: string;
  currency: string;
}

export const COUNTRIES: CountryInfo[] = [
  { code: "US", name: "United States", flag: "🇺🇸", currency: "USD" },
  { code: "IN", name: "India", flag: "🇮🇳", currency: "INR" },
  { code: "AE", name: "United Arab Emirates", flag: "🇦🇪", currency: "AED" },
  { code: "GB", name: "United Kingdom", flag: "🇬🇧", currency: "GBP" },
  { code: "DE", name: "Germany", flag: "🇩🇪", currency: "EUR" },
  { code: "FR", name: "France", flag: "🇫🇷", currency: "EUR" },
  { code: "NL", name: "Netherlands", flag: "🇳🇱", currency: "EUR" },
  { code: "IE", name: "Ireland", flag: "🇮🇪", currency: "EUR" },
  { code: "SA", name: "Saudi Arabia", flag: "🇸🇦", currency: "SAR" },
  { code: "QA", name: "Qatar", flag: "🇶🇦", currency: "QAR" },
  { code: "KW", name: "Kuwait", flag: "🇰🇼", currency: "KWD" },
  { code: "BH", name: "Bahrain", flag: "🇧🇭", currency: "BHD" },
  { code: "OM", name: "Oman", flag: "🇴🇲", currency: "OMR" },
  { code: "CA", name: "Canada", flag: "🇨🇦", currency: "CAD" },
  { code: "AU", name: "Australia", flag: "🇦🇺", currency: "AUD" },
  { code: "NZ", name: "New Zealand", flag: "🇳🇿", currency: "NZD" },
  { code: "SG", name: "Singapore", flag: "🇸🇬", currency: "SGD" },
  { code: "MY", name: "Malaysia", flag: "🇲🇾", currency: "MYR" },
  { code: "JP", name: "Japan", flag: "🇯🇵", currency: "JPY" },
  { code: "CH", name: "Switzerland", flag: "🇨🇭", currency: "CHF" },
  { code: "ZA", name: "South Africa", flag: "🇿🇦", currency: "ZAR" },
];

/**
 * Offline fallback (USD base), used only when the live rate service is
 * unreachable. Snapshot from open.er-api.com on 2026-12-05.
 */
export const FALLBACK_RATES: Record<string, number> = {
  USD: 1,
  INR: 93.07,
  AED: 3.6725,
  GBP: 0.7707,
  EUR: 0.9238,
  SAR: 3.75,
  QAR: 3.64,
  KWD: 0.3067,
  BHD: 0.376,
  OMR: 0.3845,
  CAD: 1.4229,
  AUD: 1.5189,
  NZD: 1.8586,
  SGD: 1.2953,
  MYR: 4.1859,
  JPY: 160.73,
  CHF: 0.8524,
  ZAR: 17.4067,
};
export const FALLBACK_RATES_DATE = "2026-12-05";

export interface RatesPayload {
  base: string;
  rates: Record<string, number>;
  updatedAt: string;
  source: "live" | "fallback";
}

export function getCurrency(code: string): CurrencyInfo {
  return CURRENCIES.find((c) => c.code === code) ?? CURRENCIES[0];
}

export function getCountry(code: string): CountryInfo | undefined {
  return COUNTRIES.find((c) => c.code === code);
}

/** Format an amount already in `currency`. Billing amounts keep exact cents. */
export function formatMoney(amount: number, currency: string, { exact = false } = {}) {
  const info = getCurrency(currency);
  const digits = exact ? undefined : amount >= 100 ? 0 : 2;
  try {
    return new Intl.NumberFormat(info.locale, {
      style: "currency",
      currency,
      minimumFractionDigits: digits === 0 ? 0 : undefined,
      maximumFractionDigits: digits,
    }).format(amount);
  } catch {
    return `${currency} ${amount.toFixed(2)}`;
  }
}
