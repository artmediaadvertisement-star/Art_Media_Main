import { ManagedImg } from "@/components/media/ManagedMedia";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";

const awards = [
  {
    id: "iifa-2027",
    badge: "International, 2027",
    title: "Official Outdoor Media Partner for IIFA 2027",
    subtitle: "27th Edition IIFA Weekend & Awards",
    imageSrc: "/media/awards/official-outdoor-media-partner-for-iifa-2027.webp",
  },
  {
    id: "india-2030-conclave-2026",
    badge: "Leadership, 2026",
    title: "India 2030 Leadership Conclave 2026",
    subtitle: "Most Trusted Brand, Outdoor Media & Brand Communication",
    imageSrc:
      "/media/awards/india-2030-leadership-conclave-2026-most-trusted-brand-outdoor-media-and-brand-communication.webp",
  },
  {
    id: "et-edge-promising-brands-2025",
    badge: "ET Edge, 2025",
    title: "ET Edge Promising Brands 2025",
    subtitle: "Recognised Brand Excellence",
    imageSrc: "/media/awards/et-edge-promising-brands-2025.webp",
  },
  {
    id: "world-record-england-2025",
    badge: "Global, 2025",
    title: "World Record of Excellence, England 2025",
    subtitle: "International Recognition",
    imageSrc: "/media/awards/world-record-of-excellence-england-2025.webp",
  },
] as const;

export function AwardsPreviewSection() {
  return (
    <section
      id="awards"
      aria-labelledby="awards-heading"
      className="relative overflow-hidden bg-gradient-to-b from-white via-[#F8FAFC] to-white py-10 sm:py-14 lg:py-20"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 top-0 h-72 w-72 rounded-full bg-[#1668B2]/[0.05] blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 bottom-0 h-72 w-72 rounded-full bg-[#1668B2]/[0.06] blur-3xl"
      />

      <div className="relative w-full px-5 sm:px-8 lg:px-12 xl:px-16">
        <SectionHeading
          align="center"
          eyebrow="Awards & Recognition"
          title="Honoured for"
          accentWord="Excellence"
          description="A selection of landmark recognitions that reflect our work, impact, and industry trust"
        />

        <div className="mt-8 grid grid-cols-2 gap-3 sm:mt-10 sm:gap-5 lg:mt-12 lg:grid-cols-4 xl:gap-7">
          {awards.map((award) => (
            <Link
              key={award.id}
              href="/awards-recognition"
              className="group flex flex-col overflow-hidden rounded-xl border border-slate-200/80 bg-white p-2 shadow-xs transition-all duration-300 hover:-translate-y-1.5 hover:border-[#1668B2]/45 hover:shadow-[0_18px_36px_-12px_rgba(16,81,140,0.18)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1668B2] focus-visible:ring-offset-2 sm:rounded-2xl sm:p-3 lg:p-3.5"
            >
              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-lg bg-slate-100 sm:rounded-xl">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <ManagedImg
                  src={award.imageSrc}
                  alt={award.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#080D18]/20 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                />
              </div>

              <div className="flex flex-1 flex-col justify-between px-1 pb-0.5 pt-2.5 sm:px-1.5 sm:pb-1 sm:pt-4">
                <div>
                  <span className="inline-block rounded-full bg-[#EEF5FC] px-2 py-0.5 font-mono text-[9px] font-semibold uppercase tracking-[0.1em] text-[#1668B2] sm:px-2.5 sm:text-[10px] sm:tracking-[0.12em]">
                    {award.badge}
                  </span>
                  <h3 className="font-display mt-1.5 text-xs font-bold leading-snug text-[#0E4D8A] transition-colors group-hover:text-[#1668B2] sm:mt-2.5 sm:text-sm lg:text-base">
                    {award.title}
                  </h3>
                  <p className="mt-0.5 line-clamp-2 text-[10px] leading-snug text-[#4B5563] sm:mt-1 sm:text-xs sm:leading-relaxed">
                    {award.subtitle}
                  </p>
                </div>
              </div>
            </Link>
          ))}
        </div>

        <div className="mt-10 flex justify-center">
          <Link
            href="/awards-recognition"
            className="inline-flex items-center gap-2 rounded-full border border-[#1668B2]/40 bg-white px-7 py-3 text-sm font-semibold text-[#1668B2] shadow-xs transition-all hover:border-[#1668B2] hover:bg-[#EEF5FC] hover:text-[#10518C] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1668B2] focus-visible:ring-offset-2"
          >
            <span>View All Awards</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
