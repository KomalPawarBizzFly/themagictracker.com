import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Reveal } from "@/components/MotionPrimitives";

export function CtaSection() {
  return (
    <section className="py-16 lg:py-20">
      <Reveal className="container-x">
        <div className="gradient-pan rounded-3xl bg-[linear-gradient(120deg,#0a1d3c_0%,#123a7a_50%,#0a4a3a_100%)] dark:bg-[linear-gradient(120deg,#0d1c3b_0%,#143270_50%,#0a4234_100%)] border border-white/10 text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.12),0_30px_80px_-40px_rgba(10,29,60,0.6)] p-8 sm:p-12 lg:p-14 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8 relative isolate overflow-hidden">
          <div className="aurora" aria-hidden="true" />
          {/* Faint tracking network: nodes joined by flowing links. Decorative. */}
          <svg
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 -z-0 size-full opacity-40"
            viewBox="0 0 400 200"
            preserveAspectRatio="xMidYMid slice"
          >
            <g fill="none" stroke="rgba(125,211,252,0.35)" strokeWidth="0.6">
              <path className="dash-flow" d="M250 40 L310 70 L370 45 M310 70 L330 140 L390 160 M330 140 L270 170" />
            </g>
            <g fill="#3dd598">
              {[
                [250, 40],
                [310, 70],
                [370, 45],
                [330, 140],
                [390, 160],
                [270, 170],
              ].map(([x, y]) => (
                <circle key={`${x}-${y}`} cx={x} cy={y} r="2.2" />
              ))}
            </g>
          </svg>
          <div className="max-w-2xl space-y-3 relative z-10">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-[#3dd598] text-xs font-semibold">
              Free plan available · No credit card required
            </span>
            <h2 className="font-display section-h2 text-white">
              Every asset your organization owns, in one place.
            </h2>
            <p className="text-sm sm:text-base text-white/80 leading-relaxed">
              Start free on the Beginner plan, import your existing spreadsheet, and print QR labels
              the same day.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 shrink-0 relative z-10">
            <Link
              href="/signup"
              className="btn-shine group inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[var(--acc-fill)] hover:bg-[var(--acc-fill-hover)] text-[var(--acc-fill-fg)] text-sm font-semibold transition-[background-color,translate,box-shadow] duration-200 hover:-translate-y-0.5 hover:shadow-[0_10px_24px_-10px_rgba(61,213,152,0.55)] motion-reduce:transition-none motion-reduce:hover:translate-y-0"
            >
              Get started free
              <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 motion-reduce:transition-none motion-reduce:group-hover:translate-x-0" />
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white/10 hover:bg-white/20 text-white text-sm font-semibold transition-[background-color,translate,box-shadow] duration-200 hover:-translate-y-0.5 hover:shadow-lg motion-reduce:transition-none motion-reduce:hover:translate-y-0"
            >
              Contact support
            </Link>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
