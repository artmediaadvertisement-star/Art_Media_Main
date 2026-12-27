"use client";

import { ManagedImg } from "@/components/media/ManagedMedia";
import { useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, Images } from "lucide-react";
import { LayoutGrid, type LayoutGridCard } from "@/components/ui/layout-grid";

export interface PortfolioPhoto {
  id: string;
  title: string;
  summary: string;
  category: string;
  categoryLabel: string;
  imageSrc: string;
  imageAlt: string;
  industry: string;
  services?: string[];
}

export interface PortfolioGroup {
  name: string;
  subtitle?: string;
  photos: PortfolioPhoto[];
  coverId?:string|null;
}

function getBentoSpan(index: number, total: number): string {
  const remainder = total % 2;
  if (remainder === 1 && index === total - 1) {
    return "md:col-span-3";
  }
  const pairIndex = Math.floor(index / 2);
  const posInPair = index % 2;
  if (pairIndex % 2 === 0) {
    return posInPair === 0 ? "md:col-span-2" : "md:col-span-1";
  }
  return posInPair === 0 ? "md:col-span-1" : "md:col-span-2";
}

function SmoothCoverImage({
  src,
  alt,
  priority,
}: {
  src: string;
  alt: string;
  priority?: boolean;
}) {
  const [loaded, setLoaded] = useState(false);

  return (
    <>
      {!loaded && (
        <div
          aria-hidden="true"
          className="absolute inset-0 animate-pulse bg-gradient-to-r from-[#E6EEF5] via-[#F4F8FC] to-[#E6EEF5]"
        />
      )}
      <ManagedImg
        src={src}
        alt={alt}
        loading={priority ? "eager" : "lazy"}
        fetchPriority={priority ? "high" : "auto"}
        decoding="async"
        ref={(image) => { if (image?.complete) setLoaded(true); }}
        onLoad={() => setLoaded(true)}
        onError={() => setLoaded(true)}
        className={`h-full w-full object-cover object-center transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105 ${
          loaded ? "opacity-100" : "opacity-0"
        }`}
      />
    </>
  );
}

export function PortfolioGallery({ groups }: { groups: PortfolioGroup[] }) {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const topRef = useRef<HTMLDivElement | null>(null);

  const activeGroup = selectedCategory
    ? groups.find((g) => g.name === selectedCategory) ?? null
    : null;

  function openCategory(name: string) {
    setSelectedCategory(name);
    requestAnimationFrame(() => {
      topRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  }

  function closeCategory() {
    setSelectedCategory(null);
    requestAnimationFrame(() => {
      topRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  }

  return (
    <div ref={topRef} className="scroll-mt-24">
      <AnimatePresence mode="wait" initial={false}>
        {!activeGroup ? (
          /* LEVEL 1: Categorized Single Cover Cards */
          <motion.div
            key="category-overview"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="space-y-6"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#64748B]">
                Select an industry to explore campaigns
              </p>
            </div>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {groups.map((group) => {
                const cover = group.photos.find(p=>p.id===group.coverId)??group.photos[0];
                return (
                  <button
                    key={group.name}
                    type="button"
                    onClick={() => openCategory(group.name)}
                    className="group flex flex-col overflow-hidden rounded-2xl border border-[#DCE6EF] bg-white text-left shadow-[0_12px_32px_-22px_rgba(16,38,56,0.18)] transition-all duration-300 hover:-translate-y-1 hover:border-[#1668B2] hover:shadow-[0_22px_44px_-20px_rgba(22,104,178,0.28)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1668B2] focus-visible:ring-offset-2"
                  >
                    {/* Single Cover Image with Shimmer Skeleton + Smooth Fade-In */}
                    <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#EEF5FC]">
                      {cover && (
                        <SmoothCoverImage
                          src={cover.imageSrc}
                          alt={cover.imageAlt || group.name}
                        />
                      )}
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#080D18]/45 via-transparent to-transparent opacity-60 transition-opacity duration-300 group-hover:opacity-80"
                      />
                      <span className="absolute right-3 top-3 inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-[#080D18]/65 px-3 py-1 text-[11px] font-bold text-white backdrop-blur-md">
                        <Images className="h-3.5 w-3.5 text-[#38BDF8]" aria-hidden="true" />
                        {group.photos.length}
                      </span>
                    </div>

                    {/* Footer Row */}
                    <div className="flex flex-1 items-center justify-between gap-3 px-5 py-4">
                      <h3 className="responsive-gallery-title font-display min-w-0 truncate text-base font-bold tracking-tight text-[#0A0A0A] transition-colors group-hover:text-[#1668B2]">
                        {group.name}
                      </h3>

                      <span className="shrink-0 rounded-full border border-[#1668B2]/35 bg-[#EEF5FC] px-3.5 py-1.5 text-xs font-bold text-[#1668B2] transition-all duration-200 group-hover:border-[#1668B2] group-hover:bg-[#1668B2] group-hover:text-white">
                        View Gallery
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </motion.div>
        ) : (
          /* LEVEL 2: Expanded Category LayoutGrid Gallery */
          <motion.div
            key={`category-detail-${activeGroup.name}`}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="space-y-6"
          >
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#E5ECF2] pb-5">
              <div className="space-y-1.5">
                <button
                  type="button"
                  onClick={closeCategory}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#DCE6EF] bg-[#F8FAFC] px-3.5 py-1.5 text-xs font-bold text-[#1668B2] transition-colors hover:border-[#1668B2] hover:bg-[#EEF5FC]"
                >
                  <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                  All Project Categories
                </button>
                <h2 className="font-display pt-1 text-2xl font-bold tracking-tight text-[#0A0A0A] sm:text-3xl">
                  {activeGroup.name}
                </h2>
              </div>

              <span className="inline-flex items-center rounded-full border border-[#D4E3F0] bg-[#EEF5FC] px-4 py-1.5 text-xs font-bold text-[#1668B2]">
                {activeGroup.photos.length}{" "}
                {activeGroup.photos.length === 1 ? "campaign" : "campaigns"}
              </span>
            </div>

            <LayoutGrid
              cards={activeGroup.photos.map(
                (photo, idx): LayoutGridCard => ({
                  id: `${activeGroup.name}-${photo.id}`,
                  title: photo.title,
                  subtitle: photo.categoryLabel || activeGroup.name,
                  thumbnail: photo.imageSrc,
                  imageAlt: photo.imageAlt || photo.title,
                  className: getBentoSpan(idx, activeGroup.photos.length),
                  content: (
                    <div className="max-w-2xl space-y-3">
                      <div className="flex flex-wrap items-center gap-2">
                        {photo.categoryLabel && (
                          <span className="inline-flex items-center rounded-full border border-white/25 bg-[#1668B2]/85 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-white backdrop-blur-sm">
                            {photo.categoryLabel}
                          </span>
                        )}
                        {photo.industry && (
                          <span className="inline-flex items-center rounded-full border border-white/20 bg-white/15 px-3 py-1 text-[11px] font-semibold text-white backdrop-blur-sm">
                            {photo.industry}
                          </span>
                        )}
                      </div>
                      <h3 className="font-display text-2xl font-bold leading-tight text-white sm:text-3xl">
                        {photo.title}
                      </h3>
                    </div>
                  ),
                })
              )}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
