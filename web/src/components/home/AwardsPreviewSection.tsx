import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";

const awards = [
  {
    id: "iifa-2027",
    badge: "International · 2027",
    title: "IIFA 2027",
    subtitle: "Official Outdoor Media Partner",
    imageSrc: "/media/awards/official-outdoor-media-partner-for-iifa-2027.webp",
  },
  {
    id: "panache-runway-2025",
    badge: "Fashion · 2025",
    title: "Face of Panache Runway",
    subtitle: "Season 8 Recognition",
    imageSrc: "/media/awards/face-of-panache-runway-2025-season-8-2025.webp",
  },
  {
    id: "iifa-silver-jubilee-2025",
    badge: "Silver Jubilee · 2025",
    title: "25th IIFA Weekend & Awards",
    subtitle: "Honored for Official Support",
    imageSrc:
      "/media/awards/iifa-proudly-recognizes-in-honor-of-support-for-the-25th-silver-jubilee-edition-of-iifa-weekend-and-awards-2025.webp",
  },
  {
    id: "world-record-england-2025",
    badge: "Global · 2025",
    title: "World Record of Excellence",
    subtitle: "England 2025 Recognition",
    imageSrc: "/media/awards/world-record-of-excellence-england-2025.webp",
  },
] as const;

export function AwardsPreviewSection() {
  return (
    <section
      id="awards"
      aria-labelledby="awards-heading"
      className="relative overflow-hidden bg-gradient-to-b from-white via-[#F8FAFC] to-white py-12 sm:py-16 lg:py-20"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 top-0 h-72 w-72 rounded-full bg-[#1668B2]/[0.05] blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 bottom-0 h-72 w-72 rounded-full bg-[#1668B2]/[0.06] blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          align="center"
          eyebrow="Awards & Recognition"
          title="Honoured for"
          accentWord="Excellence"
          description="A selection of landmark recognitions that reflect our work, impact, and industry trust."
        />

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {awards.map((award) => (
            <Link
              key={award.id}
              href="/awards-recognition"
              className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200/80 bg-white p-3.5 shadow-xs transition-all duration-300 hover:-translate-y-1.5 hover:border-[#1668B2]/45 hover:shadow-[0_18px_36px_-12px_rgba(16,81,140,0.18)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1668B2] focus-visible:ring-offset-2"
            >
              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-xl bg-slate-100">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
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

              <div className="flex flex-1 flex-col justify-between px-1.5 pb-1 pt-4">
                <div>
                  <span className="inline-block rounded-full bg-[#EEF5FC] px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-[#1668B2]">
                    {award.badge}
                  </span>
                  <h3 className="font-display mt-2.5 text-base font-bold leading-snug text-[#0A0A0A] transition-colors group-hover:text-[#1668B2]">
                    {award.title}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-[#4B5563]">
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
