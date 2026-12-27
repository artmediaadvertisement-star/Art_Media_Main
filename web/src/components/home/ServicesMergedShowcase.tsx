"use client";

import { ManagedImg } from "@/components/media/ManagedMedia";
import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { ArrowFillButton } from "@/components/ui/ArrowFillButton";

interface MergedServiceSlide {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  href: string;
  imageUrl: string;
  imageAlt: string;
}

const serviceSlides: MergedServiceSlide[] = [
  {
    id: "ooh-dooh",
    index: "01",
    title: "OOH & DOOH",
    subtitle: "Landmark hoardings, billboards & digital screens",
    href: "/services/outdoor-media",
    imageUrl: "/media/showcase/showcase-ooh.webp",
    imageAlt: "Bright sunlit urban unipole billboard displaying colorful lifestyle campaign",
  },
  {
    id: "transit-media",
    index: "02",
    title: "Transit Media",
    subtitle: "Metro rail, local trains, bus wraps & shelters",
    href: "/services/transit-media",
    imageUrl: "/media/showcase/showcase-transit.webp",
    imageAlt: "Bright elevated metro train crossing viaduct above palm-lined boulevard",
  },
  {
    id: "digital-marketing",
    index: "03",
    title: "Digital Marketing",
    subtitle: "Social, SEO, paid ads & interactive content",
    href: "/services/digital-marketing",
    imageUrl: "/media/showcase/showcase-digital.webp",
    imageAlt: "Sunlit modern creative marketing studio workspace with analytics devices",
  },
  {
    id: "events",
    index: "04",
    title: "Events",
    subtitle: "Brand launches, activations & live experiences",
    href: "/services/events",
    imageUrl: "/media/showcase/showcase-events.webp",
    imageAlt: "Golden-hour outdoor brand launch event stage and audience",
  },
  {
    id: "entertainment",
    index: "05",
    title: "Entertainment",
    subtitle: "Podcasts, YouTube shows & celebrity storytelling",
    href: "/services/entertainment",
    imageUrl: "/media/showcase/showcase-entertainment.webp",
    imageAlt: "Art Media Entertainment studio and stage showcase",
  },
  {
    id: "exhibitions-conferences",
    index: "06",
    title: "Exhibitions & Conferences",
    subtitle: "Trade pavilions, summits & brand showcases",
    href: "/services/exhibitions-conferences",
    imageUrl: "/media/service-exhibitions.webp",
    imageAlt: "Modern exhibition pavilion and conference showcase",
  },
];

