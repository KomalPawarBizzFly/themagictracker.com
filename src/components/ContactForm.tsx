"use client";

import React, { useRef, useState } from "react";
import { Mail, AlertCircle, ExternalLink, CheckCircle2 } from "lucide-react";
import { SITE_CONFIG } from "@/data/site";
import { COUNTRIES, DEFAULT_COUNTRY, PHONE_DIGITS_ONLY, formatPhone, phoneMaxLength, sanitizePhoneInput, validatePhone } from "@/lib/phone";
import { validateEmail, validateMessage, validateName } from "@/lib/validation";

export const CATEGORIES = ["General", "Technical Issue", "Billing", "Feature Request", "Account"] as const;
export type Category = (typeof CATEGORIES)[number];

type FieldName = "name" | "email" | "phone" | "subject" | "message";
type FieldErrors = Partial<Record<FieldName, string>>;

const MESSAGE_MIN = 10;
const MESSAGE_MAX = 2000;

function validateField(field: FieldName, value: string, country = DEFAULT_COUNTRY): string | undefined {
  switch (field) {
    case "name":
      return validateName(value, "Please enter your name.");
    case "email":
      return validateEmail(value, "Please enter your work email.");
    case "phone":
      return validatePhone(country, value, true);
    case "subject":
      return value.trim() ? undefined : "Please add a subject.";
    case "message":
      return validateMessage(value, MESSAGE_MIN, MESSAGE_MAX);
  }
}

const inputBase =
  "w-full min-h-[49px] px-4 py-3 rounded-xl border text-[15px] text-[var(--text-primary)] bg-[var(--bg-input)] placeholder:text-[var(--text-muted)] outline-none transition-[border-color,box-shadow] duration-200 motion-reduce:transition-none focus:ring-4";

function inputClass(invalid: boolean, valid: boolean) {
  if (invalid) return `${inputBase} border-[#dc2626] focus:border-[#dc2626] focus:ring-[#dc2626]/15`;
  if (valid) return `${inputBase} border-[var(--accent)]/60 focus:border-[var(--accent)] focus:ring-[var(--accent)]/15`;
  return `${inputBase} border-[var(--border-subtle)] hover:border-[var(--border-strong)] focus:border-[var(--accent)] focus:ring-[var(--accent)]/15`;
}

function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null;
  return (
    <p id={id} className="animate-swap mt-1.5 flex items-center gap-1.5 text-xs font-medium text-[#dc2626] dark:text-[#f87171]">
      <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
      {message}
    </p>
  );
}

interface ContactFormProps {
  /** Lets the page preselect a category; the form manages its own when omitted. */
  category?: Category;
  onCategoryChange?: (c: Category) => void;
}

