"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Award, X } from "lucide-react";

export interface TrophyAwardItem {
  id: string;
  title: string;
  year: string;
  category: string;
  imageSrc: string;
}

export const trophyAwards: TrophyAwardItem[] = [
  {
    id: "iifa-2027",
    title: "Official Outdoor Media Partner for IIFA 2027",
    year: "2027",
    category: "International Partnership",
    imageSrc: "/media/awards/official-outdoor-media-partner-for-iifa-2027.webp",
  },
  {
    id: "dpita-2026",
    title: "DPITA The Pioneer Award 2026",
    year: "2026",
    category: "Industry Honour",
    imageSrc: "/media/awards/dpita-the-pioneer-award-2026.webp",
  },
  {
    id: "india-2030-conclave-2026",
    title:
      "India 2030 Leadership Conclave 2026 — Most Trusted Brand, Outdoor Media & Brand Communication",
    year: "2026",
    category: "Leadership & Trust",
    imageSrc:
      "/media/awards/india-2030-leadership-conclave-2026-most-trusted-brand-outdoor-media-and-brand-communication.webp",
  },
  {
    id: "international-content-creator-2026",
    title: "International Content Creator Award 2026",
    year: "2026",
    category: "Digital & Media",
    imageSrc: "/media/awards/international-content-creator-award-2026.webp",
  },
  {
    id: "international-iconic-2026",
    title: "International Iconic Awards 2026 — Co-Sponsored by Art Media Advertising",
    year: "2026",
    category: "Event Partnership",
    imageSrc:
      "/media/awards/international-iconic-awards-2026-award-co-sponsor-by-art-media-advertising.webp",
  },
  {
    id: "tedx-tcet-2026",
    title: "TEDx x TCET 2026",
    year: "2026",
    category: "Academic & Community",
    imageSrc: "/media/awards/tedx-x-tcet-2026.webp",
  },
  {
    id: "navratri-utsav-rangila-2026",
    title: "Navratri Utsav, Rangila 2026 — Guest of Honour",
    year: "2026",
    category: "Cultural Honour",
    imageSrc: "/media/awards/navratri-utsav-rangila-2026-guest-of-honour.webp",
  },
  {
    id: "goregaon-sport-club-2026",
    title:
      "Goregaon Sports Club — Token of Appreciation to Sponsor Art Media Advertising 2026",
    year: "2026",
    category: "Sponsorship",
    imageSrc:
      "/media/awards/goregaon-sport-club-token-of-appreciation-to-sponsor-art-media-advertising-2026.webp",
  },
  {
    id: "western-india-film-tv-lions-2026",
    title:
      "Appreciation Award — Western India Film & TV Producers' Association & Lions Club of Millennium Agarwal Eye Hospital 2026",
    year: "2026",
    category: "CSR & Community",
    imageSrc:
      "/media/awards/appreciation-award-from-western-india-film-and-tv-producers-association-and-lions-club-of-millennium-agarwal-eye-hospital-2026.webp",
  },
  {
    id: "iifa-25th-silver-jubilee-2025",
    title:
      "IIFA 25th Silver Jubilee Edition 2025 — Official Recognition of Support",
    year: "2025",
    category: "International Partnership",
    imageSrc:
      "/media/awards/iifa-proudly-recognizes-in-honor-of-support-for-the-25th-silver-jubilee-edition-of-iifa-weekend-and-awards-2025.webp",
  },
  {
    id: "talentrack-2025",
    title: "Talentrack Best Outdoor Agency Award 2025",
    year: "2025",
    category: "OOH Excellence",
    imageSrc: "/media/awards/talentrack-best-outdoor-agency-award-2025.webp",
  },
  {
    id: "international-iconic-ooh-2025",
    title: "International Iconic Awards 2025 — Best Outdoor Advertising",
    year: "2025",
    category: "OOH Excellence",
    imageSrc:
      "/media/awards/international-iconic-awards-2025-for-best-outdoor-advertising.webp",
  },
  {
    id: "et-edge-promising-brands-2025",
    title: "ET Edge Promising Brands 2025",
    year: "2025",
    category: "Brand Recognition",
    imageSrc: "/media/awards/et-edge-promising-brands-2025.webp",
  },
  {
    id: "dadasaheb-phalke-tv-2025",
    title: "Dadasaheb Phalke Indian Television Award 2025",
    year: "2025",
    category: "Entertainment & Media",
    imageSrc: "/media/awards/dadasaheb-phalke-indian-television-award-2025.webp",
  },
  {
    id: "panache-runway-2025",
    title: "Face of Panache Runway 2025 (Season 8)",
    year: "2025",
    category: "Fashion & Lifestyle",
    imageSrc: "/media/awards/face-of-panache-runway-2025-season-8-2025.webp",
  },
  {
    id: "world-record-excellence-england-2025",
    title: "World Record of Excellence, England 2025",
    year: "2025",
    category: "Global Honour",
    imageSrc: "/media/awards/world-record-of-excellence-england-2025.webp",
  },
  {
    id: "universal-eminence-2024",
    title: "Universal Eminence Awards 2024",
    year: "2024",
    category: "Industry Honour",
    imageSrc: "/media/awards/universal-eminence-awards-2024.webp",
  },
  {
    id: "rashtriya-seva-samman-2024",
    title: "Rashtriya Seva Samman 2024",
    year: "2024",
    category: "National Honour",
    imageSrc: "/media/awards/rashtriya-seva-samman-2024.webp",
  },
  {
    id: "goregaon-half-marathon-2024",
    title:
      "Goregaon Sports Club Half Marathon — Token of Appreciation Plaque 2024",
    year: "2024",
    category: "Community & Sports",
    imageSrc:
      "/media/awards/goregaon-sports-club-presents-half-marathon-token-of-appreciation-plaque-2024.webp",
  },
  {
    id: "dadasaheb-phalke-film-2023",
    title: "Dadasaheb Phalke Film Foundation Awards 2023",
    year: "2023",
    category: "Entertainment & Media",
    imageSrc: "/media/awards/dadasaheb-phalke-film-foundation-awards-2023.webp",
  },
  {
    id: "iconic-award-2023",
    title: "Iconic Award 2023",
    year: "2023",
    category: "Industry Honour",
    imageSrc: "/media/awards/iconic-award-2023.webp",
  },
  {
    id: "bharat-award-2022",
    title:
      "Bharat Award 2022 — Outstanding Achievements & Contribution for India",
    year: "2022",
    category: "National Honour",
    imageSrc:
      "/media/awards/bharat-award-2022-for-outstanding-achievements-and-contribution-for-india.webp",
  },
  {
    id: "abdul-hamid-awards-2022",
    title: "Abdul Hamid Awards 2022",
    year: "2022",
    category: "Industry Honour",
    imageSrc: "/media/awards/abdul-hamid-awards-2022.webp",
  },
  {
    id: "harmony-exchange",
    title: "Harmony Exchange Events & Entertainments — Appreciation for Support",
    year: "Archive",
    category: "Event Partnership",
    imageSrc:
      "/media/awards/harmony-exchange-events-and-entertainments-for-support.webp",
  },
];

