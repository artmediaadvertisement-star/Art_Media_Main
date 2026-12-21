import Link from "next/link";
import {
  ArrowRight,
  Monitor,
  ShoppingBag,
  Star,
  TrendingUp,
} from "lucide-react";
import { CountUpStat, Reveal } from "@/components/about/AboutMotion";
import { TeamSection } from "@/components/about/TeamSection";
import { VisionMissionSplit } from "@/components/about/VisionMissionSplit";
import { AnimatedFeatureCard } from "@/components/ui/animated-feature-card";

export const metadata = {
  title: "About Us | Shaping Skylines. Building Brands.",
  description:
    "Transforming everyday spaces into extraordinary brand experiences through impactful outdoor media, strategic innovation and creative excellence since 1997.",
  alternates: { canonical: "/about" },
};

const companyStats = [
  {
    value: 29,
    suffix: "+",
    label: "Years of Industry Experience",
    sublabel: "Serving brands across India since 1997",
  },
  {
    value: 100,
    suffix: "+",
    label: "Brands Served",
    sublabel: "Across real estate, BFSI, FMCG, telecom & more",
  },
  {
    value: 500,
    suffix: "+",
    label: "Campaigns Executed",
    sublabel: "Outdoor, digital, transit & live activations",
  },
  {
    value: 60,
    suffix: "+",
    label: "Advertising Locations",
    sublabel: "40+ outdoor & 20+ indoor spaces across Mumbai",
  },
];

const coreValues = [
  {
    index: "001",
    tag: "INTEGRITY",
    heading: "Integrity",
    description:
      "Building lasting relationships through transparency and trust.",
    imageSrc: "/media/value-integrity.webp",
    color: "blue" as const,
  },
  {
    index: "002",
    tag: "INNOVATION",
    heading: "Innovation",
    description: "Embracing new technologies and creative possibilities.",
    imageSrc: "/media/value-innovation.webp",
    color: "purple" as const,
  },
  {
    index: "003",
    tag: "EXCELLENCE",
    heading: "Excellence",
    description: "Maintaining high standards across every campaign.",
    imageSrc: "/media/career-legacy.webp",
    color: "orange" as const,
  },
  {
    index: "004",
    tag: "COMMITMENT",
    heading: "Client Commitment",
    description:
      "Putting our partners' objectives at the centre of everything we do.",
    imageSrc: "/media/value-commitment.webp",
    color: "purple" as const,
  },
  {
    index: "005",
    tag: "IMPACT",
    heading: "Impact",
    description:
      "Creating advertising experiences that leave a lasting impression.",
    imageSrc: "/media/career-impact.webp",
    color: "blue" as const,
  },
];

const journeyItems = [
  { label: "1997", description: "The beginning – founded in Mumbai." },
  {
    label: "Today",
    description: "Growing with the city – expanding outdoor media presence.",
  },
  {
    label: "Beyond",
    description:
      "Bringing outdoor, indoor, digital and live experiences together.",
  },
];

const capabilityCards = [
  {
    title: "Outdoor\nAdvertising\n(OOH)",
    image: "/media/ooh-hoardings.webp",
    href: "/services/outdoor-media",
    icon: Monitor,
  },
  {
    title: "Indoor\nAdvertising",
    image: "/media/service-indoor-media.webp",
    href: "/services/indoor-media",
    icon: ShoppingBag,
  },
  {
    title: "Digital\nMarketing",
    image: "/media/verticals/vertical-digital.webp",
    href: "/services/digital-marketing",
    icon: TrendingUp,
  },
  {
    title: "Events &\nEntertainment",
    image: "/media/service-entertainment.webp",
    href: "/services/events-entertainment",
    icon: Star,
  },
];

