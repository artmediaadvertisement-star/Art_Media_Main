import { ManagedNextImage as Image } from "@/components/media/ManagedMedia";
import Link from "next/link";
import {
  ArrowRight,
  Briefcase,
  MapPin,
} from "lucide-react";
import { AnimatedFeatureCard } from "@/components/ui/animated-feature-card";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { Apply } from "@/components/home/Apply";
import { publicData, type Opening } from "@/services/publicContent";

export const dynamic = "force-dynamic";
export const metadata = {
  title: "Careers",
  alternates: { canonical: "/careers" },
};

const HIGHLIGHTS = [
  {
    index: "001",
    tag: "LEGACY",
    heading: "30+ Years of Legacy",
    description:
      "Work with Mumbai’s trusted media owner behind iconic outdoor, indoor, and event campaigns.",
    imageSrc: "/media/career-legacy.webp",
    color: "orange" as const,
  },
  {
    index: "002",
    tag: "SCALE",
    heading: "Mumbai & Pan-India Scale",
    description:
      "From premium transit hubs to digital marketing and national exhibitions across India.",
    imageSrc: "/media/career-scale.webp",
    color: "purple" as const,
  },
  {
    index: "003",
    tag: "IMPACT",
    heading: "Creative & On-Field Impact",
    description:
      "See your ideas come to life on billboards, screens, stages, and campaigns seen by millions.",
    imageSrc: "/media/career-impact.webp",
    color: "blue" as const,
  },
];

