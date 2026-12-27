"use client";

import { ManagedImg } from "@/components/media/ManagedMedia";
import { useEffect, useMemo, useRef, useState } from "react";
import { motion } from "framer-motion";
import { Award, X } from "lucide-react";

export type IndustryGroup = string;

export interface TrophyAwardItem {
  id: string;
  title: string;
  year: string;
  category: string;
  industry: IndustryGroup;
  imageSrc: string;
  imageAlt?: string;
  isCover?: boolean;
}

const INDUSTRY_ORDER: IndustryGroup[] = [
  "Outdoor & Industry Leadership",
  "Entertainment, Film & Media",
  "National & Civic Honours",
  "Community, Sports & CSR",
];

const INDUSTRY_DESCRIPTIONS: Record<IndustryGroup, string> = {
  "Outdoor & Industry Leadership":
    "Recognitions for OOH excellence, brand trust, business leadership, and global achievement",
  "Entertainment, Film & Media":
    "Official media partnerships and honours across cinema, television, digital creators, and fashion",
  "National & Civic Honours":
    "National recognition celebrating service, contribution, and public impact across India",
  "Community, Sports & CSR":
    "Cultural, academic, sports sponsorship, and social welfare appreciations",
};

export const trophyAwards: TrophyAwardItem[] = [
  {
    id: "iifa-2027",
    title: "Official Outdoor Media Partner for IIFA 2027",
    year: "2027",
    category: "International Partnership",
    industry: "Entertainment, Film & Media",
    imageSrc: "/media/awards/official-outdoor-media-partner-for-iifa-2027.webp",
  },
  {
    id: "dpita-2026",
    title: "DPITA The Pioneer Award 2026",
    year: "2026",
    category: "Industry Honour",
    industry: "Outdoor & Industry Leadership",
    imageSrc: "/media/awards/dpita-the-pioneer-award-2026.webp",
  },
  {
    id: "india-2030-conclave-2026",
    title:
      "India 2030 Leadership Conclave 2026 - Most Trusted Brand, Outdoor Media & Brand Communication",
    year: "2026",
    category: "Leadership & Trust",
    industry: "Outdoor & Industry Leadership",
    imageSrc:
      "/media/awards/india-2030-leadership-conclave-2026-most-trusted-brand-outdoor-media-and-brand-communication.webp",
  },
  {
    id: "international-content-creator-2026",
    title: "International Content Creator Award 2026",
    year: "2026",
    category: "Digital & Media",
    industry: "Entertainment, Film & Media",
    imageSrc: "/media/awards/international-content-creator-award-2026.webp",
  },
  {
    id: "international-iconic-2026",
    title: "International Iconic Awards 2026 - Co-Sponsored by Art Media Advertising",
    year: "2026",
    category: "Event Partnership",
    industry: "Entertainment, Film & Media",
    imageSrc:
      "/media/awards/international-iconic-awards-2026-award-co-sponsor-by-art-media-advertising.webp",
  },
  {
    id: "tedx-tcet-2026",
    title: "TEDx x TCET 2026",
    year: "2026",
    category: "Academic & Community",
    industry: "Community, Sports & CSR",
    imageSrc: "/media/awards/tedx-x-tcet-2026.webp",
  },
  {
    id: "navratri-utsav-rangila-2026",
    title: "Navratri Utsav, Rangila 2026 - Guest of Honour",
    year: "2026",
    category: "Cultural Honour",
    industry: "Community, Sports & CSR",
    imageSrc: "/media/awards/navratri-utsav-rangila-2026-guest-of-honour.webp",
  },
  {
    id: "goregaon-sport-club-2026",
    title:
      "Goregaon Sports Club - Token of Appreciation to Sponsor Art Media Advertising 2026",
    year: "2026",
    category: "Sponsorship",
    industry: "Community, Sports & CSR",
    imageSrc:
      "/media/awards/goregaon-sport-club-token-of-appreciation-to-sponsor-art-media-advertising-2026.webp",
  },
  {
    id: "western-india-film-tv-lions-2026",
    title:
      "Appreciation Award - Western India Film & TV Producers' Association & Lions Club of Millennium Agarwal Eye Hospital 2026",
    year: "2026",
    category: "CSR & Community",
    industry: "Community, Sports & CSR",
    imageSrc:
      "/media/awards/appreciation-award-from-western-india-film-and-tv-producers-association-and-lions-club-of-millennium-agarwal-eye-hospital-2026.webp",
  },
  {
    id: "iifa-25th-silver-jubilee-2025",
    title:
      "IIFA 25th Silver Jubilee Edition 2025 - Official Recognition of Support",
    year: "2025",
    category: "International Partnership",
    industry: "Entertainment, Film & Media",
    imageSrc:
      "/media/awards/iifa-proudly-recognizes-in-honor-of-support-for-the-25th-silver-jubilee-edition-of-iifa-weekend-and-awards-2025.webp",
  },
  {
    id: "talentrack-2025",
    title: "Talentrack Best Outdoor Agency Award 2025",
    year: "2025",
    category: "OOH Excellence",
    industry: "Outdoor & Industry Leadership",
    imageSrc: "/media/awards/talentrack-best-outdoor-agency-award-2025.webp",
  },
  {
    id: "international-iconic-ooh-2025",
    title: "International Iconic Awards 2025 - Best Outdoor Advertising",
    year: "2025",
    category: "OOH Excellence",
    industry: "Outdoor & Industry Leadership",
    imageSrc:
      "/media/awards/international-iconic-awards-2025-for-best-outdoor-advertising.webp",
  },
  {
    id: "et-edge-promising-brands-2025",
    title: "ET Edge Promising Brands 2025",
    year: "2025",
    category: "Brand Recognition",
    industry: "Outdoor & Industry Leadership",
    imageSrc: "/media/awards/et-edge-promising-brands-2025.webp",
  },
  {
    id: "dadasaheb-phalke-tv-2025",
    title: "Dadasaheb Phalke Indian Television Award 2025",
    year: "2025",
    category: "Entertainment & Media",
    industry: "Entertainment, Film & Media",
    imageSrc: "/media/awards/dadasaheb-phalke-indian-television-award-2025.webp",
  },
  {
    id: "panache-runway-2025",
    title: "Face of Panache Runway 2025 (Season 8)",
    year: "2025",
    category: "Fashion & Lifestyle",
    industry: "Entertainment, Film & Media",
    imageSrc: "/media/awards/face-of-panache-runway-2025-season-8-2025.webp",
  },
  {
    id: "world-record-excellence-england-2025",
    title: "World Record of Excellence, England 2025",
    year: "2025",
    category: "Global Honour",
    industry: "Outdoor & Industry Leadership",
    imageSrc: "/media/awards/world-record-of-excellence-england-2025.webp",
  },
  {
    id: "universal-eminence-2024",
    title: "Universal Eminence Awards 2024",
    year: "2024",
    category: "Industry Honour",
    industry: "Outdoor & Industry Leadership",
    imageSrc: "/media/awards/universal-eminence-awards-2024.webp",
  },
  {
    id: "rashtriya-seva-samman-2024",
    title: "Rashtriya Seva Samman 2024",
    year: "2024",
    category: "National Honour",
    industry: "National & Civic Honours",
    imageSrc: "/media/awards/rashtriya-seva-samman-2024.webp",
  },
  {
    id: "goregaon-half-marathon-2024",
    title:
      "Goregaon Sports Club Half Marathon - Token of Appreciation Plaque 2024",
    year: "2024",
    category: "Community & Sports",
    industry: "Community, Sports & CSR",
    imageSrc:
      "/media/awards/goregaon-sports-club-presents-half-marathon-token-of-appreciation-plaque-2024.webp",
  },
  {
    id: "dadasaheb-phalke-film-2023",
    title: "Dadasaheb Phalke Film Foundation Awards 2023",
    year: "2023",
    category: "Entertainment & Media",
    industry: "Entertainment, Film & Media",
    imageSrc: "/media/awards/dadasaheb-phalke-film-foundation-awards-2023.webp",
  },
  {
    id: "iconic-award-2023",
    title: "Iconic Award 2023",
    year: "2023",
    category: "Industry Honour",
    industry: "Outdoor & Industry Leadership",
    imageSrc: "/media/awards/iconic-award-2023.webp",
  },
  {
    id: "bharat-award-2022",
    title:
      "Bharat Award 2022 - Outstanding Achievements & Contribution for India",
    year: "2022",
    category: "National Honour",
    industry: "National & Civic Honours",
    imageSrc:
      "/media/awards/bharat-award-2022-for-outstanding-achievements-and-contribution-for-india.webp",
  },
  {
    id: "abdul-hamid-awards-2022",
    title: "Abdul Hamid Awards 2022",
    year: "2022",
    category: "Industry Honour",
    industry: "Outdoor & Industry Leadership",
    imageSrc: "/media/awards/abdul-hamid-awards-2022.webp",
  },
  {
    id: "harmony-exchange",
    title: "Harmony Exchange Events & Entertainments - Appreciation for Support",
    year: "Archive",
    category: "Event Partnership",
    industry: "Entertainment, Film & Media",
    imageSrc:
      "/media/awards/harmony-exchange-events-and-entertainments-for-support.webp",
  },
];

