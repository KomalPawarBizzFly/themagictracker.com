"use client";

import React, { useRef } from "react";

/* Subtle pointer parallax. Does nothing on touch screens or with reduced motion. */
export function TiltStage({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  const plane = useRef<HTMLDivElement>(null);

  const move = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = plane.current;
    if (!el || e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect();
    el.style.setProperty("--ry", `${((e.clientX - r.left) / r.width - 0.5) * 8}deg`);
    el.style.setProperty("--rx", `${(0.5 - (e.clientY - r.top) / r.height) * 6}deg`);
  };
  const reset = () => {
    plane.current?.style.removeProperty("--rx");
    plane.current?.style.removeProperty("--ry");
  };

  return (
    <div className={`tilt-stage ${className}`} onPointerMove={move} onPointerLeave={reset}>
      <div ref={plane} className="tilt-plane">
        {children}
      </div>
    </div>
  );
}