export function ContactForm({ category: controlled, onCategoryChange }: ContactFormProps = {}) {
  const [values, setValues] = useState<Record<FieldName, string>>({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });
  const [country, setCountry] = useState(DEFAULT_COUNTRY);
  const [ownCategory, setOwnCategory] = useState<Category>("General");
  const category = controlled ?? ownCategory;
  const setCategory = (c: Category) => {
    setOwnCategory(c);
    setPreparedMailto(null);
    onCategoryChange?.(c);
  };
  const [touched, setTouched] = useState<Partial<Record<FieldName, boolean>>>({});
  const [errors, setErrors] = useState<FieldErrors>({});
  const [error, setError] = useState("");
  const [prepared, setPrepared] = useState<{ href: string; category: Category } | null>(null);
  // A prepared link goes stale if the category changes afterwards.
  const preparedMailto = prepared && prepared.category === category ? prepared.href : null;
  const setPreparedMailto = (href: string | null) => setPrepared(href ? { href, category } : null);
  const fieldRefs = useRef<Partial<Record<FieldName, HTMLInputElement | HTMLTextAreaElement | null>>>({});

  const update = (field: FieldName, raw: string) => {
    let value = raw;
    let rejected = false;
    if (field === "phone") {
      const clean = sanitizePhoneInput(raw, country);
      value = clean.value;
      rejected = clean.rejected;
    }
    setValues((prev) => ({ ...prev, [field]: value }));
    setPreparedMailto(null);
    // Validate live from the first keystroke; errors clear the moment the value is valid.
    setTouched((prev) => ({ ...prev, [field]: true }));
    setErrors((prev) => ({
      ...prev,
      // Letters/symbols are dropped from the digits-only field, but never silently.
      [field]: rejected ? PHONE_DIGITS_ONLY : validateField(field, value, country),
    }));
  };

  const blur = (field: FieldName) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
    setErrors((prev) => ({ ...prev, [field]: validateField(field, values[field], country) }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    const fields: FieldName[] = ["name", "email", "phone", "subject", "message"];
    const next: FieldErrors = {};
    for (const f of fields) next[f] = validateField(f, values[f], country);
    setErrors(next);
    setTouched({ name: true, email: true, phone: true, subject: true, message: true });

    const firstInvalid = fields.find((f) => next[f]);
    if (firstInvalid) {
      setPreparedMailto(null);
      setError("Please fix the highlighted fields before preparing your request.");
      fieldRefs.current[firstInvalid]?.focus();
      return;
    }

    const mailBody = `Name: ${values.name.trim()}\nEmail: ${values.email.trim()}\n${values.phone.trim() ? `Phone: ${formatPhone(country, values.phone)}\n` : ""}Category: ${category}\n\n${values.message.trim()}`;
    const href = `mailto:${SITE_CONFIG.supportEmail}?subject=${encodeURIComponent(
      `[${category}] ${values.subject.trim()}`
    )}&body=${encodeURIComponent(mailBody)}`;
    setPreparedMailto(href);
  };

  const fieldProps = (field: FieldName) => {
    const invalid = Boolean(touched[field] && errors[field]);
    const valid = Boolean(touched[field] && !errors[field] && values[field].trim());
    return {
      id: `contact-${field}`,
      value: values[field],
      onBlur: () => blur(field),
      "aria-invalid": invalid || undefined,
      "data-valid": valid || undefined,
      "aria-describedby": invalid ? `contact-${field}-error` : undefined,
      className: inputClass(invalid, valid),
    };
  };

  return (
    <div className="relative overflow-hidden rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-5 shadow-[var(--shadow-elevated)] sm:p-8">
      <span aria-hidden="true" className="absolute inset-x-0 top-0 h-1 bg-[image:var(--grad-brand)]" />
      <h2 className="font-display text-2xl font-extrabold tracking-tight text-[var(--text-primary)] mb-1">
        Send a support request
      </h2>
      <p className="text-sm text-[var(--text-secondary)] mb-6">
        Validate your details below to prepare a message to our support team.
      </p>

      {error && (
        <div
          role="alert"
          className="animate-swap mb-5 p-3.5 rounded-xl bg-[#fbe9e1] dark:bg-[#f97316]/15 text-[#c2410c] dark:text-[#fb923c] text-sm flex items-center gap-2"
        >
          <AlertCircle className="w-4 h-4 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      {preparedMailto && (
        <div
          role="status"
          className="animate-pop mb-5 p-4 rounded-xl bg-[var(--accent-soft)] text-[var(--accent-deep)] text-sm space-y-2"
        >
          <p className="font-semibold inline-flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 shrink-0" />
            Your support message is validated and ready to send via your email client.
          </p>
          <a
            href={preparedMailto}
            className="btn-primary btn-shine w-fit"
          >
            <Mail className="w-4 h-4" />
            Open in your email app
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-5" noValidate>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label htmlFor="contact-name" className="block text-[13px] font-semibold text-[var(--text-primary)] mb-1.5">
              Full name *
            </label>
            <input
              {...fieldProps("name")}
              ref={(node) => {
                fieldRefs.current.name = node;
              }}
              type="text"
              maxLength={200}
              required
              autoComplete="name"
              onChange={(e) => update("name", e.target.value)}
              placeholder="Your name"
            />
            <FieldError id="contact-name-error" message={touched.name ? errors.name : undefined} />
          </div>
          <div>
            <label htmlFor="contact-email" className="block text-[13px] font-semibold text-[var(--text-primary)] mb-1.5">
              Work email *
            </label>
            <input
              {...fieldProps("email")}
              ref={(node) => {
                fieldRefs.current.email = node;
              }}
              type="email"
              maxLength={320}
              required
              autoComplete="email"
              onChange={(e) => update("email", e.target.value)}
              placeholder="you@organization.com"
            />
            <FieldError id="contact-email-error" message={touched.email ? errors.email : undefined} />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-[minmax(0,12rem)_minmax(0,1fr)] gap-4">
          <div>
            <label htmlFor="contact-country" className="block text-[13px] font-semibold text-[var(--text-primary)] mb-1.5">
              Country code
            </label>
            <select
              id="contact-country"
              value={country}
              onChange={(e) => {
                const nextCountry = e.target.value;
                const phone = values.phone.slice(0, phoneMaxLength(nextCountry));
                setCountry(nextCountry);
                setValues((p) => ({ ...p, phone }));
                setPreparedMailto(null);
                if (touched.phone) setErrors((p) => ({ ...p, phone: validateField("phone", phone, nextCountry) }));
              }}
              className={inputClass(false, false)}
            >
              {COUNTRIES.map((c) => (
                <option key={c.code} value={c.code}>
                  {c.code === "OTHER" ? c.name : `${c.name} (${c.dial})`}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label htmlFor="contact-phone" className="block text-[13px] font-semibold text-[var(--text-primary)] mb-1.5">
              Phone <span className="font-normal text-[var(--text-muted)]">(optional)</span>
            </label>
            <input
              {...fieldProps("phone")}
              ref={(node) => {
                fieldRefs.current.phone = node;
              }}
              type="tel"
              inputMode="numeric"
              pattern="[0-9]*"
              maxLength={phoneMaxLength(country)}
              autoComplete="tel-national"
              onChange={(e) => update("phone", e.target.value)}
              placeholder="Phone number"
            />
            <FieldError id="contact-phone-error" message={touched.phone ? errors.phone : undefined} />
          </div>
        </div>

        <fieldset>
          <legend className="block text-[13px] font-semibold text-[var(--text-primary)] mb-2">Category</legend>
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((c) => (
              <label key={c} className="cursor-pointer">
                <input
                  type="radio"
                  name="contact-category"
                  value={c}
                  checked={category === c}
                  onChange={() => setCategory(c)}
                  className="peer sr-only"
                />
                <span className="inline-flex min-h-10 items-center rounded-full border border-[var(--border-subtle)] px-4 text-sm font-medium text-[var(--text-secondary)] transition-colors hover:border-[var(--accent)] peer-checked:border-[var(--accent)] peer-checked:bg-[var(--accent-soft)] peer-checked:font-semibold peer-checked:text-[var(--accent-deep)] peer-focus-visible:ring-2 peer-focus-visible:ring-[var(--accent)] peer-focus-visible:ring-offset-2 peer-focus-visible:ring-offset-[var(--bg-card)] motion-reduce:transition-none">
                  {c}
                </span>
              </label>
            ))}
          </div>
        </fieldset>

          <div>
            <label htmlFor="contact-subject" className="block text-[13px] font-semibold text-[var(--text-primary)] mb-1.5">
              Subject *
            </label>
            <input
              {...fieldProps("subject")}
              ref={(node) => {
                fieldRefs.current.subject = node;
              }}
              type="text"
              required
              onChange={(e) => update("subject", e.target.value)}
              placeholder="How can we help?"
            />
            <FieldError id="contact-subject-error" message={touched.subject ? errors.subject : undefined} />
          </div>

        <div>
          <div className="flex items-baseline justify-between mb-1.5">
            <label htmlFor="contact-message" className="block text-[13px] font-semibold text-[var(--text-primary)]">
              Message *
            </label>
            <span className="text-[11px] tabular-nums text-[var(--text-muted)]" aria-hidden="true">
              {values.message.length}/{MESSAGE_MAX}
            </span>
          </div>
          <textarea
            {...fieldProps("message")}
            ref={(node) => {
              fieldRefs.current.message = node;
            }}
            rows={5}
            maxLength={MESSAGE_MAX + 200}
            required
            onChange={(e) => update("message", e.target.value)}
            placeholder="Describe your organization, question, or issue..."
          />
          <FieldError id="contact-message-error" message={touched.message ? errors.message : undefined} />
        </div>

        <button
          type="submit"
          className="btn-primary btn-shine group w-full outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg-card)]"
        >
          <Mail className="w-4 h-4" />
          Prepare support message
        </button>
      </form>
    </div>
  );
}