export default function AboutPage() {
  return (
    <main className="editorial font-sans bg-white">
      {/* Compact Light Hero Banner */}
      <header className="relative flex min-h-[300px] w-full items-center overflow-hidden bg-white pt-24 pb-10 sm:min-h-[420px] sm:pt-28 sm:pb-14 lg:min-h-[500px]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/media/about-banner.webp"
          alt="Mumbai skyline with Art Media billboard"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover object-right"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-white/95 via-white/85 to-white/40 sm:via-white/75 sm:via-38% sm:to-transparent"
        />
        <div className="page-width relative z-10 w-full">
          <div className="max-w-lg lg:max-w-[44%]">
            <h1 className="font-display text-[clamp(1.9rem,3.9vw,3.35rem)] font-extrabold leading-[1.06] tracking-[-0.03em] text-[#081A2E]">
              <span className="block">Shaping Skylines.</span>
              <span className="mt-1 block italic text-[#1469b3]">
                Building Brands.
              </span>
            </h1>
            <p className="mt-3 max-w-[42ch] text-xs leading-relaxed text-[#36556d] sm:mt-4 sm:text-base">
              Transforming everyday spaces into extraordinary brand experiences
              through impactful outdoor media, strategic innovation and creative
              excellence since 1997.
            </p>
            <div
              aria-hidden="true"
              className="mt-4 h-1 w-12 rounded-full bg-[#1469b3] sm:mt-5 sm:w-14"
            />
          </div>
        </div>
      </header>

      <div className="relative w-full overflow-hidden bg-white">
        {/* 03. Company Statistics (Animated Count-Up Band) */}
        <section className="relative z-10 !mt-0 bg-[#081A2E] py-10 sm:py-16 lg:py-20">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 left-1/4 h-72 w-72 rounded-full bg-[#1469b3]/25 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-24 right-1/4 h-72 w-72 rounded-full bg-[#38BDF8]/15 blur-3xl"
          />

          <div className="page-width relative z-10">
            <Reveal className="mb-7 text-center sm:mb-10">
              <span className="inline-block text-[11px] font-bold uppercase tracking-[0.2em] text-[#38BDF8] sm:text-xs">
                By The Numbers
              </span>
              <h2 className="mt-2 font-display text-2xl font-extrabold tracking-tight text-white sm:mt-2.5 sm:text-4xl">
                Decades of Measurable Presence
              </h2>
            </Reveal>

            <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
              {companyStats.map((stat, idx) => (
                <CountUpStat
                  key={stat.label}
                  value={stat.value}
                  suffix={stat.suffix}
                  label={stat.label}
                  sublabel={stat.sublabel}
                  delay={idx * 0.1}
                />
              ))}
            </div>
          </div>
        </section>

        {/* 04. Our Vision & 05. Our Mission (Interactive Split Showcase) */}
        <VisionMissionSplit />

        {/* 06. Our Core Values */}
        <section className="relative z-10 !mt-0 bg-white py-14 sm:py-16 lg:py-20">
          <div className="page-width">
            <Reveal className="max-w-2xl">
              <div className="flex items-center gap-3 text-xs font-bold uppercase tracking-[0.2em] text-[#1469b3]">
                <span
                  aria-hidden="true"
                  className="inline-block h-[2px] w-10 shrink-0 rounded-full bg-[#1469b3]"
                />
                <span>Our Core Values</span>
              </div>
              <h2 className="mt-3 font-display text-3xl font-extrabold leading-tight tracking-tight text-[#081A2E] sm:text-4xl lg:text-[2.65rem]">
                Principles behind{" "}
                <span className="italic text-[#1469b3]">every campaign.</span>
              </h2>
            </Reveal>

            <div className="mt-7 grid grid-cols-2 gap-3 sm:mt-10 sm:gap-6 lg:grid-cols-3">
              {coreValues.map((value, idx) => (
                <Reveal
                  key={value.index}
                  delay={(idx % 3) * 0.08}
                  className={idx === 4 ? "col-span-2 lg:col-span-2" : ""}
                >
                  <AnimatedFeatureCard
                    index={value.index}
                    tag={value.tag}
                    heading={value.heading}
                    description={value.description}
                    imageSrc={value.imageSrc}
                    color={value.color}
                  />
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* 02. Who We Are & Founder */}
        <section className="relative z-10 !mt-0 overflow-hidden bg-white py-12 sm:py-16 lg:py-20">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/media/founder-bg.webp"
            alt=""
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 h-full w-full object-cover object-right opacity-90"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-b from-transparent to-white"
          />

          <div className="page-width relative z-10 grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
            <Reveal className="lg:col-span-7">
              <div className="flex items-center gap-3 text-xs font-bold uppercase tracking-[0.2em] text-[#1469b3]">
                <span
                  aria-hidden="true"
                  className="inline-block h-[2px] w-10 shrink-0 rounded-full bg-[#1469b3]"
                />
                <span>Who We Are</span>
              </div>

              <h2 className="mt-4 font-display text-3xl font-extrabold leading-[1.08] tracking-tight text-[#081A2E] sm:text-4xl lg:text-[2.95rem]">
                Driven by Vision.{" "}
                <span className="italic text-[#1469b3]">
                  Defined by Impact.
                </span>
              </h2>

              <p className="mt-5 max-w-[56ch] text-base leading-relaxed text-[#36556d] sm:text-lg">
                Established in 1997 by Mr. Sunil Sethi, Art Media Advertising
                Pvt. Ltd. pairs strategic planning, prime locations, and
                seamless execution to deliver impactful Out-of-Home brand
                experiences across India.
              </p>

              {/* Compact Visual Pillars instead of long paragraphs */}
              <div className="mt-7 grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                <div className="rounded-2xl border border-[#E2E8F0] bg-white/90 p-4 shadow-sm backdrop-blur-sm">
                  <p className="font-display text-sm font-bold text-[#081A2E]">
                    Full-Spectrum Capabilities
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-[#4B5563]">
                    Outdoor, DOOH, Transit, Events &amp; Entertainment tailored
                    to evolving markets.
                  </p>
                </div>
                <div className="rounded-2xl border border-[#E2E8F0] bg-white/90 p-4 shadow-sm backdrop-blur-sm">
                  <p className="font-display text-sm font-bold text-[#081A2E]">
                    Nearly Three Decades
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-[#4B5563]">
                    Media planning, creative thinking &amp; end-to-end campaign
                    delivery since 1997.
                  </p>
                </div>
              </div>

              {/* Scannable Industry Pills */}
              <div className="mt-6">
                <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#64748B]">
                  Industries We Serve
                </p>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {[
                    "Real Estate",
                    "Entertainment",
                    "Education",
                    "Financial Services",
                    "FMCG",
                    "Healthcare",
                    "Fashion & Retail",
                  ].map((sector) => (
                    <span
                      key={sector}
                      className="rounded-full border border-[#DCE6EF] bg-[#EEF5FC]/70 px-3 py-1 text-xs font-semibold text-[#10518C]"
                    >
                      {sector}
                    </span>
                  ))}
                </div>
              </div>

              {/* Crisp Pull Quote */}
              <blockquote className="mt-7 border-l-4 border-[#1469b3] pl-4 text-sm font-medium italic leading-relaxed text-[#081A2E] sm:text-base">
                &ldquo;Advertising is more than visibility — it is about
                building meaningful connections, earning trust, and creating
                experiences that resonate beyond the billboard.&rdquo;
              </blockquote>
            </Reveal>

            <Reveal delay={0.12} className="lg:col-span-5">
              <div className="mx-auto max-w-[300px] overflow-hidden rounded-3xl border border-[#DCE6EF] bg-white p-3 shadow-xl sm:max-w-[380px]">
                <div className="overflow-hidden rounded-2xl">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/media/founder.webp"
                    alt="Mr. Sunil Sethi — Founder & Director, Art Media"
                    className="aspect-[4/5] w-full object-cover object-top transition-transform duration-700 hover:scale-[1.03]"
                  />
                </div>
                <div className="px-3 pt-4 pb-2">
                  <div
                    aria-hidden="true"
                    className="mb-2.5 h-[2px] w-12 bg-[#1469b3]"
                  />
                  <p className="font-display text-lg font-extrabold uppercase tracking-wide text-[#081A2E]">
                    MR. SUNIL SETHI
                  </p>
                  <p className="text-xs font-medium text-[#36556d] sm:text-sm">
                    Founder &amp; Director, Art Media Advertising Pvt. Ltd.
                  </p>
                  <p className="mt-2 text-xs leading-relaxed text-[#4B5563]">
                    Guiding growth across outdoor and digital advertising since
                    1997, and Trustee of PARI Foundation Trust.
                  </p>
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        {/* Team Section */}
        <TeamSection />

        {/* Our Journey + What We Bring Together */}
        <section className="relative z-10 !mt-0 bg-[#F6F8FB] py-14 sm:py-16 lg:py-20">
          <div className="page-width space-y-14 sm:space-y-16">
            {/* Our Journey */}
            <Reveal>
              <div className="flex items-center gap-3 text-xs font-bold uppercase tracking-[0.2em] text-[#1469b3]">
                <span
                  aria-hidden="true"
                  className="inline-block h-[2px] w-10 shrink-0 rounded-full bg-[#1469b3]"
                />
                <span>Our Journey</span>
              </div>
              <h2 className="mt-3 font-display text-3xl font-extrabold leading-tight tracking-tight text-[#081A2E] sm:text-4xl lg:text-[2.65rem]">
                A journey shaped by{" "}
                <span className="italic text-[#1469b3]">the city.</span>
              </h2>

              <div className="relative mt-8 space-y-6 pl-8">
                <span
                  aria-hidden="true"
                  className="absolute bottom-2 left-[7px] top-2 w-[2px] bg-[#1469b3]/35"
                />
                {journeyItems.map((entry) => (
                  <div key={entry.label} className="relative">
                    <span
                      aria-hidden="true"
                      className="absolute -left-8 top-1.5 h-4 w-4 rounded-full bg-[#1469b3] ring-4 ring-[#F6F8FB]"
                    />
                    <h3 className="font-display text-lg font-extrabold text-[#1469b3] sm:text-xl">
                      {entry.label}
                    </h3>
                    <p className="!mt-0.5 text-sm text-[#102638]/90 sm:text-base">
                      {entry.description}
                    </p>
                  </div>
                ))}
              </div>
            </Reveal>

            {/* What We Bring Together */}
            <div>
              <Reveal>
                <div className="flex items-center gap-3 text-xs font-bold uppercase tracking-[0.2em] text-[#1469b3]">
                  <span
                    aria-hidden="true"
                    className="inline-block h-[2px] w-10 shrink-0 rounded-full bg-[#1469b3]"
                  />
                  <span>What We Bring Together</span>
                </div>
                <h2 className="mt-3 font-display text-3xl font-extrabold leading-tight tracking-tight text-[#081A2E] sm:text-4xl lg:text-[2.5rem]">
                  One connected approach to{" "}
                  <span className="italic text-[#1469b3]">
                    brand visibility.
                  </span>
                </h2>
              </Reveal>

              <div className="mt-6 grid grid-cols-2 gap-3 sm:mt-8 sm:gap-5 lg:grid-cols-4">
                {capabilityCards.map(
                  ({ title, image, href, icon: Icon }, idx) => (
                    <Reveal key={title} delay={idx * 0.08}>
                      <Link
                        href={href}
                        className="group relative flex aspect-[4/3] overflow-hidden rounded-2xl border border-slate-200/70 bg-[#081A2E] shadow-md transition-transform duration-300 hover:-translate-y-1 !no-underline"
                      >
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={image}
                          alt={title.replace(/\n/g, " ")}
                          className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                        <div
                          aria-hidden="true"
                          className="absolute inset-0 bg-gradient-to-t from-[#081A2E]/90 via-[#081A2E]/35 to-transparent"
                        />
                        <div className="relative z-10 flex h-full flex-col justify-end p-5 text-white">
                          <Icon
                            className="mb-2 h-6 w-6 text-white drop-shadow"
                            aria-hidden="true"
                          />
                          <span className="whitespace-pre-line font-display text-base font-bold leading-snug text-white">
                            {title}
                          </span>
                        </div>
                      </Link>
                    </Reveal>
                  )
                )}
              </div>
            </div>
          </div>
        </section>

        {/* Bottom CTA Banner */}
        <section className="relative z-10 !mt-0 bg-white py-12 sm:py-16">
          <Reveal className="page-width flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
            <h2 className="font-display text-3xl font-extrabold leading-tight tracking-tight text-[#081A2E] sm:text-4xl lg:text-[2.6rem]">
              Have a <span className="italic text-[#1469b3]">brand story</span>
              <span className="block">to put out into the world?</span>
            </h2>
            <Link
              href="/contact"
              className="inline-flex shrink-0 items-center gap-2.5 rounded-full bg-[#1469b3] px-7 py-3.5 text-sm font-bold uppercase tracking-wider text-white shadow-md transition-colors hover:bg-[#10518C] !text-white !no-underline"
            >
              Let&apos;s Talk
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </Reveal>
        </section>
      </div>
    </main>
  );
}
