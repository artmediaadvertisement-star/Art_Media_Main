import { ArrowUpRight, CheckCircle2, ShieldCheck } from "lucide-react";
import { siteConfig } from "@/data/site";
import { SectionHeading } from "@/components/ui/SectionHeading";

const agencyPillars = [
  "Direct Mumbai-based media ownership paired with pan-India execution reach",
  "Four integrated verticals: Outdoor (OOH), Indoor, Digital Marketing & Events",
  "Cost-effective Customized Package Deals & structured corporate Barter Deals",
  "Founded in 1997 by Mr. Sunil Sethi on long-term corporate trust",
];

export function AboutPreviewSection() {
  return (
    <section id="about" className="bg-white py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
          <div className="space-y-6 lg:col-span-7">
            <SectionHeading
              eyebrow="About Art Media Ads"
              title="Built on Media Ownership. Driven by"
              accentWord="360° Execution."
              description="Established in 1997 by Mr. Sunil Sethi, Art Media Ads (P) Limited is a Mumbai-based media-owner company and full-service 360-degree advertising agency built around enduring business relationships and decisive brand visibility."
            />

            <p className="text-base leading-relaxed text-[#4B5563]">
              From landmark arterial hoardings and civic transit networks to digital
              amplification and live event activations, we combine owned physical
              media inventory with agile campaign planning so corporate brands achieve
              consistent presence across every touchpoint.
            </p>

            <div className="pt-2">
              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-full border border-[#1668B2] bg-[#EEF5FC] px-6 py-3 text-sm font-bold text-[#10518C] transition-colors hover:bg-[#1668B2] hover:text-white"
              >
                Partner With Art Media
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-2xl border border-slate-200 bg-[#F6F8FB] p-6 sm:p-8">
              <div className="flex items-center gap-3 border-b border-slate-200 pb-4">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#1668B2] text-white">
                  <ShieldCheck className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="font-display text-base font-bold text-[#0A0A0A]">
                    {siteConfig.companyName}
                  </h3>
                  <p className="text-xs font-medium text-[#4B5563]">
                    Est. {siteConfig.establishedYear} · Headquartered in {siteConfig.city}
                  </p>
                </div>
              </div>

              <ul className="mt-5 space-y-3.5">
                {agencyPillars.map((point) => (
                  <li key={point} className="flex items-start gap-3 text-sm text-[#0A0A0A]">
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#1668B2]"
                      aria-hidden="true"
                    />
                    <span className="leading-relaxed text-[#4B5563]">{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
