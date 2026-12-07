"use client";

import React, { useEffect, useRef } from "react";
import { CheckCircle2, QrCode, Wrench } from "lucide-react";
import { usePrefersReducedMotion } from "@/components/MotionPrimitives";

/**
 * Decorative 3D layer for the auth brand panel (CSS 3D, no WebGL):
 * a receding lime grid floor, a rotating wireframe asset cube and three
 * glass tiles at different depths that follow the pointer. Static under
 * reduced motion; the cube and tiles only render on wide screens.
 */
export function AuthScene3D() {
  const stageRef = useRef<HTMLDivElement>(null);
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage || reduced || !window.matchMedia("(pointer: fine)").matches) return;
    const panel = stage.closest("[data-auth-brand]") ?? document.body;
    let frame = 0;
    let rx = 0;
    let ry = 0;
    const apply = () => {
      frame = 0;
      stage.style.setProperty("--rx", `${rx.toFixed(2)}deg`);
      stage.style.setProperty("--ry", `${ry.toFixed(2)}deg`);
    };
    const onMove = (e: Event) => {
      const { clientX, clientY } = e as PointerEvent;
      rx = (0.5 - clientY / window.innerHeight) * 10;
      ry = (clientX / window.innerWidth - 0.25) * 14;
      if (!frame) frame = requestAnimationFrame(apply);
    };
    panel.addEventListener("pointermove", onMove);
    return () => {
      cancelAnimationFrame(frame);
      panel.removeEventListener("pointermove", onMove);
      stage.style.removeProperty("--rx");
      stage.style.removeProperty("--ry");
    };
  }, [reduced]);

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
      {/* Receding grid floor */}
      <div className="absolute inset-x-0 bottom-0 h-1/2 [perspective:600px] [mask-image:linear-gradient(to_top,black,transparent)]">
        <div className="auth-floor absolute -inset-x-1/2 bottom-[-30%] h-[160%] origin-bottom" />
      </div>

      {/* Cube + tiles on a tilting stage */}
      <div className="absolute right-[6%] top-[22%] hidden [perspective:900px] xl:block">
        <div ref={stageRef} className="tilt-stage relative size-64">
          <div className="absolute left-1/2 top-1/2 size-24 -translate-x-1/2 -translate-y-1/2 [transform-style:preserve-3d]">
            <div className="auth-cube relative size-24 [transform-style:preserve-3d]">
              {["rotateY(0deg)", "rotateY(90deg)", "rotateY(180deg)", "rotateY(270deg)", "rotateX(90deg)", "rotateX(-90deg)"].map(
                (t, i) => (
                  <span
                    key={t}
                    className={`absolute inset-0 rounded-lg border bg-[var(--bg-card)]/40 backdrop-blur-[1px] ${
                      i % 2 === 0
                        ? "border-[var(--accent)]/60 shadow-[inset_0_0_24px_rgba(16,168,116,0.18)]"
                        : "border-[var(--brand-blue)]/50 shadow-[inset_0_0_24px_rgba(29,78,216,0.16)]"
                    }`}
                    style={{ transform: `${t} translateZ(48px)` }}
                  />
                )
              )}
              <span className="absolute inset-[32%] rounded-md bg-[image:var(--grad-brand)] opacity-90 shadow-[0_0_24px_rgba(16,168,116,0.45)] [transform:translateZ(0)]" />
            </div>
          </div>

          {[
            { Icon: QrCode, label: "Label scanned", pos: "left-0 top-2", z: 80, delay: "0s" },
            { Icon: Wrench, label: "Service scheduled", pos: "right-0 top-1/2", z: 120, delay: "-2.5s" },
            { Icon: CheckCircle2, label: "Audit verified", pos: "bottom-0 left-6", z: 60, delay: "-5s" },
          ].map(({ Icon, label, pos, z, delay }) => (
            <div
              key={label}
              className={`float-card absolute ${pos} flex items-center gap-2 whitespace-nowrap rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card-elevated)]/95 px-3 py-2 text-[11.5px] font-semibold text-[var(--text-primary)] shadow-[var(--shadow-elevated)] backdrop-blur-md`}
              style={{ "--z": `${z}px`, "--float-delay": delay, "--float-dur": "7s" } as React.CSSProperties}
            >
              <span className="grid size-6 place-items-center rounded-lg bg-[var(--accent-soft)] text-[var(--accent-deep)]">
                <Icon className="size-3.5" />
              </span>
              {label}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
