"use client";

import { ManagedImg } from "@/components/media/ManagedMedia";
import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, Images, X } from "lucide-react";

export interface TransitPhoto {
  id: string;
  title: string;
  imageSrc: string;
  imageAlt: string;
  caption: string;
}

export interface TransitCategory {
  id: string;
  title: string;
  subtitle: string;
  coverSrc: string;
  coverAlt: string;
  photos: TransitPhoto[];
}

export function TransitCategoryGallery({
  categories,
}: {
  categories: TransitCategory[];
}) {
  const [activeCategory, setActiveCategory] = useState<TransitCategory | null>(
    null,
  );
  const [activeIndex, setActiveIndex] = useState(0);

  const openCategory = (category: TransitCategory) => {
    setActiveCategory(category);
    setActiveIndex(0);
  };

  const closeGallery = () => {
    setActiveCategory(null);
    setActiveIndex(0);
  };

  const showPrev = () => {
    if (!activeCategory) return;
    setActiveIndex(
      (prev) =>
        (prev - 1 + activeCategory.photos.length) %
        activeCategory.photos.length,
    );
  };

  const showNext = () => {
    if (!activeCategory) return;
    setActiveIndex((prev) => (prev + 1) % activeCategory.photos.length);
  };

  useEffect(() => {
    if (!activeCategory) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeGallery();
      if (e.key === "ArrowLeft") showPrev();
      if (e.key === "ArrowRight") showNext();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeCategory]);

  const currentPhoto = activeCategory?.photos[activeIndex];

  return (
    <>
      <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
        {categories.map((category) => (
          <button
            key={category.id}
            type="button"
            onClick={() => openCategory(category)}
            className="group flex flex-col overflow-hidden rounded-2xl border border-[#cbdce8] bg-white text-left shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#1469b3] hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1469b3]"
          >
            <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-100">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <ManagedImg
                src={category.coverSrc}
                loading="lazy"
                decoding="async"
                alt={category.coverAlt}
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <span className="absolute right-3 top-3 inline-flex items-center gap-1.5 rounded-full bg-[#081A2E]/80 px-3 py-1 text-xs font-semibold text-white backdrop-blur-sm">
                <Images className="h-3.5 w-3.5" aria-hidden="true" />
                {category.photos.length}{" "}
                {category.photos.length === 1 ? "photo" : "photos"}
              </span>
            </div>
            <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
              <div>
                <h3 className="font-display text-xl font-bold text-[#0E4D8A] transition-colors group-hover:text-[#1469b3]">
                  {category.title}
                </h3>
                <p className="mt-1.5 text-sm text-[#36556d]">
                  {category.subtitle}
                </p>
              </div>
              <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-[#1469b3]">
                View gallery <span aria-hidden="true">→</span>
              </span>
            </div>
          </button>
        ))}
      </div>

      {activeCategory && currentPhoto && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${activeCategory.title} gallery`}
          className="responsive-gallery-overlay fixed inset-0 z-50 flex items-center justify-center bg-[#07121d]/90 p-4 backdrop-blur-sm sm:p-6"
          onClick={closeGallery}
        >
          <div
            className="responsive-gallery-panel relative flex max-h-[92vh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-slate-200 px-5 py-3.5 sm:px-6">
              <div>
                <h3 className="font-display text-lg font-bold text-[#0E4D8A] sm:text-xl">
                  {activeCategory.title}
                </h3>
                <p className="text-xs text-[#36556d] sm:text-sm">
                  {currentPhoto.title} — {activeIndex + 1} /{" "}
                  {activeCategory.photos.length}
                </p>
              </div>
              <button
                type="button"
                onClick={closeGallery}
                aria-label="Close gallery"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 text-[#081A2E] transition-colors hover:bg-slate-100"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            {/* Active Image */}
            <div className="responsive-gallery-image relative flex min-h-[260px] flex-1 items-center justify-center bg-[#0b1623] p-3 sm:p-5">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <ManagedImg
                src={currentPhoto.imageSrc}
                decoding="async"
                alt={currentPhoto.imageAlt}
                className="max-h-[60vh] w-auto max-w-full rounded-lg object-contain"
              />
              {activeCategory.photos.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={showPrev}
                    aria-label="Previous image"
                    className="absolute left-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-[#081A2E] shadow-md transition-colors hover:bg-white sm:left-5"
                  >
                    <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={showNext}
                    aria-label="Next image"
                    className="absolute right-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-[#081A2E] shadow-md transition-colors hover:bg-white sm:right-5"
                  >
                    <ChevronRight className="h-5 w-5" aria-hidden="true" />
                  </button>
                </>
              )}
            </div>

            {/* Caption & Thumbnails */}
            <div className="border-t border-slate-200 bg-white px-5 py-3.5 sm:px-6">
              <p className="text-sm text-[#102638]">{currentPhoto.caption}</p>
              {activeCategory.photos.length > 1 && (
                <div className="mt-3 flex gap-2 overflow-x-auto pb-1">
                  {activeCategory.photos.map((photo, idx) => (
                    <button
                      key={photo.id}
                      type="button"
                      onClick={() => setActiveIndex(idx)}
                      aria-label={`View ${photo.title}`}
                      className={`h-14 w-20 shrink-0 overflow-hidden rounded-lg border-2 transition-all ${
                        idx === activeIndex
                          ? "border-[#1469b3] opacity-100"
                          : "border-transparent opacity-60 hover:opacity-100"
                      }`}
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <ManagedImg
                        src={photo.imageSrc}
                        loading="lazy"
                        decoding="async"
                        fetchPriority="low"
                        alt={photo.imageAlt}
                        className="h-full w-full object-cover"
                      />
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