export function AwardsGalleryClient() {
  const [selectedYear, setSelectedYear] = useState<string>("All");
  const [activeItem, setActiveItem] = useState<TrophyAwardItem | null>(null);
  const preview = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    if (activeItem) preview.current?.showModal();
  }, [activeItem]);

  const years = useMemo(() => {
    const unique = Array.from(new Set(trophyAwards.map((a) => a.year)));
    return ["All", ...unique];
  }, []);

  const filtered = useMemo(() => {
    if (selectedYear === "All") return trophyAwards;
    return trophyAwards.filter((a) => a.year === selectedYear);
  }, [selectedYear]);

  return (
    <div className="space-y-8">
      {/* Year filter pills */}
      <div
        className="flex flex-wrap items-center gap-2"
        role="group"
        aria-label="Filter awards by year"
      >
        {years.map((year) => {
          const active = selectedYear === year;
          return (
            <button
              key={year}
              type="button"
              aria-pressed={active}
              onClick={() => setSelectedYear(year)}
              className={`rounded-full px-4 py-2 text-xs font-semibold transition-all ${
                active
                  ? "bg-[#1668B2] text-white shadow-xs"
                  : "border border-slate-200 bg-white text-[#4B5563] hover:border-[#1668B2]/40 hover:text-[#1668B2]"
              }`}
            >
              {year}
            </button>
          );
        })}
      </div>

      {/* Trophy grid */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {filtered.map((award) => (
          <button
            key={award.id}
            type="button"
            onClick={() => setActiveItem(award)}
            className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200/80 bg-white text-left shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-[#1668B2]/40 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1668B2]"
          >
            <div className="relative aspect-[4/5] w-full overflow-hidden bg-slate-100">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={award.imageSrc}
                alt={award.title}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <span className="absolute right-3 top-3 rounded-full bg-white/95 px-2.5 py-1 font-mono text-[11px] font-bold text-[#10518C] shadow-xs backdrop-blur-xs">
                {award.year}
              </span>
            </div>

            <div className="flex flex-1 flex-col justify-between p-4">
              <div>
                <p className="inline-flex items-center gap-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[#1668B2]">
                  <Award className="h-3 w-3" aria-hidden="true" />
                  {award.category}
                </p>
                <h3 className="font-display mt-1.5 text-sm font-bold leading-snug text-[#0A0A0A]">
                  {award.title}
                </h3>
              </div>
            </div>
          </button>
        ))}
      </div>

      {/* Lightbox modal */}
      {activeItem ? (
        <dialog
          ref={preview}
          aria-label={activeItem.title}
          onClose={() => setActiveItem(null)}
          onClick={(event) => {
            if (event.target === event.currentTarget) event.currentTarget.close();
          }}
          className="m-auto max-h-[90vh] w-[calc(100%-2rem)] max-w-2xl overflow-auto rounded-2xl bg-white shadow-2xl backdrop:bg-[#080D18]/80 backdrop:backdrop-blur-xs"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[90vh] w-full max-w-2xl overflow-hidden rounded-2xl bg-white shadow-2xl"
          >
            <button
              type="button"
              onClick={() => preview.current?.close()}
              aria-label="Close trophy preview"
              className="absolute right-3 top-3 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-white/95 text-[#0A0A0A] shadow-md transition-colors hover:bg-[#EEF5FC] hover:text-[#1668B2]"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>

            <div className="max-h-[70vh] w-full overflow-hidden bg-slate-100">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={activeItem.imageSrc}
                alt={activeItem.title}
                className="mx-auto max-h-[70vh] w-full object-contain"
              />
            </div>

            <div className="border-t border-slate-100 p-5">
              <div className="flex items-center gap-2">
                <span className="rounded-full bg-[#EEF5FC] px-2.5 py-0.5 font-mono text-[11px] font-semibold text-[#1668B2]">
                  {activeItem.year}
                </span>
                <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#4B5563]">
                  {activeItem.category}
                </span>
              </div>
              <h3 className="font-display mt-2 text-lg font-bold text-[#0A0A0A]">
                {activeItem.title}
              </h3>
            </div>
          </div>
        </dialog>
      ) : null}
    </div>
  );
}