export function ServicesMergedShowcase() {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeSlide = serviceSlides[activeIndex] ?? serviceSlides[0]!;

  return (
    <section
      id="about"
      aria-labelledby="merged-services-heading"
      className="relative w-full overflow-hidden bg-gradient-to-br from-[#1469b3] via-[#125DA0] to-[#0B3C6A] py-10 sm:py-14 lg:py-20"
    >
      {/* Subtle ambient glow accents */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 -top-24 h-80 w-80 rounded-full bg-[#38BDF8]/20 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 right-1/4 h-96 w-96 rounded-full bg-white/10 blur-3xl"
      />

      <div className="relative z-10 w-full px-5 sm:px-8 lg:px-12 xl:px-16">
        {/* Top Centered Header */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="mb-8 flex flex-col items-center text-center sm:mb-10"
        >
          <div className="flex items-center gap-3 text-xs font-bold uppercase tracking-[0.22em] text-[#DCEEFF]">
            <span
              aria-hidden="true"
              className="inline-block h-[2px] w-10 rounded-full bg-[#BAE6FD]/80"
            />
            <span>Our Services</span>
            <span
              aria-hidden="true"
              className="inline-block h-[2px] w-10 rounded-full bg-[#BAE6FD]/80"
            />
          </div>
          <h2
            id="merged-services-heading"
            className="font-display mt-3 text-3xl font-extrabold leading-tight tracking-tight text-white sm:text-4xl lg:text-[3rem]"
          >
            Explore All{" "}
            <span className="font-serif-accent font-normal italic text-[#BAE6FD]">
              Services
            </span>
          </h2>
        </motion.div>

        {/* Unified 3-Column Elevated Card */}
        <motion.div
          initial={{ opacity: 0, y: 26 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="grid w-full overflow-hidden rounded-[26px] border border-white/25 bg-white shadow-[0_32px_80px_-28px_rgba(8,26,46,0.48)] lg:grid-cols-12"
        >
          {/* Left Column: Built on Media Ownership */}
          <div className="flex flex-col items-center justify-between gap-4 border-b border-[#E2E8F0] p-6 text-center sm:gap-5 sm:p-7 lg:col-span-4 lg:items-start lg:gap-6 lg:border-b-0 lg:border-r lg:p-10 lg:text-left xl:p-11">
            <div className="flex flex-col items-center lg:items-start">
              <p className="inline-flex items-center gap-3 font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-[#1469b3]">
                <span aria-hidden="true" className="h-px w-8 bg-[#1469b3]/60 lg:hidden" />
                <span>Art Media Pvt Ltd</span>
                <span aria-hidden="true" className="h-px w-8 bg-[#1469b3]/60 lg:w-10" />
              </p>

              <h3 className="font-display mt-3 text-[1.45rem] font-extrabold leading-[1.14] tracking-tight text-[#0E4D8A] sm:mt-4 sm:text-3xl xl:text-[2.35rem]">
                Built on Media Ownership
                <span className="mt-1 block">
                  Driven by{" "}
                  <span className="font-serif-accent font-normal italic text-[#0EA5E9]">
                    360° Execution
                  </span>
                </span>
              </h3>

              <p className="mx-auto mt-3 max-w-[38ch] text-[13.5px] leading-relaxed text-[#475569] sm:mt-4 sm:text-[0.95rem] lg:mx-0 lg:max-w-[40ch]">
                A leading media-owner advertising agency combining owned outdoor
                media, digital marketing, and live events to deliver consistent
                brand visibility across India
              </p>
            </div>

            <div className="pt-1 lg:pt-2">
              <ArrowFillButton
                btnText="Our Projects"
                href="/projects"
                bgColor="#EEF5FC"
                borderColor="#1469b3"
                textColor="#10518C"
                fillBgColor="#1469b3"
                fillTextColor="#FFFFFF"
                hoverFillBgColor="#081A2E"
                hoverFillTextColor="#FFFFFF"
                arrowColor="#FFFFFF"
                hoverArrowColor="#FFFFFF"
              />
            </div>
          </div>

          {/* Mobile & Tablet Compact Visual Grid (hidden on desktop) */}
          <div className="grid grid-cols-2 gap-2.5 bg-[#F8FAFC] p-3.5 sm:gap-3.5 sm:p-5 lg:hidden">
            {serviceSlides.map((slide, idx) => {
              const isFeatured = idx === 0 || idx === serviceSlides.length - 1;
              return (
                <motion.div
                  key={slide.id}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: "some" }}
                  transition={{
                    duration: 0.45,
                    delay: idx * 0.05,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className={isFeatured ? "col-span-2" : ""}
                >
                <Link
                  href={slide.href}
                  className={`group flex h-full flex-col overflow-hidden rounded-2xl border border-[#DCE6EF] bg-white shadow-xs transition-all duration-200 active:scale-[0.99] !no-underline ${
                    isFeatured ? "sm:flex-row sm:items-stretch" : ""
                  }`}
                >
                  <div
                    className={`relative w-full overflow-hidden bg-[#081A2E] ${
                      isFeatured
                        ? "aspect-[16/8] sm:aspect-auto sm:w-2/5 sm:min-h-[120px]"
                        : "aspect-[4/3]"
                    }`}
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <ManagedImg
                      src={slide.imageUrl}
                      alt={slide.imageAlt}
                      loading="lazy"
                      className="h-full w-full object-cover object-center transition-transform duration-300 group-hover:scale-105"
                    />
                    <span className="absolute left-2 top-2 rounded-full bg-[#081A2E]/75 px-2 py-0.5 font-mono text-[10px] font-bold text-white backdrop-blur-xs">
                      {slide.index}
                    </span>
                  </div>
                  <div className="flex flex-1 items-start justify-between gap-2 p-2.5 sm:p-3.5">
                    <div className="min-w-0">
                      <p className="font-display text-xs font-extrabold uppercase leading-tight tracking-tight text-[#081A2E] sm:text-sm">
                        {slide.title}
                      </p>
                      <p className="mt-1 line-clamp-2 text-[11px] leading-snug text-[#475569] sm:text-xs">
                        {slide.subtitle}
                      </p>
                    </div>
                    <ArrowUpRight
                      className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#1469b3] sm:h-4 sm:w-4"
                      aria-hidden="true"
                    />
                  </div>
                </Link>
                </motion.div>
              );
            })}
          </div>

          {/* Middle Column: Interactive Vertical Service Switcher (Desktop) */}
          <div
            className="hidden flex-col divide-y divide-[#E2E8F0] border-b border-[#E2E8F0] bg-[#F8FAFC] lg:col-span-4 lg:flex lg:border-b-0 lg:border-r"
            role="tablist"
            aria-label="Service verticals"
          >
            {serviceSlides.map((slide, idx) => {
              const isActive = idx === activeIndex;
              return (
                <Link
                  key={slide.id}
                  href={slide.href}
                  role="tab"
                  aria-selected={isActive}
                  onMouseEnter={() => setActiveIndex(idx)}
                  onFocus={() => setActiveIndex(idx)}
                  className={`group relative flex flex-1 items-center justify-between gap-3 px-4 py-3 text-left transition-all duration-300 !no-underline sm:gap-4 sm:px-6 sm:py-4 lg:px-7 lg:py-5 ${
                    isActive
                      ? "bg-white text-[#1469b3]"
                      : "bg-transparent text-[#64748B] hover:bg-white/70 hover:text-[#081A2E]"
                  }`}
                >
                  {/* Active left accent bar */}
                  <span
                    aria-hidden="true"
                    className={`absolute bottom-0 left-0 top-0 w-1 rounded-r-full bg-[#1469b3] transition-transform duration-300 ${
                      isActive ? "scale-y-100" : "scale-y-0"
                    }`}
                  />

                  <div className="min-w-0">
                    <div className="flex items-center gap-2.5">
                      <span
                        className={`font-mono text-[11px] font-bold tabular-nums transition-colors ${
                          isActive ? "text-[#1469b3]" : "text-[#94A3B8]"
                        }`}
                      >
                        {slide.index}
                      </span>
                      <span
                        className={`font-display text-base font-extrabold uppercase tracking-tight transition-colors sm:text-lg xl:text-[1.2rem] ${
                          isActive ? "text-[#1469b3]" : "text-[#334155]/75 group-hover:text-[#081A2E]"
                        }`}
                      >
                        {slide.title}
                      </span>
                    </div>
                    <p
                      className={`mt-1 pl-7 text-xs leading-snug transition-colors ${
                        isActive ? "text-[#475569]" : "text-[#94A3B8]"
                      }`}
                    >
                      {slide.subtitle}
                    </p>
                  </div>

                  <ArrowUpRight
                    className={`h-4 w-4 shrink-0 transition-all duration-300 ${
                      isActive
                        ? "translate-x-0.5 -translate-y-0.5 text-[#1469b3] opacity-100"
                        : "text-[#94A3B8] opacity-40 group-hover:opacity-100"
                    }`}
                    aria-hidden="true"
                  />
                </Link>
              );
            })}
          </div>

          {/* Right Column: Dynamic Bright AI Image Preview (Desktop) */}
          <div className="relative hidden min-h-[220px] overflow-hidden bg-[#081A2E] sm:min-h-[300px] lg:col-span-4 lg:block lg:min-h-[440px]">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeSlide.id}
                initial={{ opacity: 0, scale: 1.05 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                className="absolute inset-0"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <ManagedImg
                  src={activeSlide.imageUrl}
                  alt={activeSlide.imageAlt}
                  className="h-full w-full object-cover object-center"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#081A2E]/90 via-[#081A2E]/20 to-transparent"
                />
              </motion.div>
            </AnimatePresence>

            {/* Bottom caption & link */}
            <div className="absolute inset-x-0 bottom-0 z-10 flex items-end justify-between gap-4 p-6 text-white">
              <div>
                <p className="font-display text-xl font-extrabold leading-tight tracking-tight text-white">
                  {activeSlide.title}
                </p>
                <p className="mt-1 text-xs leading-relaxed text-white/80 sm:text-sm">
                  {activeSlide.subtitle}
                </p>
              </div>
              <Link
                href={activeSlide.href}
                aria-label={`Explore ${activeSlide.title}`}
                className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white text-[#1469b3] shadow-lg transition-transform duration-300 hover:scale-110 !no-underline"
              >
                <ArrowUpRight className="h-5 w-5" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
