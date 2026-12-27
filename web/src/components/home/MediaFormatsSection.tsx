"use client";

import { useState } from "react";
import { ManagedNextImage as Image } from "@/components/media/ManagedMedia";
import { ArrowRight, CheckCircle2, Maximize2 } from "lucide-react";
import { dealModels, mediaFormats } from "@/data/home";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Modal } from "@/components/ui/Modal";
import { EmptyState } from "@/components/ui/StateDisplay";
import type { MediaFormatCategory, MediaFormatItem } from "@/types/site";

const filterOptions: { id: MediaFormatCategory; label: string }[] = [
  { id: "all", label: "All Media Formats" },
  { id: "roadside", label: "Roadside & Highway" },
  { id: "transit", label: "Transit & Commuter" },
  { id: "street", label: "Street Furniture" },
];

export function MediaFormatsSection() {
  const [selectedCategory, setSelectedCategory] =
    useState<MediaFormatCategory>("all");
  const [previewItem, setPreviewItem] = useState<MediaFormatItem | null>(null);

  const visibleFormats =
    selectedCategory === "all"
      ? mediaFormats
      : mediaFormats.filter((item) => item.category === selectedCategory);

  return (
    <section
      id="media-formats"
      className="bg-[#080D18] py-16 text-white sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          theme="dark"
          eyebrow="Media Portfolio & Formats"
          title="Pan-India Outdoor"
          accentWord="Formats"
          description="High-impact formats from our brand showcase — spanning expressway hoardings, arterial gantries, bus shelters, pole kiosks, and commuter rail networks."
        />

        {/* Category Filter Tabs */}
        <div
          role="group"
          aria-label="Filter media formats"
          className="mt-8 flex flex-wrap gap-2.5"
        >
          {filterOptions.map((option) => {
            const active = selectedCategory === option.id;
            return (
              <button
                key={option.id}
                type="button"
                aria-pressed={active}
                onClick={() => setSelectedCategory(option.id)}
                className={`rounded-full px-4 py-2 text-xs font-semibold transition-all sm:text-sm ${
                  active
                    ? "bg-[#1668B2] text-white"
                    : "border border-white/15 bg-white/5 text-slate-300 hover:border-white/30 hover:text-white"
                }`}
              >
                {option.label}
              </button>
            );
          })}
        </div>

        {/* Format Cards */}
        {visibleFormats.length === 0 ? (
          <div className="mt-8">
            <EmptyState
              title="No media formats in this category"
              description="Try selecting another category filter to view available Art Media Pvt Ltd formats."
            />
          </div>
        ) : (
          <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {visibleFormats.map((item) => (
              <article
                key={item.id}
                className="group flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-white/[0.04] transition-all hover:border-[#60A5FA]/50 hover:bg-white/[0.06]"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-900">
                  <Image
                    src={item.imageSrc}
                    alt={item.imageAlt}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#080D18]/80 via-transparent to-transparent"
                  />
                  <span className="absolute left-3.5 top-3.5 rounded-full bg-[#080D18]/80 px-3 py-1 text-[11px] font-semibold text-[#93C5FD] backdrop-blur-xs">
                    {item.categoryLabel}
                  </span>
                  <button
                    type="button"
                    onClick={() => setPreviewItem(item)}
                    aria-label={`Inspect ${item.title}`}
                    className="absolute bottom-3 right-3 inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/25 bg-[#080D18]/75 text-white transition-colors hover:bg-[#1668B2]"
                  >
                    <Maximize2 className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>

                <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
                  <div>
                    <h3 className="font-display text-lg font-bold text-white">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-300">
                      {item.summary}
                    </p>
                  </div>

                  <div className="mt-5 flex flex-wrap gap-1.5 border-t border-white/10 pt-4">
                    {item.highlights.map((highlight) => (
                      <span
                        key={highlight}
                        className="rounded-md bg-white/10 px-2.5 py-1 text-[11px] font-medium text-slate-200"
                      >
                        {highlight}
                      </span>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}

        {/* Commercial Deal Models highlighted in official AV */}
        <div className="mt-14 border-t border-white/10 pt-12">
          <div className="mb-6">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#93C5FD]">
              Commercial Engagement
            </p>
            <h3 className="mt-2 font-display text-2xl font-bold text-white sm:text-3xl">
              Cost-Effective Campaign Structures
            </h3>
          </div>

          <div className="grid gap-6 lg:grid-cols-2">
            {dealModels.map((deal) => (
              <div
                key={deal.title}
                className="flex flex-col justify-between rounded-2xl border border-white/12 bg-white/[0.04] p-6 sm:p-8"
              >
                <div>
                  <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[#93C5FD]">
                    {deal.subtitle}
                  </span>
                  <h4 className="mt-2 font-display text-xl font-bold text-white sm:text-2xl">
                    {deal.title}
                  </h4>
                  <p className="mt-3 text-sm leading-relaxed text-slate-300">
                    {deal.description}
                  </p>
                  <ul className="mt-5 space-y-2.5">
                    {deal.points.map((point) => (
                      <li
                        key={point}
                        className="flex items-start gap-2.5 text-sm text-slate-200"
                      >
                        <CheckCircle2
                          className="mt-0.5 h-4 w-4 shrink-0 text-[#60A5FA]"
                          aria-hidden="true"
                        />
                        {point}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 pt-2">
                  <a
                    href="#contact"
                    className="inline-flex items-center gap-2 text-sm font-bold text-[#93C5FD] transition-colors hover:text-white"
                  >
                    Discuss {deal.title}
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Lightbox Modal for Format Inspection */}
      <Modal
        open={Boolean(previewItem)}
        onClose={() => setPreviewItem(null)}
        title={previewItem?.title ?? ""}
        subtitle={previewItem?.categoryLabel}
        maxWidthClass="max-w-3xl"
        darkSurface
      >
        {previewItem ? (
          <div className="space-y-4">
            <div className="relative aspect-[16/9] w-full overflow-hidden rounded-xl border border-white/10">
              <Image
                src={previewItem.imageSrc}
                alt={previewItem.imageAlt}
                fill
                className="object-cover"
              />
            </div>
            <p className="text-sm leading-relaxed text-slate-300">
              {previewItem.summary}
            </p>
            <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-4">
              <div className="flex flex-wrap gap-2">
                {previewItem.highlights.map((h) => (
                  <span
                    key={h}
                    className="rounded-full bg-white/10 px-3 py-1 text-xs font-medium text-slate-200"
                  >
                    {h}
                  </span>
                ))}
              </div>
              <a
                href="#contact"
                onClick={() => setPreviewItem(null)}
                className="inline-flex items-center gap-2 rounded-full bg-[#1668B2] px-5 py-2.5 text-xs font-bold text-white hover:bg-[#10518C]"
              >
                Request Format Availability
                <ArrowRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        ) : null}
      </Modal>
    </section>
  );
}
