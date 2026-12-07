import React from "react";
import Link from "next/link";
import { ArrowRight, FileText, Fingerprint, MapPin, Wallet, Wrench } from "lucide-react";
import { Reveal } from "./MotionPrimitives";
import { QRCodeSVG } from "qrcode.react";
import { Photo } from "./Photo";
import { SITE_CONFIG } from "@/data/site";

const RECORD = [
  { icon: Fingerprint, title: "Identity", detail: "Asset tag, name, serial number, category, brand and your own custom fields." },
  { icon: MapPin, title: "Custody and place", detail: "Who holds it, which department, and the site, floor or room it sits in." },
  { icon: Wrench, title: "Service history", detail: "Scheduled maintenance, repairs, vendors and what each one cost." },
  { icon: Wallet, title: "Value", detail: "Purchase date, cost and, on paid plans, depreciated book value." },
  { icon: FileText, title: "Evidence", detail: "Condition photos and a history of changes. Document storage is on paid plans." },
];

/* Desktop positions of the five facts around the record, in a 1200 x 520 box. */
const SPOKES = [
  { place: "lg:col-start-1 lg:row-start-1", path: "M600 260 C 480 260, 470 80, 360 80" },
  { place: "lg:col-start-1 lg:row-start-2", path: "M600 260 L 360 260" },
  { place: "lg:col-start-1 lg:row-start-3", path: "M600 260 C 480 260, 470 440, 360 440" },
  { place: "lg:col-start-3 lg:row-start-1 lg:row-span-2 lg:self-center", path: "M600 260 C 720 260, 730 170, 840 170" },
  { place: "lg:col-start-3 lg:row-start-2 lg:row-span-2 lg:self-center", path: "M600 260 C 720 260, 730 350, 840 350" },
];

export function AssetRecordSection() {
  return (
    <section className="tex-grid section-y">
      <div className="container-x">
        <Reveal variant="group" className="mx-auto mb-10 max-w-[820px] space-y-4 text-center">
          <span className="eyebrow-pill">
            <span className="eyebrow-dot" />
            Asset tracking, explained
          </span>
          <h2 className="font-display section-h2 text-balance text-[var(--text-primary)]">
            One record that <span className="text-gradient">follows each asset</span>
          </h2>
          <p className="section-lead text-[var(--text-secondary)]">
            Asset tracking means knowing what you own, where it is, who has it and what has happened to
            it. It differs from stock control: you follow individual items you keep, such as a specific
            laptop, rather than quantities you use up.
          </p>
        </Reveal>

        <div className="relative mx-auto max-w-[1200px]">
          <svg aria-hidden="true" viewBox="0 0 1200 520" preserveAspectRatio="none" className="absolute inset-0 hidden h-full w-full lg:block">
            {SPOKES.map((s) => (
              <path key={s.path} d={s.path} className="record-line dash-flow" />
            ))}
          </svg>
          <div className="relative grid grid-cols-1 gap-3 sm:grid-cols-2 lg:h-[520px] lg:grid-cols-[30%_40%_30%] lg:grid-rows-3 lg:items-center lg:gap-0">
            <Reveal variant="media" className="justify-self-center sm:col-span-2 lg:col-span-1 lg:col-start-2 lg:row-span-3 lg:row-start-1">
              <div className="record-core w-[17rem] rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-5 text-center shadow-[var(--shadow-elevated)]">
                <div className="mx-auto w-fit rounded-2xl border border-[var(--border-subtle)] bg-[#ffffff] p-3">
                  <QRCodeSVG value={`${SITE_CONFIG.domain}/?demo=LT-0142`} size={112} level="M" bgColor="#ffffff" fgColor="#0b1b33" />
                </div>
                <p className="mt-3 font-mono text-xs font-bold text-[var(--accent-deep)]">LT-0142</p>
                <p className="font-display text-lg font-extrabold text-[var(--text-primary)]">Laptop · Finance</p>
                <p className="mt-1 text-xs text-[var(--text-muted)]">Example record</p>
              </div>
            </Reveal>
            {RECORD.map((r, i) => (
              <div key={r.title} className={`${SPOKES[i].place} sm:max-lg:last:col-span-2`}>
                <Reveal delayMs={i * 80}>
                  <div className="card-enterprise flex items-start gap-3.5 p-4">
                    <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-[var(--accent-soft)] text-[var(--accent-deep)]">
                      <r.icon aria-hidden="true" className="size-5" />
                    </span>
                    <div>
                      <h3 className="font-display text-base font-bold text-[var(--text-primary)]">{r.title}</h3>
                      <p className="text-sm leading-relaxed text-[var(--text-secondary)]">{r.detail}</p>
                    </div>
                  </div>
                </Reveal>
              </div>
            ))}
          </div>
        </div>

        <p className="mx-auto mt-8 max-w-[680px] text-center text-[15px] leading-relaxed text-[var(--text-secondary)]">
          A spreadsheet can list assets, but it only knows what somebody last typed. A shared record with a
          label on the item gives people a quick way to check it where the equipment actually is.{" "}
          <Link href="/glossary" className="link-underline font-semibold text-[var(--accent-deep)]">
            Learn the terms in our glossary
          </Link>
        </p>
      </div>
    </section>
  );
}

