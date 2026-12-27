"use client";

import { ManagedImg } from "@/components/media/ManagedMedia";
import { ManagedNextImage as Image } from "@/components/media/ManagedMedia";
import Link from "next/link";
import {
  ArrowRight,
  Building2,
  Check,
  Globe,
  Megaphone,
  Sparkles,
} from "lucide-react";
import { solutionVerticals } from "@/data/home";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { SolutionVerticalId } from "@/types/site";

export type SolutionPhotos = Partial<Record<SolutionVerticalId, {
  id: string;
  title: string;
  imageSrc: string;
  imageAlt: string;
}[]>>;

interface SolutionsSectionProps {
  photos: SolutionPhotos;
  activeVertical: SolutionVerticalId;
  onSelectVertical: (id: SolutionVerticalId) => void;
  onInquireVertical: (id: SolutionVerticalId) => void;
}

const verticalIcons: Record<SolutionVerticalId, typeof Megaphone> = {
  "outdoor-advertising": Megaphone,
  "indoor-advertising": Building2,
  "digital-marketing": Globe,
  "events-entertainment": Sparkles,
};

export function SolutionsSection({
  photos,
  activeVertical,
  onSelectVertical,
  onInquireVertical,
}: SolutionsSectionProps) {
  const selected =
    solutionVerticals.find((v) => v.id === activeVertical) ?? solutionVerticals[0];
  const SelectedIcon = verticalIcons[selected.id];
  const examples = photos[selected.id] ?? [];

  return (
    <section id="solutions" className="bg-[#F6F8FB] py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Our Solutions"
          title="Four Integrated"
          accentWord="Advertising Verticals"
          description="Select a business vertical below to inspect our media formats, campaign capabilities, and execution focus."
        />

        {/* 4-Card Interactive Selector Grid */}
        <div
          role="tablist"
          aria-label="Advertising solution verticals"
          className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4"
        >
          {solutionVerticals.map((vertical) => {
            const Icon = verticalIcons[vertical.id];
            const isSelected = vertical.id === selected.id;

            return (
              <button
                key={vertical.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => onSelectVertical(vertical.id)}
                className={`group flex flex-col justify-between rounded-2xl border p-5 text-left transition-all ${
                  isSelected
                    ? "border-[#1668B2] bg-[#1668B2] text-white shadow-lg"
                    : "border-slate-200 bg-white text-[#0A0A0A] hover:border-[#1668B2]/50 hover:shadow-md"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span
                      className={`flex h-10 w-10 items-center justify-center rounded-xl transition-colors ${
                        isSelected
                          ? "bg-white/15 text-white"
                          : "bg-[#EEF5FC] text-[#1668B2] group-hover:bg-[#1668B2] group-hover:text-white"
                      }`}
                    >
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <span
                      className={`font-display text-xs font-bold tracking-widest ${
                        isSelected ? "text-[#EEF5FC]" : "text-slate-400"
                      }`}
                    >
                      {vertical.number}
                    </span>
                  </div>

                  <h3 className="mt-4 font-display text-lg font-bold leading-snug">
                    {vertical.title}
                  </h3>
                  <p
                    className={`mt-1.5 text-xs leading-relaxed ${
                      isSelected ? "text-slate-100" : "text-[#4B5563]"
                    }`}
                  >
                    {vertical.tagline}
                  </p>
                </div>

                <span
                  className={`mt-5 inline-flex items-center gap-1.5 text-xs font-bold ${
                    isSelected ? "text-white" : "text-[#1668B2]"
                  }`}
                >
                  {isSelected ? "Viewing Details" : "Explore Vertical"}
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
              </button>
            );
          })}
        </div>

        {/* Active Vertical Spotlight Panel */}
        <div
          role="tabpanel"
          aria-label={selected.title}
          className="mt-6 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm"
        >
          <div className="grid lg:grid-cols-12">
            <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-7 lg:p-10">
              <div>
                <div className="inline-flex items-center gap-2 rounded-full bg-[#EEF5FC] px-3 py-1 text-xs font-semibold text-[#1668B2]">
                  <SelectedIcon className="h-3.5 w-3.5" aria-hidden="true" />
                  Vertical {selected.number}
                </div>
                <h3 className="mt-4 font-display text-2xl font-bold text-[#0E4D8A] sm:text-3xl">
                  {selected.title}
                </h3>
                <p className="mt-3 text-base leading-relaxed text-[#4B5563]">
                  {selected.description}
                </p>

                <div className="mt-6">
                  <h4 className="text-xs font-bold uppercase tracking-[0.14em] text-[#0E4D8A]">
                    Key Formats &amp; Deliverables
                  </h4>
                  <ul className="mt-3 grid gap-2.5 sm:grid-cols-2">
                    {selected.formats.map((format) => (
                      <li
                        key={format}
                        className="flex items-center gap-2.5 rounded-xl border border-slate-100 bg-[#F6F8FB] px-3.5 py-2.5 text-sm font-medium text-[#0A0A0A]"
                      >
                        <Check
                          className="h-4 w-4 shrink-0 text-[#1668B2]"
                          aria-hidden="true"
                        />
                        {format}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-slate-100 pt-6">
                <p className="text-xs font-medium text-[#4B5563]">
                  <span className="font-bold text-[#0A0A0A]">Best Suited For: </span>
                  {selected.idealFor}
                </p>
                <a
                  href="#contact"
                  onClick={() => onInquireVertical(selected.id)}
                  className="inline-flex items-center gap-2 rounded-full bg-[#1668B2] px-5 py-2.5 text-sm font-bold text-white transition-colors hover:bg-[#10518C]"
                >
                  Plan {selected.shortTitle} Campaign
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>

            {/* Right Visual / Architectural Summary */}
            <div className="relative min-h-[260px] bg-[#080D18] lg:col-span-5">
              {selected.imageSrc ? (
                <>
                  <Image
                    src={selected.imageSrc}
                    alt={selected.imageAlt ?? selected.title}
                    fill
                    className="object-cover"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#080D18]/80 via-[#080D18]/20 to-transparent"
                  />
                  <div className="absolute bottom-5 left-5 right-5 rounded-xl border border-white/15 bg-[#080D18]/75 p-4 text-white backdrop-blur-xs">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#93C5FD]">
                      Art Media Pvt Ltd Execution
                    </p>
                    <p className="mt-1 text-sm font-medium text-slate-100">
                      {selected.tagline}
                    </p>
                  </div>
                </>
              ) : (
                <div className="flex h-full flex-col justify-between bg-[#080D18] p-8 text-white">
                  <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[#1668B2] text-white">
                    <SelectedIcon className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <div className="space-y-3">
                    <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#93C5FD]">
                      360° Agency Integration
                    </p>
                    <p className="font-display text-2xl font-bold leading-snug">
                      {selected.tagline}
                    </p>
                    <p className="text-sm leading-relaxed text-slate-300">
                      Combined seamlessly with our Mumbai &amp; pan-India physical media
                      footprint to maximize brand recall and audience engagement.
                    </p>
                  </div>
                  <div className="border-t border-white/10 pt-4 text-xs text-slate-400">
                    Art Media Pvt Ltd — Integrated Planning Desk
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
        {examples.length > 0 && (
          <div className="mt-6 grid gap-4 sm:grid-cols-3">
            {examples.map(photo => (
              <Link key={photo.id} href={"/projects/" + photo.id}
                className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
                <ManagedImg loading="lazy" className="aspect-[16/10] w-full object-cover"
                  width={640} height={400} src={photo.imageSrc} alt={photo.imageAlt} />
                <span className="block px-4 py-3 text-sm font-semibold">{photo.title}</span>
              </Link>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
