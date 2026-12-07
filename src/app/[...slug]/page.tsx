import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  ArrowRight,
  Check,
  X,
  ShieldCheck,
  Layers,
} from "lucide-react";
import { ALL_PAGES, PAGE_BY_SLUG } from "@/data/pages";
import { getRichPageContent } from "@/data/page-content";
import { COMPARISON_ROWS, HOMEPAGE_FAQS, SITE_CONFIG } from "@/data/site";
import { breadcrumbsFor, categoryLabel } from "@/data/navigation";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { CtaSection } from "@/components/CtaSection";
import { PricingSection } from "@/components/PricingSection";
import { FaqAccordion } from "@/components/FaqAccordion";
import { ContactView } from "@/components/ContactView";
import { AndroidReleaseCard } from "@/components/AndroidReleaseCard";
import { AuthExperience } from "@/components/AuthExperience";
import { LoginView, RegisterView } from "@/components/auth/AuthViews";
import { SignupPlanSelector } from "@/components/SignupPlanSelector";
import { JsonLd } from "@/components/JsonLd";
import { Reveal } from "@/components/MotionPrimitives";

export const dynamicParams = false;

export function generateStaticParams() {
  return ALL_PAGES.filter((p) => p.slug !== "/").map((p) => ({
    slug: p.slug.slice(1).split("/"),
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string[] }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const fullSlug = "/" + slug.join("/");
  const page = PAGE_BY_SLUG[fullSlug];
  if (!page) return {};

  return {
    title: page.title,
    description: page.metaDescription,
    alternates: {
      canonical: page.slug,
    },
    openGraph: {
      title: page.seoTitle,
      description: page.metaDescription,
      url: `${SITE_CONFIG.domain}${page.slug}`,
      type: "article",
    },
  };
}

export default async function DynamicMagicTrackerPage({
  params,
}: {
  params: Promise<{ slug: string[] }>;
}) {
  const { slug } = await params;
  const fullSlug = "/" + slug.join("/");
  const page = PAGE_BY_SLUG[fullSlug];

  if (!page) {
    notFound();
  }

  const rich = getRichPageContent(page);
  const relatedPages = page.relatedSlugs
    .map((s) => PAGE_BY_SLUG[s])
    .filter(Boolean);

  // Determine if this page is a category hub
  const categoryPages = ALL_PAGES.filter(
    (p) => p.category === page.category && p.slug !== page.slug
  );
  const isHub = page.slug === page.parent;

  const breadcrumbItems = breadcrumbsFor(page);
  // The glossary is not a category hub, so it lists its own term pages.
  const glossaryTerms =
    fullSlug === "/glossary" ? ALL_PAGES.filter((p) => p.slug.startsWith("/glossary/")) : [];

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: breadcrumbItems.map((b, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: b.label,
      ...(b.href ? { item: `${SITE_CONFIG.domain}${b.href === "/" ? "" : b.href}` } : {}),
    })),
  };

  const pageFaqs = fullSlug === "/faq" ? HOMEPAGE_FAQS : rich.faqs;
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: pageFaqs.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.a,
      },
    })),
  };

  if (fullSlug === "/contact") {
    return (
      <>
        <JsonLd data={breadcrumbSchema} />
        <ContactView breadcrumbs={breadcrumbItems} />
      </>
    );
  }

  if (fullSlug === "/signup") {
    return (
      <>
        <JsonLd data={breadcrumbSchema} />
        <section className="py-10 lg:py-14">
          <div className="container-x">
            <SignupPlanSelector />
          </div>
        </section>
      </>
    );
  }

  // Account creation now lives at /register; this URL keeps working for old links.
  if (fullSlug === "/signup/create") {
    return <RegisterView />;
  }

  if (
    fullSlug === "/login" ||
    fullSlug === "/login/another-way" ||
    fullSlug === "/forgot-password"
  ) {
    const authMode =
      fullSlug === "/login"
        ? "login"
        : fullSlug === "/login/another-way"
        ? "another-way"
        : "forgot-password";

    if (authMode === "login") {
      return (
        <>
          <JsonLd data={breadcrumbSchema} />
          <LoginView />
        </>
      );
    }

    return (
      <>
        <JsonLd data={breadcrumbSchema} />
        <section className="py-12 lg:py-20">
          <div className="container-x">
            <AuthExperience mode={authMode} />
          </div>
        </section>
      </>
    );
  }

  return (
    <>
      <JsonLd data={breadcrumbSchema} />
      <JsonLd data={faqSchema} />
      {/* Header / Hero Band */}
      <section className="relative isolate overflow-hidden pt-10 pb-14 lg:pt-14 lg:pb-16 bg-gradient-to-b from-[var(--bg-section)]/80 to-white dark:from-[var(--bg-main)] dark:to-[var(--bg-main)] border-b border-[var(--border-subtle)]">
        <div className="aurora" aria-hidden="true" />
        <div className="relative z-10 container-x">
          <Breadcrumbs items={breadcrumbItems} />

          <div className="max-w-3xl space-y-4">
            <span className="eyebrow-pill stagger-rise" style={{ "--i": 0 } as React.CSSProperties}>
              <span className="eyebrow-dot" />
              {rich.eyebrow} · {categoryLabel(page.category)}
            </span>
            <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[var(--text-primary)] leading-[1.12] stagger-rise" style={{ "--i": 1 } as React.CSSProperties}>
              {page.h1}
            </h1>
            <p className="text-base sm:text-lg text-[var(--text-secondary)] leading-relaxed stagger-rise" style={{ "--i": 2 } as React.CSSProperties}>
              {rich.lead}
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-2 stagger-rise" style={{ "--i": 3 } as React.CSSProperties}>
              <Link
                href="/signup"
                className="btn-primary btn-shine group"
              >
                Get started free
                <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 motion-reduce:transition-none motion-reduce:group-hover:translate-x-0" />
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[var(--bg-card)] border border-[var(--border-subtle)] hover:bg-[var(--bg-section)] text-[var(--text-primary)] text-sm font-semibold transition-[background-color,translate,box-shadow] duration-200 hover:-translate-y-0.5 hover:shadow-md motion-reduce:transition-none motion-reduce:hover:translate-y-0"
              >
                Ask a question
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Specialized Interactive Sections for Key Routes */}
      {fullSlug === "/pricing" && (
        <section className="py-14 lg:py-16 border-b border-[var(--border-subtle)]">
          <div className="container-x">
            <PricingSection />
          </div>
        </section>
      )}

      {(fullSlug === "/login" ||
        fullSlug === "/login/another-way" ||
        fullSlug === "/forgot-password" ||
        fullSlug === "/signup/create") && (
        <section className="py-14 lg:py-16 border-b border-[var(--border-subtle)]">
          <div className="container-x">
            <AuthExperience
              mode={
                fullSlug === "/login"
                  ? "login"
                  : fullSlug === "/login/another-way"
                  ? "another-way"
                  : fullSlug === "/forgot-password"
                  ? "forgot-password"
                  : "signup-create"
              }
            />
          </div>
        </section>
      )}

      {fullSlug === "/compare" && (
        <section className="py-14 lg:py-16 border-b border-[var(--border-subtle)]">
          <div className="container-x">
            <div className="bg-white border border-[var(--border-subtle)] rounded-2xl overflow-x-auto">
              <table className="w-full text-left border-collapse min-w-[640px]">
                <thead>
                  <tr className="border-b border-[var(--border-subtle)] bg-[var(--bg-section)]">
                    <th className="py-4 px-6 text-xs font-bold uppercase tracking-wider text-[var(--text-muted)]">
                      Capability
                    </th>
                    <th className="py-4 px-5 text-sm font-extrabold text-[var(--accent-deep)] text-center bg-[var(--accent-soft)]/50">
                      The Magic Tracker
                    </th>
                    <th className="py-4 px-5 text-sm font-bold text-[var(--text-secondary)] text-center">
                      Spreadsheets
                    </th>
                    <th className="py-4 px-5 text-sm font-bold text-[var(--text-secondary)] text-center">
                      Typical CMMS
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[var(--border-subtle)]">
                  {COMPARISON_ROWS.map((row) => (
                    <tr key={row.capability}>
                      <td className="py-4 px-6">
                        <div className="text-sm font-semibold text-[var(--text-primary)]">
                          {row.capability}
                        </div>
                        <div className="text-xs text-[var(--text-muted)] mt-0.5">{row.detail}</div>
                      </td>
                      <td className="py-4 px-5 text-center bg-[var(--accent-soft)]/20">
                        <Check className="w-4 h-4 text-[var(--accent-deep)] mx-auto" />
                      </td>
                      <td className="py-4 px-5 text-center">
                        {row.sheets ? (
                          <Check className="w-4 h-4 text-[var(--text-muted)] mx-auto" />
                        ) : (
                          <X className="w-4 h-4 text-[var(--text-muted)]/40 mx-auto" />
                        )}
                      </td>
                      <td className="py-4 px-5 text-center">
                        {row.cmms ? (
                          <Check className="w-4 h-4 text-[var(--text-muted)] mx-auto" />
                        ) : (
                          <X className="w-4 h-4 text-[var(--text-muted)]/40 mx-auto" />
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>
      )}

      {fullSlug === "/get-the-app" && (
        <section className="py-14 lg:py-16 border-b border-[var(--border-subtle)]">
          <div className="container-x grid grid-cols-1 md:grid-cols-2 gap-6">
            <AndroidReleaseCard />
            <div className="p-6 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-section)] space-y-3">
              <h2 className="font-display text-xl font-bold text-[var(--text-primary)]">
                Browser installation note
              </h2>
              <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                Android will ask you to allow installs from your browser the first time. Turn on{" "}
                <strong className="text-[var(--text-primary)]">Allow from this source</strong> for your browser,
                then return to complete installation.
              </p>
            </div>
          </div>
        </section>
      )}

      {/* Hub Index Grid (when visiting a Category Hub) */}
      {isHub && categoryPages.length > 0 && (
        <section className="py-14 lg:py-16 border-b border-[var(--border-subtle)]">
          <div className="container-x">
            <div className="flex items-center justify-between gap-4 mb-8">
              <div>
                <h2 className="font-display text-2xl font-extrabold text-[var(--text-primary)]">
                  All pages in {categoryLabel(page.category)} ({categoryPages.length})
                </h2>
                <p className="text-sm text-[var(--text-secondary)] mt-1">
                  Explore every topic in this section.
                </p>
              </div>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[var(--bg-muted)] text-xs font-semibold text-[var(--text-primary)]">
                <Layers className="w-3.5 h-3.5 text-[var(--accent-deep)]" />
                {categoryPages.length} pages
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {categoryPages.map((child, idx) => (
                <Reveal key={child.slug} delayMs={(idx % 6) * 60} className="h-full">
                <Link
                  href={child.slug}
                  className="card-enterprise h-full p-5 flex flex-col justify-between group"
                >
                  <div>
                    <h3 className="font-display text-base font-bold text-[var(--text-primary)] group-hover:text-[var(--accent-deep)] transition-colors">
                      {child.title}
                    </h3>
                    <p className="text-xs text-[var(--text-secondary)] mt-1.5 leading-relaxed">
                      {child.purpose}
                    </p>
                  </div>
                  <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-[var(--accent-deep)]">
                    Read page <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5 motion-reduce:transition-none motion-reduce:group-hover:translate-x-0" />
                  </span>
                </Link>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {glossaryTerms.length > 0 && (
        <section className="py-14 lg:py-16 border-b border-[var(--border-subtle)]">
          <div className="container-x">
            <h2 className="font-display text-2xl font-extrabold text-[var(--text-primary)] mb-8">
              Browse glossary terms
            </h2>
            <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {glossaryTerms.map((term) => (
                <li key={term.slug}>
                  <Link href={term.slug} className="card-enterprise h-full p-5 flex flex-col justify-between group">
                    <div>
                      <h3 className="font-display text-base font-bold text-[var(--text-primary)] group-hover:text-[var(--accent-deep)] transition-colors">
                        {term.title}
                      </h3>
                      <p className="text-xs text-[var(--text-secondary)] mt-1.5 leading-relaxed">{term.purpose}</p>
                    </div>
                    <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-[var(--accent-deep)]">
                      Read definitions <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {/* Problem & Solution */}
      <section className="py-14 lg:py-16">
        <div className="container-x grid grid-cols-1 md:grid-cols-2 gap-6">
          <Reveal className="h-full">
          <div className="h-full p-7 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-section)]/70 space-y-3">
            <span className="text-xs font-bold uppercase tracking-wider text-[var(--text-muted)]">
              The challenge
            </span>
            <h2 className="font-display text-xl font-extrabold text-[var(--text-primary)]">
              {rich.problemTitle}
            </h2>
            <p className="text-sm text-[var(--text-secondary)] leading-relaxed">{rich.problemBody}</p>
          </div>
          </Reveal>
          <Reveal delayMs={120} className="h-full">
          <div className="h-full p-7 rounded-2xl border border-[var(--accent)]/30 bg-white space-y-3">
            <span className="text-xs font-bold uppercase tracking-wider text-[var(--accent-deep)]">
              The Magic Tracker approach
            </span>
            <h2 className="font-display text-xl font-extrabold text-[var(--text-primary)]">
              {rich.solutionTitle}
            </h2>
            <p className="text-sm text-[var(--text-secondary)] leading-relaxed">{rich.solutionBody}</p>
          </div>
          </Reveal>
        </div>
      </section>

      {/* Verified Capabilities */}
      <section className="sec-band py-14 lg:py-16">
        <div className="container-x">
          <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[var(--text-primary)] mb-8">
            Verified capabilities included
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {rich.capabilities.map((cap, idx) => (
              <Reveal key={cap.title} delayMs={(idx % 4) * 80} className="h-full">
              <div className="h-full bg-white border border-[var(--border-subtle)] rounded-2xl p-6 flex items-start gap-3.5">
                <div className="w-8 h-8 rounded-lg bg-[var(--accent-soft)] text-[var(--accent-deep)] flex items-center justify-center shrink-0 mt-0.5">
                  <ShieldCheck className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="font-display text-base font-bold text-[var(--text-primary)]">
                    {cap.title}
                  </h3>
                  <p className="text-sm text-[var(--text-secondary)] mt-1 leading-relaxed">
                    {cap.detail}
                  </p>
                </div>
              </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works Steps */}
      <section className="py-14 lg:py-16">
        <div className="container-x">
          <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[var(--text-primary)] mb-8">
            How it works in practice
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {rich.steps.map((st, idx) => (
              <Reveal key={st.step} delayMs={idx * 120} className="h-full">
              <div className="h-full p-6 rounded-2xl border border-[var(--border-subtle)] bg-white space-y-2.5">
                <span className="inline-block font-mono text-xs font-bold px-2.5 py-1 rounded-md bg-[#0a1d3c] text-[#3dd598]">
                  Step {st.step}
                </span>
                <h3 className="font-display text-lg font-bold text-[var(--text-primary)]">{st.title}</h3>
                <p className="text-sm text-[var(--text-secondary)] leading-relaxed">{st.detail}</p>
              </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="sec-band py-14 lg:py-16">
        <div className="container-x max-w-3xl">
          <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[var(--text-primary)] mb-6 text-center">
            {fullSlug === "/faq" ? "All Frequently Asked Questions" : "Common Questions"}
          </h2>
          <FaqAccordion items={fullSlug === "/faq" ? HOMEPAGE_FAQS : rich.faqs} />
        </div>
      </section>

      {/* Related Pages */}
      {relatedPages.length > 0 && (
        <section className="py-14 lg:py-16 border-b border-[var(--border-subtle)]">
          <div className="container-x">
            <h2 className="font-display text-2xl font-extrabold text-[var(--text-primary)] mb-6">
              Related pages
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {relatedPages.map((rel, idx) => (
                <Reveal key={rel.slug} delayMs={idx * 70} className="h-full">
                <Link
                  href={rel.slug}
                  className="card-enterprise h-full p-5 flex flex-col justify-between group"
                >
                  <div>
                    <div className="text-[11px] font-semibold text-[var(--accent-deep)] mb-1">
                      {categoryLabel(rel.category)}
                    </div>
                    <h3 className="font-display text-sm font-bold text-[var(--text-primary)] group-hover:text-[var(--accent-deep)]">
                      {rel.title}
                    </h3>
                  </div>
                  <span className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-[var(--text-secondary)] group-hover:text-[var(--accent-deep)]">
                    Explore <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5 motion-reduce:transition-none motion-reduce:group-hover:translate-x-0" />
                  </span>
                </Link>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      <CtaSection />
    </>
  );
}
