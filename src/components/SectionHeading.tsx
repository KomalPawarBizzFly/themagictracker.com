import React from "react";
import { Reveal } from "./MotionPrimitives";

/** Centred eyebrow, title and lead used by the Contact page sections. */
export function SectionHeading({ eyebrow, title, children }: { eyebrow: string; title: string; children?: React.ReactNode }) {
  return (
    <Reveal variant="group" className="motion-subtle mx-auto max-w-2xl text-center">
      <span className="eyebrow-pill mx-auto w-fit text-[12px] uppercase tracking-wider">
        <span className="eyebrow-dot" aria-hidden="true" />
        {eyebrow}
      </span>
      <h2 className="font-display mt-4 text-3xl font-extrabold tracking-tight text-[var(--text-primary)] sm:text-4xl">{title}</h2>
      {children && <p className="mt-3 text-base leading-relaxed text-[var(--text-secondary)]">{children}</p>}
    </Reveal>
  );
}
