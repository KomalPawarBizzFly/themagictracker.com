"use client";

import React, { useEffect, useRef } from "react";
import { usePrefersReducedMotion } from "./MotionPrimitives";

/* Curves in a 1440 x 800 box. The first one also shows on phones. */
const TRAILS = [
  "M-80 640 C 260 480, 520 760, 840 560 S 1240 220, 1520 300",
  "M520 -60 C 640 180, 940 40, 1080 260 S 1300 620, 1520 560",
  "M-80 180 C 220 40, 460 260, 720 150 S 1160 -20, 1520 90",
];

/**
 * Decorative, looping background for the homepage hero: gradient light, curved
 * and curved light trails. Only transforms, opacity and
 * stroke offsets move. It pauses off screen and is still under reduced motion.
 */
export function HeroAmbient() {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(([entry]) => {
      el.toggleAttribute("data-paused", !entry.isIntersecting);
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Mouse parallax, desktop pointers only. Each depth layer reads --mx / --my.
  useEffect(() => {
    const el = ref.current;
    const section = el?.closest("section");
    if (!el || !section || reduced || !window.matchMedia("(hover: hover) and (pointer: fine) and (min-width: 1024px)").matches) return;
    let frame = 0;
    let x = 0;
    let y = 0;
    const apply = () => {
      frame = 0;
      el.style.setProperty("--mx", x.toFixed(3));
      el.style.setProperty("--my", y.toFixed(3));
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(apply);
    };
    const onMove = (e: PointerEvent) => {
      const r = section.getBoundingClientRect();
      x = ((e.clientX - r.left) / r.width) * 2 - 1;
      y = ((e.clientY - r.top) / r.height) * 2 - 1;
      schedule();
    };
    const onLeave = () => {
      x = 0;
      y = 0;
      schedule();
    };
    section.addEventListener("pointermove", onMove);
    section.addEventListener("pointerleave", onLeave);
    return () => {
      cancelAnimationFrame(frame);
      section.removeEventListener("pointermove", onMove);
      section.removeEventListener("pointerleave", onLeave);
      el.style.removeProperty("--mx");
      el.style.removeProperty("--my");
    };
  }, [reduced]);

  return (
    <div ref={ref} aria-hidden="true" className="amb">
      <div className="amb-depth amb-depth-far">
        <span className="amb-light amb-light-a" />
        <span className="amb-light amb-light-b" />
        <span className="amb-light amb-light-c" />
      </div>

      <div className="amb-depth amb-depth-mid">
        <svg className="amb-trails" viewBox="0 0 1440 800" preserveAspectRatio="none">
          {TRAILS.map((d, i) => (
            <g key={d} className={`amb-trail amb-trail-${i + 1}`}>
              <path d={d} className="amb-track" />
              <path d={d} pathLength={1000} className="amb-glow" />
              <path d={d} pathLength={1000} className="amb-beam" />
            </g>
          ))}
        </svg>
      </div>

    </div>
  );
}