export default async function Careers() {
  const data = await publicData<{ jobs: Opening[] }>("/api/careers").catch(
    () => undefined
  );

  return (
    <main className="editorial font-sans">
      {/* Full-Width Hero Banner */}
      <header className="responsive-inner-hero relative flex min-h-[360px] w-full items-center overflow-hidden border-b border-[#CDDFED] bg-[#EAF3FB] pt-24 pb-12 sm:min-h-[480px] sm:pb-16 lg:min-h-[540px]">
        <Image
          src="/media/careers-hero.webp"
          alt="Art Media Pvt Ltd creative team collaborating in Mumbai studio"
          fill
          priority
          sizes="100vw"
          className="object-cover object-right"
        />
        <div
          aria-hidden="true"
          className="responsive-light-scrim pointer-events-none absolute inset-0 bg-gradient-to-r from-[#EAF3FB]/95 via-[#EAF3FB]/70 to-transparent"
        />
        <div className="relative z-10 w-full px-4 py-8 text-center sm:px-10 sm:py-10 sm:text-left lg:px-16 xl:px-20">
          <h1 className="font-display text-[clamp(2.4rem,7vw,6rem)] font-extrabold leading-[1.03] tracking-[-0.045em] text-[#0E4D8A]">
            Join our{" "}
            <span className="font-serif-accent font-normal italic text-[#0EA5E9]">
              team
            </span>
          </h1>
          <p className="font-sans mx-auto mt-4 max-w-[58ch] text-[clamp(0.95rem,1.8vw,1.25rem)] leading-relaxed text-[#385369] sm:mx-0 sm:mt-5">
            Join the planners, designers, producers, and field specialists
            delivering unmissable campaigns across Mumbai and India.
          </p>
          <div className="mt-6 flex flex-col items-stretch gap-2.5 sm:mt-8 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3">
            <a
              href="#openings"
              className="group inline-flex items-center justify-center gap-2 rounded-full bg-[#1668B2] px-6 py-3 text-sm font-bold !text-white !no-underline shadow-[0_10px_22px_-10px_rgba(22,104,178,0.75)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#10518C]"
            >
              View open roles
              <ArrowRight
                className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </a>
            <a
              href="#apply"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-[#CBDCE8] bg-white/90 px-6 py-3 text-sm font-bold !text-[#102638] !no-underline backdrop-blur-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-[#1668B2] hover:!text-[#1668B2]"
            >
              Send general application
            </a>
          </div>
        </div>
      </header>

      <div className="page-body w-full space-y-12 px-4 sm:space-y-16 sm:px-10 lg:px-16 xl:px-20">
        {/* Why Art Media Pvt Ltd Strip */}
        <section aria-label="Why join Art Media Pvt Ltd">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3 sm:gap-5 lg:gap-6">
            {HIGHLIGHTS.map((item, idx) => (
              <ScrollReveal key={item.index} delay={idx * 0.08}>
                <AnimatedFeatureCard
                  index={item.index}
                  tag={item.tag}
                  heading={item.heading}
                  description={item.description}
                  imageSrc={item.imageSrc}
                  color={item.color}
                />
              </ScrollReveal>
            ))}
          </div>
        </section>

        {/* Open Positions */}
        <ScrollReveal>
        <section id="openings" className="space-y-6">
          <div className="flex flex-col items-center gap-3 text-center sm:flex-row sm:items-end sm:justify-between sm:gap-4 sm:text-left">
            <div>
              <h2 className="font-display font-bold tracking-tight text-[#0E4D8A]">
                Open{" "}
                <span className="font-serif-accent font-normal italic text-[#0EA5E9]">
                  positions
                </span>
              </h2>
              <p className="mt-1 text-sm text-[#4B5563]">
                Explore active opportunities across our teams.
              </p>
            </div>
            {data?.jobs.length ? (
              <span className="inline-flex items-center rounded-full border border-[#D4E3F0] bg-[#EEF5FC] px-3.5 py-1 text-xs font-bold text-[#1668B2]">
                {data.jobs.length}{" "}
                {data.jobs.length === 1 ? "role open" : "roles open"}
              </span>
            ) : null}
          </div>

          {data?.jobs.length ? (
            <div className="grid grid-cols-1 gap-4 sm:gap-5 md:grid-cols-2 lg:grid-cols-3">
              {data.jobs.map((job) => (
                <Link
                  key={job.id}
                  href={`/careers/${job.id}`}
                  className="group flex flex-col justify-between rounded-2xl border border-[#DCE6EF] bg-white p-5 !no-underline shadow-[0_12px_32px_-24px_rgba(16,38,56,0.16)] transition-all duration-200 hover:-translate-y-1 hover:border-[#1668B2] hover:shadow-[0_20px_40px_-24px_rgba(22,104,178,0.3)] sm:p-6"
                >
                  <div>
                    <span className="inline-flex items-center rounded-full border border-[#D4E3F0] bg-[#EEF5FC] px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#1668B2]">
                      {job.department}
                    </span>
                    <h3 className="font-display mt-4 text-xl font-bold tracking-tight text-[#0E4D8A] transition-colors group-hover:text-[#1668B2]">
                      {job.title}
                    </h3>
                    <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs font-medium text-[#64748B]">
                      <span className="inline-flex items-center gap-1">
                        <MapPin className="h-3.5 w-3.5 text-[#1668B2]" aria-hidden="true" />
                        {job.location}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <Briefcase className="h-3.5 w-3.5 text-[#1668B2]" aria-hidden="true" />
                        {job.type}
                      </span>
                    </div>
                  </div>

                  <div className="mt-6 flex items-center justify-between border-t border-[#EDF2F7] pt-4 text-xs font-bold text-[#1668B2]">
                    <span>View role &amp; apply</span>
                    <ArrowRight
                      className="h-4 w-4 transition-transform group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </div>
                </Link>
              ))}
            </div>
          ) : (
            <div className="rounded-2xl border border-[#DCE6EF] bg-[#F8FAFC] p-8 text-center">
              <p className="text-sm font-medium text-[#475569]">
                {data
                  ? "There are no open roles right now — you can still send a general application below."
                  : "Openings are temporarily unavailable. Feel free to send a general application below."}
              </p>
            </div>
          )}
        </section>
        </ScrollReveal>

        {/* Application Section */}
        <Apply />
      </div>
    </main>
  );
}
