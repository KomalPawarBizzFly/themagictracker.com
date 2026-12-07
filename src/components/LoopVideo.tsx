"use client";

import React, { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { VIDEO_SLOTS, type VideoSlot, type VideoSlotId } from "@/data/media";
import { usePrefersReducedMotion } from "./MotionPrimitives";

const noopSubscribe = () => () => {};
const getSaveData = () =>
  (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData === true;

interface LoopVideoProps {
  slot: VideoSlotId;
  /** Shown when the slot has no file yet, under reduced motion, or on Save-Data. */
  fallback: React.ReactNode;
  className?: string;
}

/**
 * Muted, looping, decorative clip. Loads only near the viewport, pauses when
 * off screen, and never autoplays for reduced-motion or data-saver visitors.
 */
export function LoopVideo({ slot, fallback, className = "" }: LoopVideoProps) {
  const config: VideoSlot = VIDEO_SLOTS[slot];
  const reduced = usePrefersReducedMotion();
  const ref = useRef<HTMLVideoElement>(null);
  const [near, setNear] = useState(false);
  const [failed, setFailed] = useState(false);

  // Same value on server and first client render (false), so hydration matches.
  const saveData = useSyncExternalStore(noopSubscribe, getSaveData, () => false);
  const usable = config.sources.length > 0 && !reduced && !saveData && !failed;

  useEffect(() => {
    const el = ref.current;
    if (!usable || !el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setNear(true);
          el.play().catch(() => {});
        } else {
          el.pause();
        }
      },
      { rootMargin: "200px 0px" }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [usable]);

  if (!usable) return <>{fallback}</>;

  return (
    <video
      ref={ref}
      className={className}
      muted
      loop
      playsInline
      autoPlay
      preload="none"
      poster={config.poster}
      aria-hidden="true"
      onError={() => setFailed(true)}
    >
      {near && config.sources.map((s) => <source key={s.src} src={s.src} type={s.type} />)}
    </video>
  );
}