export function AwardsGalleryClient({ awards = trophyAwards }: { awards?: TrophyAwardItem[] }) {
  const [selectedIndustry, setSelectedIndustry] = useState<string>("All");
  const [activeItem, setActiveItem] = useState<TrophyAwardItem | null>(null);
  const preview = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    if (activeItem) preview.current?.showModal();
  }, [activeItem]);

  const industryOrder=useMemo(()=>{
    const present=[...new Set(awards.map(a=>a.industry))];
    return [...INDUSTRY_ORDER.filter(g=>present.includes(g)),...present.filter(g=>!INDUSTRY_ORDER.includes(g))];
  },[awards]);
  const sections = useMemo(() => {
    const groups =
      selectedIndustry === "All"
        ? industryOrder
        : industryOrder.filter((g) => g === selectedIndustry);
    return groups.map((group) => ({
      group,
      description: INDUSTRY_DESCRIPTIONS[group]??"",
      items: awards.filter((a) => a.industry === group),
    }));
  }, [selectedIndustry, awards,industryOrder]);

  return (
    <div className="space-y-12">
      {/* Industry filter pills */}
      <div
        className="-mx-1 flex flex-nowrap items-center gap-2 overflow-x-auto border-b border-slate-200/80 px-1 pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:mx-0 sm:flex-wrap sm:gap-2.5 sm:overflow-visible sm:px-0 sm:pb-6"
        role="group"
        aria-label="Filter awards by industry"
      >
        {["All", ...industryOrder].map((industry) => {
          const active = selectedIndustry === industry;
          return (
            <button
              key={industry}
              type="button"
              aria-pressed={active}
              onClick={() => setSelectedIndustry(industry)}
              className={`shrink-0 cursor-pointer whitespace-nowrap rounded-full px-3.5 py-2 text-xs font-semibold transition-all sm:px-4 ${
                active
                  ? "bg-[#1469b3] text-white shadow-xs"
                  : "border border-[#DCE6EF] bg-white text-[#334155] hover:border-[#1469b3]/50 hover:text-[#1469b3]"
              }`}
            >
              {industry}
            </button>
          );
        })}
      </div>

      {/* Categorized Award Sections */}
      <div className="space-y-9 sm:space-y-12 lg:space-y-14">
        {sections.map(({ group, description, items }) => (
          <section key={group} aria-label={group}>
            <div className="mb-6 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <div className="flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.18em] text-[#1469b3]">
                  <span
                    aria-hidden="true"
                    className="inline-block h-[2px] w-8 rounded-full bg-[#1469b3]"
                  />
                  <span>{items.length} Recognitions</span>
                </div>
                <h2 className="mt-2 font-display text-2xl font-extrabold tracking-tight text-[#081A2E] sm:text-3xl">
                  {group}
                </h2>
              </div>
              <p className="max-w-[44ch] text-xs text-[#475569] sm:text-right sm:text-sm">
                {description}
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4 lg:gap-6">
              {items.map((award, idx) => (
                <motion.button
                  key={award.id}
                  type="button"
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: "some" }}
                  transition={{
                    duration: 0.4,
                    delay: (idx % 4) * 0.05,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  onClick={() => setActiveItem(award)}
                  className="group flex flex-col overflow-hidden rounded-xl border border-slate-200/80 bg-white text-left shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-[#1469b3]/45 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1469b3] sm:rounded-2xl"
                >
                  <div className="relative aspect-[4/5] w-full overflow-hidden bg-slate-100">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <ManagedImg
                      src={award.imageSrc}
                      alt={award.imageAlt||award.title}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>

                  <div className="flex flex-1 flex-col justify-between p-2.5 sm:p-3.5 lg:p-4">
                    <div>
                      <p className="inline-flex items-center gap-1 font-mono text-[9px] font-semibold uppercase tracking-[0.1em] text-[#1469b3] sm:gap-1.5 sm:text-[10px] sm:tracking-[0.14em]">
                        <Award className="h-2.5 w-2.5 sm:h-3 sm:w-3" aria-hidden="true" />
                        <span className="truncate">{award.category}</span>
                      </p>
                      <h3 className="font-display mt-1 text-xs font-bold leading-snug text-[#081A2E] line-clamp-3 sm:mt-1.5 sm:text-sm sm:line-clamp-none">
                        {award.title}
                      </h3>
                    </div>
                  </div>
                </motion.button>
              ))}
            </div>
          </section>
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
              className="absolute right-3 top-3 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-white/95 text-[#0A0A0A] shadow-md transition-colors hover:bg-[#EEF5FC] hover:text-[#1469b3]"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>

            <div className="max-h-[70vh] w-full overflow-hidden bg-slate-100">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <ManagedImg
                src={activeItem.imageSrc}
                alt={activeItem.imageAlt||activeItem.title}
                className="mx-auto max-h-[70vh] w-full object-contain"
              />
            </div>

            <div className="border-t border-slate-100 p-5">
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-full bg-[#EEF5FC] px-2.5 py-0.5 font-mono text-[11px] font-semibold text-[#1469b3]">
                  {activeItem.industry}
                </span>
                <span className="text-xs font-medium text-[#64748B]">
                  {activeItem.category}
                </span>
              </div>
              <h3 className="font-display mt-2 text-lg font-bold text-[#081A2E]">
                {activeItem.title}
              </h3>
            </div>
          </div>
        </dialog>
      ) : null}
    </div>
  );
}
