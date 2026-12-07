/** International phone validation: country dial code + national number length. */

export interface Country {
  code: string;
  name: string;
  dial: string;
  /** Allowed national-number digit counts (inclusive). */
  min: number;
  max: number;
}

export const COUNTRIES: Country[] = [
  { code: "IN", name: "India", dial: "+91", min: 10, max: 10 },
  { code: "US", name: "United States", dial: "+1", min: 10, max: 10 },
  { code: "CA", name: "Canada", dial: "+1", min: 10, max: 10 },
  { code: "GB", name: "United Kingdom", dial: "+44", min: 9, max: 10 },
  { code: "AE", name: "United Arab Emirates", dial: "+971", min: 9, max: 9 },
  { code: "SA", name: "Saudi Arabia", dial: "+966", min: 9, max: 9 },
  { code: "QA", name: "Qatar", dial: "+974", min: 8, max: 8 },
  { code: "KW", name: "Kuwait", dial: "+965", min: 8, max: 8 },
  { code: "BH", name: "Bahrain", dial: "+973", min: 8, max: 8 },
  { code: "OM", name: "Oman", dial: "+968", min: 8, max: 8 },
  { code: "AU", name: "Australia", dial: "+61", min: 9, max: 9 },
  { code: "NZ", name: "New Zealand", dial: "+64", min: 8, max: 10 },
  { code: "SG", name: "Singapore", dial: "+65", min: 8, max: 8 },
  { code: "MY", name: "Malaysia", dial: "+60", min: 9, max: 10 },
  { code: "JP", name: "Japan", dial: "+81", min: 9, max: 10 },
  { code: "VN", name: "Vietnam", dial: "+84", min: 9, max: 10 },
  { code: "DE", name: "Germany", dial: "+49", min: 7, max: 12 },
  { code: "FR", name: "France", dial: "+33", min: 9, max: 9 },
  { code: "NL", name: "Netherlands", dial: "+31", min: 9, max: 9 },
  { code: "IE", name: "Ireland", dial: "+353", min: 7, max: 9 },
  { code: "CH", name: "Switzerland", dial: "+41", min: 9, max: 9 },
  { code: "ZA", name: "South Africa", dial: "+27", min: 9, max: 9 },
  { code: "OTHER", name: "Other (enter full number)", dial: "+", min: 6, max: 14 },
];

export const DEFAULT_COUNTRY = "IN";

export const PHONE_DIGITS_ONLY = "Digits only: no letters, spaces or symbols.";

function countryOf(code: string): Country {
  return COUNTRIES.find((x) => x.code === code) ?? COUNTRIES[0];
}

/** Longest national number allowed for the country (use as the input's maxLength). */
export function phoneMaxLength(countryCode: string): number {
  return countryOf(countryCode).max;
}

/** Strips everything but digits. `rejected` is true when something was removed. */
export function sanitizePhoneInput(raw: string, countryCode: string): { value: string; rejected: boolean } {
  const digits = raw.replace(/\D/g, "");
  const value = digits.slice(0, phoneMaxLength(countryCode));
  return { value, rejected: digits.length !== raw.length };
}

/**
 * Validates a phone number (digits only, dial code chosen separately) for a country.
 * Returns an error message or undefined. `optional` lets an empty value pass.
 */
export function validatePhone(countryCode: string, input: string, optional = false): string | undefined {
  if (!input) return optional ? undefined : "Enter your phone number.";
  if (!/^\d+$/.test(input)) return PHONE_DIGITS_ONLY;
  const c = countryOf(countryCode);
  if (c.code !== "OTHER" && input.startsWith("0")) return "Enter the number without a leading 0.";
  if (input.length < c.min || input.length > c.max) {
    if (c.code === "OTHER") return "Enter the full international number including country code (6–14 digits).";
    const len = c.min === c.max ? `${c.min} digits` : `${c.min}–${c.max} digits`;
    return `${c.name} numbers have ${len} after ${c.dial}.`;
  }
  return undefined;
}

/** "+91 9876543210" style. */
export function formatPhone(countryCode: string, input: string): string {
  const c = countryOf(countryCode);
  return c.dial === "+" ? `+${input}` : `${c.dial} ${input}`;
}