const QUESTIONS = [
  { q: "“Who has the spare projector?”", a: "Open the asset and check its current allocation, then follow earlier hand-overs and returns.", link: "See allocations", href: "/platform/allocations" },
  { q: "“Is anything due for service this week?”", a: "Recurring schedules show what is coming up and what has slipped, with a technician against each task.", link: "See maintenance", href: "/platform/preventive-maintenance" },
  { q: "“Is this one worth repairing again?”", a: "Compare the repair and service costs logged on the asset with what you paid for it.", link: "See repairs", href: "/platform/repairs" },
  { q: "“Can we show the auditor it exists?”", a: "Run an audit cycle, verify items by scanning their labels and follow up on what is missing.", link: "See field audits", href: "/platform/field-audits" },
];

export function EverydayQuestionsSection() {
  return (
    <section className="section-y">
      <div className="container-x grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
        <div className="space-y-6 lg:sticky lg:top-24 lg:self-start">
          <Reveal variant="group" className="space-y-3">
            <span className="eyebrow-pill">
              <span className="eyebrow-dot" />
              In practice
            </span>
            <h2 className="font-display section-h2 text-balance text-[var(--text-primary)]">
              Everyday questions, <span className="text-gradient">answered from the record</span>
            </h2>
          </Reveal>
          <Reveal variant="media">
            <Photo name="warehouse" sizes="(min-width: 1024px) 40vw, 100vw" className="aspect-[16/10] sm:aspect-[21/9] lg:aspect-[16/10]" />
          </Reveal>
        </div>
        <ol className="border-t border-[var(--border-subtle)]">
          {QUESTIONS.map((item, i) => (
            <li key={item.q} className="border-b border-[var(--border-subtle)]">
              <Reveal delayMs={i * 60}>
                <Link href={item.href} className="question-row group grid gap-x-6 gap-y-2 py-7 sm:grid-cols-[5rem_minmax(0,1fr)] lg:py-10">
                  <span aria-hidden="true" className="font-display text-4xl font-extrabold leading-none text-[var(--accent)]/40 transition-colors group-hover:text-[var(--accent)]">
                    0{i + 1}
                  </span>
                  <span className="space-y-2">
                    <h3 className="font-display text-2xl font-extrabold leading-tight tracking-tight text-[var(--text-primary)] sm:text-3xl">{item.q}</h3>
                    <span className="block max-w-xl text-base leading-relaxed text-[var(--text-secondary)]">{item.a}</span>
                    <span className="inline-flex items-center gap-1 text-sm font-semibold text-[var(--accent-deep)]">
                      {item.link} <ArrowRight className="size-4 transition-transform group-hover:translate-x-1 motion-reduce:transition-none" />
                    </span>
                  </span>
                </Link>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
