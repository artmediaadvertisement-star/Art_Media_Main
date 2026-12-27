"use client";

import { ManagedImg } from "@/components/media/ManagedMedia";
import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, Images, X } from "lucide-react";

export interface EventPhotoItem {
  id: string;
  src: string;
  alt: string;
  caption?: string;
}

export function EventsPhotoGrid({ photos, coverId }: { photos: EventPhotoItem[]; coverId?: string|null }) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  useEffect(() => {
    if (activeIndex === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveIndex(null);
      if (e.key === "ArrowRight") {
        setActiveIndex((prev) =>
          prev === null ? null : (prev + 1) % photos.length,
        );
      }
      if (e.key === "ArrowLeft") {
        setActiveIndex((prev) =>
          prev === null ? null : (prev - 1 + photos.length) % photos.length,
        );
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [activeIndex, photos.length]);

  if (photos.length === 0) return null;

  const activePhoto = activeIndex !== null ? photos[activeIndex] : null;
  const heroPhoto = photos.find(p=>p.id===coverId) ?? photos[0]!;
  const previewThumbs = photos.filter(p=>p.id!==heroPhoto.id).slice(0,4).filter(
    (item): item is EventPhotoItem => Boolean(item),
  );

  return (
    <>
      {/* Single Full-Width Interactive Gallery Showcase Card */}
      <div className="mt-8 overflow-hidden rounded-3xl border border-[#DCE6EF] bg-white shadow-[0_20px_50px_-24px_rgba(8,26,46,0.18)]">
        <div className="grid grid-cols-1 gap-2 overflow-hidden p-2 lg:h-[440px] lg:grid-cols-12 xl:h-[480px]">
          {/* Primary cover photo */}
          <button
            type="button"
            onClick={() => setActiveIndex(photos.indexOf(heroPhoto))}
            className="group relative aspect-[16/10] min-h-0 w-full cursor-pointer overflow-hidden rounded-2xl bg-[#081A2E] lg:col-span-6 lg:aspect-auto lg:h-full"
            aria-label="Open events photo gallery"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <ManagedImg
              src={heroPhoto.src}
              alt={heroPhoto.alt}
              className="h-full w-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-105"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-[#081A2E]/75 via-transparent to-transparent"
            />
            <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between gap-3 text-left text-white">
              <div>
                <p className="font-display text-lg font-extrabold leading-tight sm:text-xl">
                  Event Highlights
                </p>
                <p className="mt-0.5 text-xs text-white/80">
                  Live stage moments, brand showcases &amp; award honours
                </p>
              </div>
              <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-white/95 px-3.5 py-1.5 text-xs font-bold text-[#081A2E] shadow-sm">
                <Images className="h-3.5 w-3.5 text-[#1469b3]" aria-hidden="true" />
                {photos.length} photos
              </span>
            </div>
          </button>

          {/* 2x2 preview collage */}
          <div className="grid min-h-0 grid-cols-2 gap-2 lg:col-span-6 lg:h-full lg:grid-rows-2">
            {previewThumbs.map((photo, idx) => {
              const photoIdx = photos.indexOf(photo);
              const isLast = idx === previewThumbs.length - 1;
              return (
                <button
                  key={photo.id}
                  type="button"
                  onClick={() => setActiveIndex(photoIdx >= 0 ? photoIdx : 0)}
                  className="group relative aspect-[4/3] min-h-0 w-full cursor-pointer overflow-hidden rounded-2xl bg-[#081A2E] lg:aspect-auto lg:h-full"
                  aria-label={`View photo ${photoIdx + 1} of ${photos.length}`}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <ManagedImg
                    src={photo.src}
                    alt={photo.alt}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-105"
                  />
                  {isLast && photos.length > 5 ? (
                    <div className="absolute inset-0 flex flex-col items-center justify-center bg-[#081A2E]/65 text-white backdrop-blur-[1px] transition-colors group-hover:bg-[#1469b3]/75">
                      <span className="font-display text-2xl font-extrabold sm:text-3xl">
                        +{photos.length - 5}
                      </span>
                      <span className="mt-0.5 text-xs font-semibold uppercase tracking-wider text-white/90">
                        View All Photos
                      </span>
                    </div>
                  ) : null}
                </button>
              );
            })}
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-end gap-4 border-t border-[#E2E8F0] bg-[#F8FAFC] px-6 py-4">
          <button
            type="button"
            onClick={() => setActiveIndex(0)}
            className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#1469b3] px-5 py-2 text-xs font-bold uppercase tracking-wider text-white transition-colors hover:bg-[#10518C]"
          >
            <Images className="h-3.5 w-3.5" aria-hidden="true" />
            Open Gallery
          </button>
        </div>
      </div>

      {/* Full-Screen Lightbox Viewer */}
      {activePhoto && activeIndex !== null ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activePhoto.alt}
          onClick={() => setActiveIndex(null)}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#081A2E]/95 p-4 backdrop-blur-sm"
        >
          <button
            type="button"
            onClick={() => setActiveIndex(null)}
            aria-label="Close photo preview"
            className="absolute right-4 top-4 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-white/15 text-white transition-colors hover:bg-white hover:text-[#081A2E]"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>

          <button
            type="button"
            aria-label="Previous photo"
            onClick={(e) => {
              e.stopPropagation();
              setActiveIndex((activeIndex - 1 + photos.length) % photos.length);
            }}
            className="absolute left-3 top-1/2 flex h-11 w-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-white/15 text-white transition-colors hover:bg-white hover:text-[#081A2E] sm:left-6"
          >
            <ChevronLeft className="h-6 w-6" aria-hidden="true" />
          </button>

          <button
            type="button"
            aria-label="Next photo"
            onClick={(e) => {
              e.stopPropagation();
              setActiveIndex((activeIndex + 1) % photos.length);
            }}
            className="absolute right-3 top-1/2 flex h-11 w-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-white/15 text-white transition-colors hover:bg-white hover:text-[#081A2E] sm:right-6"
          >
            <ChevronRight className="h-6 w-6" aria-hidden="true" />
          </button>

          <div
            onClick={(e) => e.stopPropagation()}
            className="flex max-h-[82vh] max-w-5xl flex-col items-center overflow-hidden rounded-2xl bg-[#081A2E] shadow-2xl"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <ManagedImg
              src={activePhoto.src}
              alt={activePhoto.alt}
              className="max-h-[70vh] w-auto max-w-full object-contain"
            />
            <div className="flex w-full items-center justify-between gap-4 border-t border-white/10 px-5 py-3 text-xs text-white/85 sm:text-sm">
              <span>{activePhoto.caption || activePhoto.alt}</span>
              <span className="shrink-0 font-mono font-bold text-[#BAE6FD]">
                {activeIndex + 1} / {photos.length}
              </span>
            </div>
          </div>

          {/* Thumbnail strip */}
          <div
            onClick={(e) => e.stopPropagation()}
            className="mt-4 flex max-w-5xl gap-2 overflow-x-auto pb-1"
          >
            {photos.map((thumb, idx) => (
              <button
                key={thumb.id}
                type="button"
                onClick={() => setActiveIndex(idx)}
                className={`h-12 w-16 shrink-0 cursor-pointer overflow-hidden rounded-lg border-2 transition-all ${
                  idx === activeIndex
                    ? "border-[#38BDF8] opacity-100 scale-105"
                    : "border-transparent opacity-55 hover:opacity-100"
                }`}
                aria-label={`Jump to photo ${idx + 1}`}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <ManagedImg
                  src={thumb.src}
                  alt=""
                  className="h-full w-full object-cover object-top"
                />
              </button>
            ))}
          </div>
        </div>
      ) : null}
    </>
  );
}
