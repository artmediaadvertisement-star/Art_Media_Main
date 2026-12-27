import { ManagedImg } from "@/components/media/ManagedMedia";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  Calendar,
  Clock,
  Handshake,
  Layers,
  Lightbulb,
  MapPin,
  Megaphone,
  Monitor,
  Presentation,
  ShieldCheck,
  Star,
  Tv,
} from "lucide-react";
import { CountUpStat, Reveal } from "@/components/about/AboutMotion";
import { TeamSection } from "@/components/about/TeamSection";
import { VisionMissionSplit } from "@/components/about/VisionMissionSplit";

export const metadata = {
  title: "About Us | Shaping Skylines Building Brands",
  description:
    "Transforming everyday spaces into extraordinary brand experiences through impactful outdoor media, strategic innovation and creative excellence since 1997",
  alternates: { canonical: "/about" },
};

const companyStats = [
  {
    value: 30,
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
    value: 1500,
    suffix: "+",
    label: "Campaigns Executed",
    sublabel: "Outdoor, digital, transit & live activations",
  },
  {
    value: 300,
    suffix: "+",
    label: "Advertising Locations",
    sublabel: "Prime outdoor & indoor spaces across Mumbai & India",
  },
];

const coreValues = [
  {
    index: "01",
    tag: "INTEGRITY",
    heading: "Integrity",
    description:
      "Building lasting relationships through transparency and trust",
    icon: ShieldCheck,
  },
  {
    index: "02",
    tag: "INNOVATION",
    heading: "Innovation",
    description: "Embracing new technologies and creative possibilities",
    icon: Lightbulb,
  },
  {
    index: "03",
    tag: "EXCELLENCE",
    heading: "Excellence",
    description: "Maintaining high standards across every campaign",
    icon: Award,
  },
  {
    index: "04",
    tag: "COMMITMENT",
    heading: "Client Commitment",
    description:
      "Putting our partners' objectives at the centre of everything we do",
    icon: Handshake,
  },
  {
    index: "05",
    tag: "IMPACT",
    heading: "Impact",
    description:
      "Creating advertising experiences that leave a lasting impression",
    icon: Megaphone,
  },
];

const capabilityCards = [
  {
    title: "OOH",
    image: "/media/nav-v2-outdoor-media.webp",
    href: "/services/outdoor-media",
    icon: Monitor,
  },
  {
    title: "DOOH",
    image: "/media/services-hero.webp",
    href: "/services/outdoor-media",
    icon: Tv,
  },
  {
    title: "Events &\nEntertainment",
    image: "/media/nav-v2-events-entertainment.webp",
    href: "/services/events-entertainment",
    icon: Star,
  },
  {
    title: "Exhibitions &\nConferences",
    image: "/media/service-exhibitions.webp",
    href: "/services/exhibitions-conferences",
    icon: Presentation,
  },
];

