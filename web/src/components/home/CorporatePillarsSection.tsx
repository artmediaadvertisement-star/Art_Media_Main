import { ManagedNextImage as Image } from "@/components/media/ManagedMedia";
import { ArrowRight, Award, Briefcase, HeartHandshake } from "lucide-react";
import {
  approvedClients,
  approvedTestimonials,
  corporatePillars,
} from "@/data/home";
import { SectionHeading } from "@/components/ui/SectionHeading";

const pillarIcons = {
  awards: Award,
  "sponsored-events": HeartHandshake,
  "careers-insights": Briefcase,
};

export function CorporatePillarsSection() {
  return (
    <section id="corporate-pillars" className="bg-white py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl space-y-16 px-4 sm:px-6 lg:px-8">
        {/* Conditional Approved Client Logos (hidden until verified client assets are provided) */}
        {approvedClients.length > 0 ? (
          <div className="space-y-6">
            <p className="text-center text-xs font-semibold uppercase tracking-[0.18em] text-[#4B5563]">
              Approved Corporate Partnerships
            </p>
            <div className="grid grid-cols-2 items-center gap-6 sm:grid-cols-3 lg:grid-cols-6">
              {approvedClients.map((client) => (
                <div
                  key={client.id}
                  className="flex items-center justify-center rounded-xl border border-slate-200 bg-[#F6F8FB] p-4"
                >
                  <Image
                    src={client.logoSrc}
                    alt={client.name}
                    width={140}
                    height={56}
                    className="h-10 w-auto object-contain"
                  />
                </div>
              ))}
            </div>
          </div>
        ) : null}

        {/* Corporate Standing & Upcoming Page Pillars */}
        <div>
          <SectionHeading
            eyebrow="Corporate Ecosystem"
            title="Recognition, Partnerships &"
            accentWord="Culture"
            description="Beyond campaign execution, Art Media Pvt Ltd maintains structured initiatives across industry recognition, sponsored events, CSR, careers, and media insights."
          />

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {corporatePillars.map((pillar) => {
              const Icon =
                pillarIcons[pillar.id as keyof typeof pillarIcons] ?? Award;

              return (
                <article
                  key={pillar.id}
                  className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-[#F6F8FB] p-6 transition-all hover:border-[#1668B2]/45 hover:bg-white hover:shadow-md sm:p-7"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#EEF5FC] text-[#1668B2]">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <span className="rounded-full border border-slate-200 bg-white px-3 py-1 text-[11px] font-semibold text-[#4B5563]">
                        {pillar.eyebrow}
                      </span>
                    </div>

                    <h3 className="mt-5 font-display text-xl font-bold text-[#0E4D8A]">
                      {pillar.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#4B5563]">
                      {pillar.description}
                    </p>
                  </div>

                  <div className="mt-6 space-y-3 border-t border-slate-200/80 pt-4">
                    <p className="text-[11px] font-medium uppercase tracking-wider text-slate-500">
                      {pillar.statusNote}
                    </p>
                    <a
                      href={pillar.href}
                      className="inline-flex items-center gap-1.5 text-sm font-bold text-[#1668B2] transition-colors hover:text-[#10518C]"
                    >
                      {pillar.ctaLabel}
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </a>
                  </div>
                </article>
              );
            })}
          </div>
        </div>

        {/* Conditional Approved Testimonials (rendered strictly when approved quotes exist) */}
        {approvedTestimonials.length > 0 ? (
          <div className="grid gap-6 md:grid-cols-2">
            {approvedTestimonials.map((item) => (
              <blockquote
                key={item.id}
                className="rounded-2xl border border-slate-200 bg-[#EEF5FC]/50 p-6 sm:p-8"
              >
                <p className="text-base leading-relaxed text-[#0A0A0A]">
                  &ldquo;{item.quote}&rdquo;
                </p>
                <footer className="mt-4 text-sm font-semibold text-[#1668B2]">
                  {item.author} — {item.role}, {item.company}
                </footer>
              </blockquote>
            ))}
          </div>
        ) : null}
      </div>
    </section>
  );
}
