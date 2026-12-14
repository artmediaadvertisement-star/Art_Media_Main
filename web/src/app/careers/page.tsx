import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  Briefcase,
  Building2,
  MapPin,
  Sparkles,
} from "lucide-react";
import { Apply } from "@/components/home/Apply";
import { publicData, type Opening } from "@/services/publicContent";

export const dynamic = "force-dynamic";
export const metadata = {
  title: "Careers",
  alternates: { canonical: "/careers" },
};

const HIGHLIGHTS = [
  {
    icon: Award,
    title: "25+ Years of Legacy",
    description:
      "Work with Mumbai’s trusted media owner behind iconic outdoor, indoor, and event campaigns.",
  },
  {
    icon: Building2,
    title: "Mumbai & Pan-India Scale",
    description:
      "From premium transit hubs to digital marketing and national exhibitions across India.",
  },
  {
    icon: Sparkles,
    title: "Creative & On-Field Impact",
    description:
      "See your ideas come to life on billboards, screens, stages, and campaigns seen by millions.",
  },
];

export default async function Careers() {
  const data = await publicData<{ jobs: Opening[] }>("/api/careers").catch(
    () => undefined
  );

  return (
    <main className="editorial font-sans">
      {/* Full-Width Hero Banner */}
      <header className="relative flex min-h-[420px] w-full items-center overflow-hidden border-b border-[#CDDFED] bg-[#EAF3FB] pt-24 pb-16 sm:min-h-[480px] lg:min-h-[540px]">
        <Image
          src="/media/careers-hero.webp"
          alt="Art Media creative team collaborating in Mumbai studio"
          fill
          priority
          sizes="100vw"
          className="object-cover object-right"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#EAF3FB]/95 via-[#EAF3FB]/70 to-transparent"
        />
        <div className="relative z-10 w-full px-6 py-10 sm:px-10 lg:px-16 xl:px-20">
          <nav
            aria-label="Breadcrumb"
            className="font-sans text-xs font-medium text-[#385369]"
          >
            <Link href="/">Home</Link>
            <span> / </span>
            Careers
          </nav>
          <h1 className="font-display mt-5 text-[clamp(2.8rem,7vw,6rem)] font-extrabold leading-[1.03] tracking-[-0.045em] text-[#0A0A0A]">
            Join our{" "}
            <span className="font-serif-accent font-normal italic text-[#1668B2]">
              team
            </span>
          </h1>
          <p className="font-sans mt-5 max-w-[58ch] text-[clamp(1rem,1.8vw,1.25rem)] leading-relaxed text-[#385369]">
            Join the planners, designers, producers, and field specialists
            delivering unmissable campaigns across Mumbai and India.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="#openings"
              className="group inline-flex items-center gap-2 rounded-full bg-[#1668B2] px-6 py-3 text-sm font-bold !text-white !no-underline shadow-[0_10px_22px_-10px_rgba(22,104,178,0.75)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#10518C]"
            >
              View open roles
              <ArrowRight
                className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </a>
            <a
              href="#apply"
              className="inline-flex items-center gap-2 rounded-full border border-[#CBDCE8] bg-white/90 px-6 py-3 text-sm font-bold !text-[#102638] !no-underline backdrop-blur-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-[#1668B2] hover:!text-[#1668B2]"
            >
              Send general application
            </a>
          </div>
        </div>
      </header>

      <div className="page-body w-full space-y-16 px-6 sm:px-10 lg:px-16 xl:px-20">
        {/* Why Art Media Strip */}
        <section aria-label="Why join Art Media">
          <div className="grid gap-5 md:grid-cols-3">
            {HIGHLIGHTS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="rounded-2xl border border-[#DCE6EF] bg-[#F8FAFC] p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#9CC0E0] hover:bg-white hover:shadow-[0_16px_32px_-20px_rgba(16,38,56,0.2)]"
                >
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#D4E3F0] bg-white text-[#1668B2] shadow-sm">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <h3 className="font-display mt-4 text-base font-bold text-[#0A0A0A]">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#4B5563]">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </section>

        {/* Open Positions */}
        <section id="openings" className="space-y-6">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2 className="font-display font-bold tracking-tight text-[#0A0A0A]">
                Open{" "}
                <span className="font-serif-accent font-normal italic text-[#1668B2]">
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
            <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {data.jobs.map((job) => (
                <Link
                  key={job.id}
                  href={`/careers/${job.id}`}
                  className="group flex flex-col justify-between rounded-2xl border border-[#DCE6EF] bg-white p-6 !no-underline shadow-[0_12px_32px_-24px_rgba(16,38,56,0.16)] transition-all duration-200 hover:-translate-y-1 hover:border-[#1668B2] hover:shadow-[0_20px_40px_-24px_rgba(22,104,178,0.3)]"
                >
                  <div>
                    <span className="inline-flex items-center rounded-full border border-[#D4E3F0] bg-[#EEF5FC] px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#1668B2]">
                      {job.department}
                    </span>
                    <h3 className="font-display mt-4 text-xl font-bold tracking-tight text-[#0A0A0A] transition-colors group-hover:text-[#1668B2]">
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

        {/* Application Section */}
        <Apply />
      </div>
    </main>
  );
}
