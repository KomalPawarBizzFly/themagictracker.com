import React from "react";
import Image from "next/image";
import type { IllustrationName } from "./illustrations";

/* Stock photography (public/photos/CREDITS.md). It shows kinds of work, not
   customers or the product, and the alt text describes only what is visible. */
const PHOTOS = {
  audit: "A worker in a hard hat checking equipment on industrial shelving",
  scan: "A person holding a phone and a packaged item beside labelled storage bins",
  warehouse: "A man working on a laptop at a standing desk in a warehouse",
  maintenance: "A technician in a hard hat working on wall-mounted electrical equipment",
  plant: "A production line in a factory hall",
  it: "A technician repairing a server under a work lamp",
  clinic: "A hospital room with a bed and medical fittings",
  classroom: "A classroom with rows of computers",
  office: "Colleagues working on laptops around a meeting table",
  finance: "Two colleagues working together at a laptop",
} as const;

export type PhotoName = keyof typeof PHOTOS;

export const PHOTO_FOR: Record<IllustrationName, PhotoName> = {
  office: "office", warehouse: "warehouse", plant: "plant", clinic: "clinic", classroom: "classroom", it: "it",
  scan: "scan", lifecycle: "warehouse", maintenance: "maintenance", analytics: "finance", audit: "audit", network: "office",
};

interface Props {
  name: PhotoName;
  /* Sets the frame's shape and size, e.g. "aspect-[4/3]". */
  className?: string;
  sizes?: string;
  caption?: string;
  priority?: boolean;
}

/* A framed photo that drifts slightly inside its frame as the page scrolls. */
export function Photo({ name, className = "aspect-[4/3]", sizes = "(min-width: 1024px) 50vw, 100vw", caption, priority }: Props) {
  return (
    <figure className={`photo-frame relative overflow-hidden rounded-3xl bg-[var(--bg-muted)] shadow-[var(--shadow-elevated)] ${className}`}>
      <Image
        src={`/photos/${name}.jpg`}
        alt={PHOTOS[name]}
        fill
        sizes={sizes}
        loading={priority ? "eager" : "lazy"}
        fetchPriority={priority ? "high" : undefined}
        className="photo-img object-cover"
      />
      {caption && (
        <figcaption className="absolute left-3 top-3 max-w-[calc(100%-1.5rem)] rounded-full bg-[var(--bg-card)]/92 px-3.5 py-1.5 text-xs font-bold text-[var(--text-primary)] shadow-[var(--shadow-card-hover)] backdrop-blur">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}
