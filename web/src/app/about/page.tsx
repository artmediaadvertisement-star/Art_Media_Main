import Link from "next/link";
import {
  ArrowRight,
  Award,
  Eye,
  Handshake,
  Lightbulb,
  Monitor,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Star,
  Target,
  TrendingUp,
} from "lucide-react";
import { CountUpStat, Reveal } from "@/components/about/AboutMotion";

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
    number: "01",
    title: "Integrity",
    description:
      "Building lasting relationships through transparency and trust.",
    icon: ShieldCheck,
  },
  {
    number: "02",
    title: "Innovation",
    description: "Embracing new technologies and creative possibilities.",
    icon: Lightbulb,
  },
  {
    number: "03",
    title: "Excellence",
    description: "Maintaining high standards across every campaign.",
    icon: Award,
  },
  {
    number: "04",
    title: "Client Commitment",
    description:
      "Putting our partners' objectives at the centre of everything we do.",
    icon: Handshake,
  },
  {
    number: "05",
    title: "Impact",
    description:
      "Creating advertising experiences that leave a lasting impression.",
    icon: Sparkles,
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
      <header className="relative flex min-h-[380px] w-full items-center overflow-hidden bg-white pt-28 pb-14 sm:min-h-[440px] lg:min-h-[500px]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/media/about-banner.webp"
          alt="Mumbai skyline with Art Media billboard"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover object-right"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-white/95 via-white/75 via-38% to-transparent"
        />
        <div className="page-width relative z-10 w-full">
          <div className="max-w-lg lg:max-w-[44%]">
            <h1 className="font-display text-[clamp(2.1rem,3.9vw,3.35rem)] font-extrabold leading-[1.06] tracking-[-0.03em] text-[#081A2E]">
              <span className="block">Shaping Skylines.</span>
              <span className="mt-1 block italic text-[#1469b3]">
                Building Brands.
              </span>
            </h1>
            <p className="mt-4 max-w-[42ch] text-sm leading-relaxed text-[#36556d] sm:text-base">
              Transforming everyday spaces into extraordinary brand experiences
              through impactful outdoor media, strategic innovation and creative
              excellence since 1997.
            </p>
            <div
              aria-hidden="true"
              className="mt-5 h-1 w-14 rounded-full bg-[#1469b3]"
            />
          </div>
        </div>
      </header>

      <div className="relative w-full overflow-hidden bg-white">
        {/* Continuous soft architectural background behind top editorial band */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/media/founder-bg.webp"
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-[760px] w-full object-cover object-right opacity-90"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-[620px] h-40 bg-gradient-to-b from-transparent to-white"
        />

        {/* 02. Who We Are & Founder */}
        <section className="relative z-10 py-12 sm:py-16 lg:py-20">
          <div className="page-width grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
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
              <div className="mx-auto max-w-[380px] overflow-hidden rounded-3xl border border-[#DCE6EF] bg-white p-3 shadow-xl">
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

        {/* 03. Company Statistics (Animated Count-Up Band) */}
        <section className="relative z-10 !mt-0 bg-[#081A2E] py-14 sm:py-16 lg:py-20">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 left-1/4 h-72 w-72 rounded-full bg-[#1469b3]/25 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-24 right-1/4 h-72 w-72 rounded-full bg-[#38BDF8]/15 blur-3xl"
          />

          <div className="page-width relative z-10">
            <Reveal className="mb-10 text-center">
              <span className="inline-block text-xs font-bold uppercase tracking-[0.2em] text-[#38BDF8]">
                By The Numbers
              </span>
              <h2 className="mt-2.5 font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
                Decades of Measurable Presence
              </h2>
            </Reveal>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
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

        {/* 04. Our Vision & 05. Our Mission */}
        <section className="relative z-10 !mt-0 bg-[#F6F8FB] py-14 sm:py-16 lg:py-20">
          <div className="page-width">
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:gap-8">
              <Reveal>
                <article className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-[#E2E8F0] bg-white p-8 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#1469b3]/40 hover:shadow-lg sm:p-10">
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[#1469b3] to-[#38BDF8]"
                  />
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#EEF5FC] text-[#1469b3] transition-colors duration-300 group-hover:bg-[#1469b3] group-hover:text-white">
                    <Eye className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <span className="mt-6 text-xs font-bold uppercase tracking-[0.18em] text-[#1469b3]">
                    04 · Purpose Forward
                  </span>
                  <h2 className="mt-2 font-display text-2xl font-extrabold tracking-tight text-[#081A2E] sm:text-3xl">
                    Our Vision
                  </h2>
                  <p className="mt-4 text-sm leading-relaxed text-[#4B5563] sm:text-base lg:text-[1.05rem]">
                    To be a leading force in the outdoor media industry,
                    redefining brand visibility through innovation, technology
                    and impactful advertising experiences.
                  </p>
                </article>
              </Reveal>

              <Reveal delay={0.1}>
                <article className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-[#E2E8F0] bg-white p-8 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#1469b3]/40 hover:shadow-lg sm:p-10">
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[#081A2E] to-[#1469b3]"
                  />
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#EEF5FC] text-[#1469b3] transition-colors duration-300 group-hover:bg-[#1469b3] group-hover:text-white">
                    <Target className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <span className="mt-6 text-xs font-bold uppercase tracking-[0.18em] text-[#1469b3]">
                    05 · How We Deliver
                  </span>
                  <h2 className="mt-2 font-display text-2xl font-extrabold tracking-tight text-[#081A2E] sm:text-3xl">
                    Our Mission
                  </h2>
                  <p className="mt-4 text-sm leading-relaxed text-[#4B5563] sm:text-base lg:text-[1.05rem]">
                    To deliver strategic, creative and reliable advertising
                    solutions that maximise brand visibility, strengthen
                    audience engagement and create lasting value for our
                    partners.
                  </p>
                </article>
              </Reveal>
            </div>
          </div>
        </section>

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

            <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {coreValues.map((value, idx) => {
                const Icon = value.icon;
                return (
                  <Reveal
                    key={value.title}
                    delay={(idx % 3) * 0.08}
                    className={
                      idx === 4 ? "sm:col-span-2 lg:col-span-2" : ""
                    }
                  >
                    <article className="group flex h-full flex-col justify-between rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-7 transition-all duration-300 hover:-translate-y-1 hover:border-[#1469b3]/45 hover:bg-white hover:shadow-md">
                      <div>
                        <div className="flex items-center justify-between">
                          <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-white text-[#1469b3] shadow-sm ring-1 ring-[#DCE6EF] transition-colors duration-300 group-hover:bg-[#1469b3] group-hover:text-white group-hover:ring-[#1469b3]">
                            <Icon className="h-5 w-5" aria-hidden="true" />
                          </span>
                          <span className="font-mono text-xs font-bold tracking-widest text-[#94A3B8]">
                            {value.number}
                          </span>
                        </div>
                        <h3 className="mt-5 font-display text-xl font-extrabold tracking-tight text-[#081A2E]">
                          {value.title}
                        </h3>
                        <p className="mt-2 text-sm leading-relaxed text-[#4B5563] sm:text-[0.95rem]">
                          {value.description}
                        </p>
                      </div>
                    </article>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </section>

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

              <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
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
