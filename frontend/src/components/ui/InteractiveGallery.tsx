"use client";

import Image from "next/image";
import { ChevronLeft, ChevronRight, Expand, Images, X } from "lucide-react";
import { useEffect, useState } from "react";

interface InteractiveGalleryProps {
  images: string[];
  title: string;
  badgeText?: string;
}

export function InteractiveGallery({ images, title, badgeText }: InteractiveGalleryProps) {
  const validImages = images.length > 0 ? images : ["/images/projects/proj-duplex-1.jpg"];
  const [activeIndex, setActiveIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const safeIndex = activeIndex < validImages.length ? activeIndex : 0;
  const activeSrc = validImages[safeIndex];

  useEffect(() => {
    if (!lightboxOpen) return;
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") setLightboxOpen(false);
      if (e.key === "ArrowRight") {
        setActiveIndex((prev) => (prev + 1) % validImages.length);
      }
      if (e.key === "ArrowLeft") {
        setActiveIndex((prev) => (prev - 1 + validImages.length) % validImages.length);
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [lightboxOpen, validImages.length]);

  return (
    <div className="space-y-4">
      {/* Main Active Photo */}
      <div className="group relative aspect-4/3 w-full overflow-hidden rounded-3xl border border-border bg-muted shadow-lg">
        <Image
          src={activeSrc}
          alt={`${title} — photo ${safeIndex + 1}`}
          fill
          priority
          sizes="(max-width: 1024px) 100vw, 60vw"
          className="cursor-zoom-in object-cover transition-transform duration-500 group-hover:scale-[1.02]"
          onClick={() => setLightboxOpen(true)}
        />

        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-slate-950/75 to-transparent" />

        {/* Top Counter Badge */}
        <div className="absolute top-3.5 left-3.5 flex items-center gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-slate-950/80 px-3 py-1.5 text-xs font-bold text-white backdrop-blur-md">
            <Images className="h-3.5 w-3.5 text-amber-400" />
            <span>
              {safeIndex + 1} / {validImages.length}
            </span>
          </span>
          {badgeText && (
            <span className="rounded-full bg-primary/90 px-3 py-1.5 text-xs font-bold text-white backdrop-blur-md">
              {badgeText}
            </span>
          )}
        </div>

        {/* Fullscreen Trigger */}
        <button
          type="button"
          onClick={() => setLightboxOpen(true)}
          aria-label="Open fullscreen image"
          className="absolute right-3.5 bottom-3.5 inline-flex cursor-pointer items-center gap-1.5 rounded-xl bg-slate-950/85 px-3.5 py-2 text-xs font-bold text-white backdrop-blur-md transition-colors hover:bg-primary"
        >
          <Expand className="h-3.5 w-3.5" />
          <span>Full View</span>
        </button>

        {/* Prev / Next Controls if Multi-Image */}
        {validImages.length > 1 && (
          <>
            <button
              type="button"
              onClick={() =>
                setActiveIndex((prev) => (prev - 1 + validImages.length) % validImages.length)
              }
              aria-label="Previous image"
              className="absolute top-1/2 left-3 -translate-y-1/2 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-slate-950/70 text-white backdrop-blur-xs transition-all hover:bg-primary"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={() => setActiveIndex((prev) => (prev + 1) % validImages.length)}
              aria-label="Next image"
              className="absolute top-1/2 right-3 -translate-y-1/2 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-slate-950/70 text-white backdrop-blur-xs transition-all hover:bg-primary"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </>
        )}
      </div>

      {/* Clickable Thumbnail Strip (Swipeable on Mobile, Grid on Desktop) */}
      {validImages.length > 1 && (
        <div className="flex gap-2.5 overflow-x-auto pb-1 no-scrollbar sm:grid sm:grid-cols-6 sm:gap-3">
          {validImages.map((img, i) => {
            const isActive = i === safeIndex;
            return (
              <button
                key={`${img}-${i}`}
                type="button"
                onClick={() => setActiveIndex(i)}
                aria-label={`View photo ${i + 1}`}
                className={`relative aspect-4/3 w-22 shrink-0 cursor-pointer overflow-hidden rounded-xl border-2 bg-muted transition-all sm:w-auto sm:rounded-2xl ${
                  isActive
                    ? "border-primary ring-2 ring-primary/25"
                    : "border-border opacity-80 hover:opacity-100 hover:border-primary/60"
                }`}
              >
                <Image
                  src={img}
                  alt={`${title} thumbnail ${i + 1}`}
                  fill
                  sizes="120px"
                  className="object-cover"
                />
              </button>
            );
          })}
        </div>
      )}

      {/* Fullscreen Lightbox Modal */}
      {lightboxOpen && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/95 p-4 backdrop-blur-md"
          onClick={() => setLightboxOpen(false)}
        >
          <button
            type="button"
            onClick={() => setLightboxOpen(false)}
            aria-label="Close fullscreen gallery"
            className="absolute top-5 right-5 z-10 flex h-11 w-11 cursor-pointer items-center justify-center rounded-full bg-white/10 text-white hover:bg-red-600"
          >
            <X className="h-6 w-6" />
          </button>

          {validImages.length > 1 && (
            <>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setActiveIndex((prev) => (prev - 1 + validImages.length) % validImages.length);
                }}
                aria-label="Previous photo"
                className="absolute left-4 z-10 flex h-12 w-12 cursor-pointer items-center justify-center rounded-full bg-white/10 text-white hover:bg-primary"
              >
                <ChevronLeft className="h-6 w-6" />
              </button>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setActiveIndex((prev) => (prev + 1) % validImages.length);
                }}
                aria-label="Next photo"
                className="absolute right-4 z-10 flex h-12 w-12 cursor-pointer items-center justify-center rounded-full bg-white/10 text-white hover:bg-primary"
              >
                <ChevronRight className="h-6 w-6" />
              </button>
            </>
          )}

          <div
            className="relative h-[78dvh] w-full max-w-5xl overflow-hidden rounded-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <Image
              src={activeSrc}
              alt={`${title} fullscreen view ${safeIndex + 1}`}
              fill
              sizes="95vw"
              className="object-contain"
            />
            <div className="absolute right-4 bottom-4 left-4 flex items-center justify-between rounded-xl bg-slate-900/85 px-4 py-2.5 text-xs font-semibold text-white backdrop-blur-md">
              <span className="line-clamp-1">{title}</span>
              <span className="shrink-0 font-mono text-amber-400">
                {safeIndex + 1} / {validImages.length}
              </span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
