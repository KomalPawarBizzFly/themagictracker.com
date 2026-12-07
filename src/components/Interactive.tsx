"use client";

import React, { useEffect, useRef } from "react";
import { usePrefersReducedMotion } from "./MotionPrimitives";

function canHover() {
  return typeof window !== "undefined" && window.matchMedia("(hover: hover) and (pointer: fine)").matches;
}

/**
 * Hover-based 3D tilt with a soft light glare. Pointer devices only; a plain
 * wrapper on touch screens and under reduced motion.
 */
export function Tilt({
  children,
  className = "",
  max = 6,
}: {
  children: React.ReactNode;
  className?: string;
  /** Maximum tilt in degrees. */
  max?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    const el = ref.current;
    if (!el || reduced || !canHover()) return;
    let frame = 0;
    let next = { rx: 0, ry: 0, gx: 50, gy: 50 };
    const apply = () => {
      frame = 0;
      el.style.setProperty("--rx", `${next.rx}deg`);
      el.style.setProperty("--ry", `${next.ry}deg`);
      el.style.setProperty("--gx", `${next.gx}%`);
      el.style.setProperty("--gy", `${next.gy}%`);
    };
    const onMove = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width;
      const y = (e.clientY - r.top) / r.height;
      next = { rx: +((0.5 - y) * max * 2).toFixed(2), ry: +((x - 0.5) * max * 2).toFixed(2), gx: x * 100, gy: y * 100 };
      el.dataset.tilting = "";
      if (!frame) frame = requestAnimationFrame(apply);
    };
    const onLeave = () => {
      delete el.dataset.tilting;
      next = { rx: 0, ry: 0, gx: 50, gy: 50 };
      if (!frame) frame = requestAnimationFrame(apply);
    };
    el.addEventListener("pointermove", onMove);
    el.addEventListener("pointerleave", onLeave);
    return () => {
      cancelAnimationFrame(frame);
      el.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerleave", onLeave);
      delete el.dataset.tilting;
      ["--rx", "--ry", "--gx", "--gy"].forEach((v) => el.style.removeProperty(v));
    };
  }, [reduced, max]);

  return (
    <div ref={ref} className={`tilt-card relative ${className}`}>
      {children}
      <span aria-hidden="true" className="tilt-glare" />
    </div>
  );
}

/** Pulls its child a few pixels toward the pointer (CTA buttons). */
export function Magnetic({
  children,
  strength = 6,
  className = "",
}: {
  children: React.ReactNode;
  strength?: number;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    const el = ref.current;
    if (!el || reduced || !canHover()) return;
    let frame = 0;
    let tx = 0;
    let ty = 0;
    const apply = () => {
      frame = 0;
      el.style.transform = `translate3d(${tx}px, ${ty}px, 0)`;
    };
    const onMove = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      tx = +(((e.clientX - (r.left + r.width / 2)) / (r.width / 2)) * strength).toFixed(2);
      ty = +(((e.clientY - (r.top + r.height / 2)) / (r.height / 2)) * strength).toFixed(2);
      if (!frame) frame = requestAnimationFrame(apply);
    };
    const onLeave = () => {
      tx = 0;
      ty = 0;
      if (!frame) frame = requestAnimationFrame(apply);
    };
    el.addEventListener("pointermove", onMove);
    el.addEventListener("pointerleave", onLeave);
    return () => {
      cancelAnimationFrame(frame);
      el.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerleave", onLeave);
      el.style.transform = "";
    };
  }, [reduced, strength]);

  return (
    <span
      ref={ref}
      className={`inline-flex transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${className}`}
    >
      {children}
    </span>
  );
}

/**
 * Horizontal connector for step timelines. Fills from 0 to 1 as its parent
 * section moves through the viewport; fully drawn under reduced motion.
 */
export function TimelineConnector({ className = "" }: { className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (reduced) {
      el.style.setProperty("--fill", "1");
      return;
    }
    let frame = 0;
    const update = () => {
      frame = 0;
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      // 0 when the line enters the lower edge, 1 by the time it reaches 40% height.
      const fill = Math.min(1, Math.max(0, (vh - r.top) / (vh * 0.6)));
      el.style.setProperty("--fill", fill.toFixed(3));
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [reduced]);

  return (
    <div ref={ref} aria-hidden="true" className={`h-0.5 overflow-hidden rounded-full bg-[var(--border-subtle)] ${className}`}>
      <div className="timeline-fill h-full w-full rounded-full bg-[image:var(--grad-brand)]" />
    </div>
  );
}