export default function AboutPage() {
  return (
    <main className="editorial font-sans bg-white">
      {/* Compact Light Hero Banner */}
      <header className="relative flex min-h-[300px] w-full items-center overflow-hidden bg-white pt-24 pb-10 sm:min-h-[420px] sm:pt-28 sm:pb-14 lg:min-h-[500px]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <ManagedImg
          src="/media/about-banner.webp"
          alt="Mumbai skyline with Art Media billboard"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover object-right"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-white/95 via-white/85 to-white/40 sm:via-white/75 sm:via-38% sm:to-transparent"
        />
        <div className="relative z-10 w-full px-5 sm:px-8 lg:px-12 xl:px-16">
          <div className="max-w-xl lg:max-w-[46%]">
            <h1 className="font-display text-[clamp(1.9rem,3.9vw,3.35rem)] font-extrabold leading-[1.06] tracking-[-0.03em] text-[#081A2E]">
              <span className="block">Shaping Skylines</span>
              <span className="mt-1 block italic text-[#1469b3]">
                Building Brands
              </span>
            </h1>
            <p className="mt-3 max-w-[42ch] text-xs leading-relaxed text-[#36556d] sm:mt-4 sm:text-base">
              Transforming everyday spaces into extraordinary brand experiences
              through impactful outdoor media, strategic innovation and creative
              excellence since 1997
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
        <section className="relative z-10 !mt-0 bg-[#1469b3] py-10 sm:py-16 lg:py-20">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 left-1/4 h-72 w-72 rounded-full bg-[#0d4d85]/45 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-24 right-1/4 h-72 w-72 rounded-full bg-white/10 blur-3xl"
          />

          <div className="relative z-10 w-full px-5 sm:px-8 lg:px-12 xl:px-16">
            <Reveal className="mb-7 text-center sm:mb-10">
              <span className="inline-block text-[11px] font-bold uppercase tracking-[0.2em] text-[#DCEEFF] sm:text-xs">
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

        {/* 06. Our Core Values — Editorial Ruled Split */}
        <section className="relative z-10 !mt-0 bg-white py-14 sm:py-16 lg:py-24">
          <div className="grid w-full gap-10 px-5 sm:px-8 lg:grid-cols-12 lg:items-start lg:gap-14 lg:px-12 xl:px-16">
            <Reveal className="lg:sticky lg:top-28 lg:col-span-4">
              <div className="flex items-center gap-3 text-xs font-bold uppercase tracking-[0.2em] text-[#1469b3]">
                <span
                  aria-hidden="true"
                  className="inline-block h-[2px] w-10 shrink-0 rounded-full bg-[#1469b3]"
                />
                <span>Our Core Values</span>
              </div>
              <h2 className="mt-3 font-display text-3xl font-extrabold leading-tight tracking-tight text-[#081A2E] sm:text-4xl lg:text-[2.85rem]">
                Principles behind{" "}
                <span className="italic text-[#1469b3]">every campaign</span>
              </h2>
              <p className="mt-4 max-w-[36ch] text-sm leading-relaxed text-[#475569] sm:text-base">
                Five convictions that guide how we plan locations, craft media
                solutions, and partner with brands across India
              </p>
              <div
                aria-hidden="true"
                className="mt-6 h-1 w-14 rounded-full bg-[#1469b3]"
              />
            </Reveal>

            <div className="border-t border-[#DCE6EF] lg:col-span-8">
              {coreValues.map(({ index, tag, heading, description, icon: Icon }, idx) => (
                <Reveal key={index} delay={idx * 0.05}>
                  <article className="group grid grid-cols-[auto_1fr] items-center gap-4 border-b border-[#DCE6EF] px-2 py-5 transition-colors duration-300 hover:bg-[#F6F8FB] sm:grid-cols-[3.5rem_auto_1fr_minmax(0,22rem)] sm:gap-6 sm:px-5 sm:py-7">
                    <span className="hidden font-display text-2xl font-extrabold tabular-nums text-[#CBD5E1] transition-colors duration-300 group-hover:text-[#1469b3] sm:block lg:text-3xl">
                      {index}
                    </span>

                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#EEF5FC] text-[#1469b3] transition-all duration-300 group-hover:scale-105 group-hover:bg-[#1469b3] group-hover:text-white sm:h-14 sm:w-14">
                      <Icon className="h-5 w-5 sm:h-6 sm:w-6" aria-hidden="true" />
                    </div>

                    <div className="min-w-0">
                      <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#1469b3] sm:text-[11px]">
                        {index} — {tag}
                      </span>
                      <h3 className="mt-0.5 font-display text-xl font-extrabold tracking-tight text-[#081A2E] sm:text-2xl">
                        {heading}
                      </h3>
                      <p className="mt-1 text-xs leading-relaxed text-[#475569] sm:hidden">
                        {description}
                      </p>
                    </div>

                    <p className="hidden text-sm leading-relaxed text-[#475569] sm:block lg:text-[0.95rem]">
                      {description}
                    </p>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* 02. Who We Are & Founder */}
        <section className="relative z-10 !mt-0 flex items-center overflow-hidden bg-white py-12 sm:py-16 lg:py-20">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <ManagedImg
            src="/media/founder-bg.webp"
            alt=""
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 h-full w-full object-cover object-right opacity-80"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-r from-white/95 via-white/85 to-white/60"
          />

          <div className="relative z-10 grid w-full items-center gap-10 px-5 sm:px-8 lg:grid-cols-12 lg:gap-14 lg:px-12 xl:gap-20 xl:px-16">
            <Reveal className="lg:col-span-7">
              <div className="flex items-center gap-3 text-xs font-bold uppercase tracking-[0.2em] text-[#1469b3]">
                <span
                  aria-hidden="true"
                  className="inline-block h-[2px] w-10 shrink-0 rounded-full bg-[#1469b3]"
                />
                <span>Who We Are</span>
              </div>

              <h2 className="mt-4 font-display text-3xl font-extrabold leading-[1.06] tracking-tight text-[#081A2E] sm:text-4xl lg:text-[3.2rem] xl:text-[3.6rem]">
                Driven by Vision
                <span className="mt-1 block italic text-[#1469b3]">
                  Defined by Impact
                </span>
              </h2>

              <div className="mt-5 max-w-[60ch] space-y-3.5 text-sm leading-relaxed text-[#36556d] sm:text-base lg:text-[1.02rem]">
                <p>
                  Sunil Sethi, the Founder of Art Media Advertising Pvt Ltd,
                  established the company in 1997 with a vision to create
                  impactful opportunities in the Out-of-Home (OOH) advertising
                  industry — driven by entrepreneurial vision, deep industry
                  understanding, and a commitment to innovation
                </p>
                <p>
                  Under his leadership, Art Media Advertising has grown into a
                  recognised name in outdoor media, expanding its network and
                  diversifying into Outdoor Media, Events and Entertainment to
                  build lasting partnerships and meaningful brand visibility
                  across audiences and markets
                </p>
              </div>

              {/* Editorial Pull Quote */}
              <blockquote className="mt-7 max-w-[52ch] border-l-[3px] border-[#1469b3] pl-5 text-[0.95rem] font-medium italic leading-relaxed text-[#081A2E] sm:text-lg">
                &ldquo;Advertising is more than visibility — it is about
                building meaningful connections, earning trust, and creating
                experiences that resonate beyond the billboard&rdquo;
              </blockquote>

              {/* Quiet inline industries line */}
              <div className="mt-8 border-t border-[#DCE6EF] pt-5">
                <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#64748B]">
                  Industries We Serve
                </p>
                <p className="mt-2 text-sm font-medium leading-relaxed text-[#1E3A5F]">
                  Real Estate, Entertainment, Education, Financial Services,
                  FMCG, Healthcare, Fashion &amp; Retail
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.12} className="lg:col-span-5">
              <div className="relative mx-auto aspect-square w-full max-w-[360px] overflow-hidden rounded-3xl bg-[#1a1630] shadow-[0_24px_56px_-20px_rgba(8,26,46,0.38)] sm:max-w-[440px] lg:ml-auto lg:mr-0 lg:max-h-[520px] lg:max-w-[500px]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <ManagedImg
                  src="/media/founder.webp"
                  alt="Mr Sunil Sethi — Founder & Director, Art Media"
                  className="h-full w-full object-cover object-top transition-transform duration-700 hover:scale-[1.03]"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-[#081A2E]/95 via-[#081A2E]/60 to-transparent"
                />
                <div className="absolute inset-x-0 bottom-0 p-6 text-white sm:p-7">
                  <p className="font-display text-lg font-extrabold uppercase tracking-wide text-white sm:text-xl">
                    Mr Sunil Sethi
                  </p>
                  <p className="mt-0.5 text-xs font-medium text-white/90 sm:text-sm">
                    Founder &amp; Director, Art Media Advertising Pvt Ltd
                  </p>
                  <p className="mt-1 text-[11px] text-white/75 sm:text-xs">
                    Leading outdoor &amp; digital growth since 1997, Trustee of
                    PARI Foundation Trust
                  </p>
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        {/* Team Section */}
        <TeamSection />

        {/* What We Bring Together */}
        <section className="relative z-10 !mt-0 bg-[#F6F8FB] py-14 sm:py-16 lg:py-20">
          <div className="w-full px-5 sm:px-8 lg:px-12 xl:px-16">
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
                    brand visibility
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
                        <ManagedImg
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

        {/* Bottom Full-Screen Brand Story CTA */}
        <section className="relative z-10 !mt-0 flex min-h-[520px] w-full flex-col justify-between overflow-hidden bg-[#081A2E] text-white sm:min-h-[600px] lg:min-h-[660px]">
          {/* Background photography + brand blue duotone */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <ManagedImg
            src="/media/services-hero.webp"
            alt=""
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center opacity-35"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-br from-[#081A2E]/95 via-[#1469b3]/80 to-[#081A2E]/95"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-28 right-1/4 h-96 w-96 rounded-full bg-[#38BDF8]/20 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none select-none absolute bottom-14 right-6 font-display text-[clamp(4.5rem,14vw,12rem)] font-black uppercase leading-none tracking-tighter text-white/[0.045]"
          >
            ART MEDIA
          </div>

          {/* Main CTA Content */}
          <div className="relative z-10 grid w-full flex-1 items-center gap-10 px-5 pt-16 pb-12 sm:px-8 sm:pt-20 lg:grid-cols-12 lg:gap-12 lg:px-12 xl:px-16">
            <Reveal className="lg:col-span-7">
              <span className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.2em] text-[#DCEEFF] backdrop-blur-sm">
                <span
                  aria-hidden="true"
                  className="h-1.5 w-1.5 rounded-full bg-[#38BDF8]"
                />
                Let&apos;s Build Something Iconic
              </span>

              <h2 className="mt-5 font-display text-[clamp(2.2rem,5vw,4.5rem)] font-extrabold leading-[1.03] tracking-[-0.03em] text-white">
                Have a{" "}
                <span className="italic text-[#BAE6FD]">brand story</span>
                <span className="mt-1 block">to put out into the world?</span>
              </h2>

              <p className="mt-5 max-w-[54ch] text-sm leading-relaxed text-white/85 sm:text-base lg:text-lg">
                From landmark highway hoardings and metro transit wraps to
                digital campaigns and live brand activations — let&apos;s place
                your brand where people actually look
              </p>

              <div className="mt-8 flex flex-nowrap items-center gap-2 sm:flex-wrap sm:gap-3.5">
                <Link
                  href="/contact"
                  className="inline-flex shrink-0 items-center justify-center gap-1.5 whitespace-nowrap rounded-full bg-white px-4 py-2.5 text-[11px] font-bold uppercase tracking-wide text-[#081A2E] shadow-lg transition-transform duration-300 hover:-translate-y-0.5 hover:bg-[#EEF5FC] !no-underline sm:gap-2.5 sm:px-7 sm:py-3.5 sm:text-sm sm:tracking-wider"
                >
                  Let&apos;s Talk
                  <ArrowRight className="h-3.5 w-3.5 text-[#1469b3] sm:h-4 sm:w-4" aria-hidden="true" />
                </Link>
                <Link
                  href="/contact#book"
                  className="inline-flex shrink-0 items-center justify-center gap-1.5 whitespace-nowrap rounded-full border border-white/35 bg-white/10 px-4 py-2.5 text-[11px] font-bold uppercase tracking-wide text-white backdrop-blur-sm transition-colors hover:bg-white/20 !text-white !no-underline sm:gap-2.5 sm:px-7 sm:py-3.5 sm:text-sm sm:tracking-wider"
                >
                  <Calendar className="h-3.5 w-3.5 sm:h-4 sm:w-4" aria-hidden="true" />
                  Schedule a Call
                </Link>
              </div>
            </Reveal>

            {/* Right Interactive Highlight Cards */}
            <Reveal delay={0.12} className="grid gap-3.5 sm:grid-cols-3 lg:col-span-5 lg:grid-cols-1">
              {[
                {
                  icon: MapPin,
                  title: "60+ Prime Locations",
                  desc: "High-footfall outdoor & indoor spaces across Mumbai",
                },
                {
                  icon: Clock,
                  title: "24-Hour Proposal",
                  desc: "Tailored media plans built around your campaign goals",
                },
                {
                  icon: Layers,
                  title: "End-to-End Execution",
                  desc: "Strategy, creative adaptation, permits & installation",
                },
              ].map(({ icon: Icon, title, desc }) => (
                <div
                  key={title}
                  className="group flex items-start gap-4 rounded-2xl border border-white/15 bg-white/[0.08] p-4 backdrop-blur-md transition-all duration-300 hover:border-white/35 hover:bg-white/[0.14] sm:p-5"
                >
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/15 text-[#BAE6FD] transition-colors group-hover:bg-white group-hover:text-[#1469b3]">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="font-display text-sm font-bold text-white sm:text-base">
                      {title}
                    </p>
                    <p className="mt-0.5 text-xs leading-relaxed text-white/75 sm:text-sm">
                      {desc}
                    </p>
                  </div>
                </div>
              ))}
            </Reveal>
          </div>

          {/* Bottom Format Strip */}
          <div className="relative z-10 border-t border-white/15 bg-[#081A2E]/60 px-5 py-4 backdrop-blur-sm sm:px-8 lg:px-12 xl:px-16">
            <div className="grid grid-cols-2 gap-x-4 gap-y-2.5 text-center text-[10px] font-bold uppercase tracking-[0.16em] text-white/75 sm:flex sm:flex-wrap sm:items-center sm:justify-between sm:gap-x-8 sm:text-[11px] sm:tracking-[0.22em]">
              <span>Billboards</span>
              <span>Digital OOH</span>
              <span>Metro &amp; Bus Transit</span>
              <span>Indoor &amp; Mall Media</span>
              <span>Events &amp; Activations</span>
              <span>Exhibitions</span>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
