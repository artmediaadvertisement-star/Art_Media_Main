"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { Award, Flag, Layers, MapPin, MonitorPlay } from "lucide-react";

interface Milestone {
  id: string;
  title: string;
  subtitle?: string;
  description: string;
  highlight?: string;
  icon: typeof Flag;
  threshold: number;
  cx: number;
  cy: number;
}

const MILESTONES: readonly Milestone[] = [
  {
    id: "beginning",
    title: "1997",
    subtitle: "The Beginning",
    description:
      "Founded in Mumbai with a vision to create impactful brand visibility through outdoor advertising",
    icon: Flag,
    threshold: 0.1,
    cx: 120,
    cy: 76,
  },
  {
    id: "strength",
    title: "Building",
    subtitle: "Strength",
    description:
      "Established a strong presence in Outdoor Advertising (OOH) with a growing portfolio of leading brands",
    icon: Layers,
    threshold: 0.28,
    cx: 360,
    cy: 64,
  },
  {
    id: "innovation",
    title: "Driving",
    subtitle: "Innovation",
    description:
      "Expanded into DOOH, Indoor Advertising and Events & Entertainment through our vertical,",
    highlight: "Art Media Entertainment",
    icon: MonitorPlay,
    threshold: 0.48,
    cx: 600,
    cy: 56,
  },
  {
    id: "footprint",
    title: "A Pan-India",
    subtitle: "Footprint",
    description:
      "Scaled operations across key markets in India, with a strong and trusted presence in North Mumbai",
    icon: MapPin,
    threshold: 0.68,
    cx: 840,
    cy: 46,
  },
  {
    id: "excellence",
    title: "30+ Years",
    subtitle: "Of Excellence",
    description:
      "A nationally recognized OOH leader, honoured with prestigious industry awards and the trust of top brands across sectors",
    icon: Award,
    threshold: 0.86,
    cx: 1080,
    cy: 34,
  },
];

// Gently rising 5-peak wave across 1200×104 viewBox matching the 5 milestone columns
const WAVE_PATH =
  "M 16 94 C 52 86, 86 76, 120 76 C 178 76, 206 94, 240 94 C 282 94, 318 64, 360 64 C 414 64, 446 84, 480 84 C 522 84, 558 56, 600 56 C 654 56, 686 76, 720 76 C 762 76, 798 46, 840 46 C 894 46, 926 62, 960 62 C 1002 62, 1038 34, 1080 34 C 1118 34, 1150 26, 1180 22";

const WAVE_FILL_PATH = `${WAVE_PATH} L 1200 104 L 0 104 Z`;

export function HeritageStatsSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const pathRef = useRef<SVGPathElement | null>(null);
  const [progress, setProgress] = useState(0);
  const [pathLength, setPathLength] = useState(1260);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const media = window.matchMedia(
      "(prefers-reduced-motion: reduce), (max-width: 1023px), (max-width: 1366px) and (pointer: coarse)",
    );
    const updateMedia = () => {
      setReducedMotion(media.matches);
      if (media.matches) setProgress(1);
    };
    updateMedia();
    media.addEventListener("change", updateMedia);
    return () => media.removeEventListener("change", updateMedia);
  }, []);

  useEffect(() => {
    if (pathRef.current) {
      setPathLength(pathRef.current.getTotalLength());
    }
  }, []);

  useEffect(() => {
    if (reducedMotion) {
      setProgress(1);
      return;
    }

    let rafId = 0;

    const updateProgress = () => {
      rafId = 0;
      const el = sectionRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || 800;

      const startTop = vh * 0.92;
      const endTop = vh * 0.32;
      const raw = (startTop - rect.top) / Math.max(1, startTop - endTop);
      setProgress(Math.max(0, Math.min(1, raw)));
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateProgress);
      }
    };

    updateProgress();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [reducedMotion]);

  const dashOffset = pathLength * (1 - progress);
  const arrowReady = reducedMotion || progress >= 0.94;

  return (
    <section
      ref={sectionRef}
      id="our-journey"
      aria-labelledby="our-journey-heading"
      className="relative overflow-hidden bg-gradient-to-b from-[#EEF5FC]/70 via-[#F8FBFF] to-white py-12 sm:py-16 lg:py-20"
    >
      {/* Subtle atmospheric glow accents */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-28 top-10 h-72 w-72 rounded-full bg-[#1668B2]/[0.08] blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 bottom-0 h-80 w-80 rounded-full bg-[#0EA5E9]/[0.08] blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Centered Header */}
        <header className="mx-auto max-w-2xl text-center">
          <div className="flex items-center justify-center gap-3 text-[11px] font-bold uppercase tracking-[0.22em] text-[#081A2E]/75 sm:text-xs">
            <span aria-hidden="true" className="h-[1.5px] w-10 rounded-full bg-[#1668B2]/45 sm:w-14" />
            <span>Art Media Advertising</span>
            <span aria-hidden="true" className="h-[1.5px] w-10 rounded-full bg-[#1668B2]/45 sm:w-14" />
          </div>

          <h2
            id="our-journey-heading"
            className="font-display mt-2.5 text-4xl font-bold italic leading-tight tracking-tight text-[#0E4D8A] sm:text-5xl lg:text-[3.5rem]"
          >
            Our Journey
          </h2>

          <p className="mt-2 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#334155] sm:text-xs">
            From a Mumbai Beginning to a Pan-India Presence
          </p>
        </header>

        {/* Desktop Flowing Wavy Timeline */}
        <div className="relative mt-10 hidden lg:block">
          {/* SVG wave track + progress stroke + arrow head */}
          <div className="relative h-[104px] w-full">
            <svg
              viewBox="0 0 1200 104"
              fill="none"
              className="h-full w-full overflow-visible"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <defs>
                <linearGradient id="journeyWaveGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#38BDF8" />
                  <stop offset="45%" stopColor="#1D75D1" />
                  <stop offset="100%" stopColor="#0E4D8A" />
                </linearGradient>
                <linearGradient id="journeyWaveFill" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#1668B2" stopOpacity="0.12" />
                  <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
                </linearGradient>
              </defs>

              <path d={WAVE_FILL_PATH} fill="url(#journeyWaveFill)" />

              <path
                d={WAVE_PATH}
                stroke="#CFE3F5"
                strokeWidth="3.5"
                strokeLinecap="round"
              />

              <path
                ref={pathRef}
                d={WAVE_PATH}
                stroke="url(#journeyWaveGrad)"
                strokeWidth="4.5"
                strokeLinecap="round"
                strokeDasharray={pathLength}
                strokeDashoffset={dashOffset}
              />

              <path
                d="M 1168 15 L 1184 21.5 L 1171 32"
                stroke="#0E4D8A"
                strokeWidth="4.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                style={{
                  opacity: arrowReady ? 1 : 0,
                  transform: arrowReady ? "translateX(0)" : "translateX(-8px)",
                  transition: "opacity 260ms ease, transform 260ms ease",
                }}
              />
            </svg>

            {/* 5 Circular Icon Nodes anchored directly along the wave peaks */}
            {MILESTONES.map((item) => {
              const Icon = item.icon;
              const active = reducedMotion || progress >= item.threshold;
              return (
                <div
                  key={item.id}
                  className="group absolute -translate-x-1/2 -translate-y-1/2"
                  style={{
                    left: `${(item.cx / 1200) * 100}%`,
                    top: `${(item.cy / 104) * 100}%`,
                  }}
                >
                  <div
                    className="flex h-12 w-12 items-center justify-center rounded-full border-2 border-[#1668B2] bg-white text-[#10518C] shadow-[0_8px_22px_-6px_rgba(22,104,178,0.35)] ring-4 ring-white/80 transition-all duration-300 group-hover:scale-110 group-hover:bg-[#1668B2] group-hover:text-white"
                    style={{
                      opacity: active ? 1 : 0.35,
                      transform: active ? "scale(1)" : "scale(0.75)",
                    }}
                  >
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                </div>
              );
            })}
          </div>

          {/* 5 Milestone Columns with subtle vertical dividers */}
          <ol className="mt-4 grid grid-cols-5 divide-x divide-[#D8E6F3]/80">
            {MILESTONES.map((item) => {
              const active = reducedMotion || progress >= item.threshold;
              return (
                <li
                  key={item.id}
                  className="px-5 text-center transition-all duration-500 ease-out"
                  style={{
                    opacity: active ? 1 : 0.28,
                    transform: active ? "translateY(0)" : "translateY(14px)",
                  }}
                >
                  <h3 className="font-display text-lg font-extrabold uppercase leading-tight tracking-tight text-[#0E4D8A] xl:text-xl">
                    {item.title}
                    {item.subtitle && (
                      <span className="mt-0.5 block text-[13px] font-bold tracking-[0.04em] text-[#081A2E] xl:text-sm">
                        {item.subtitle}
                      </span>
                    )}
                  </h3>
                  <p className="mt-2.5 text-[13px] leading-relaxed text-[#334155]">
                    {item.description}
                    {item.highlight && (
                      <>
                        {" "}
                        <strong className="font-semibold italic text-[#1668B2]">
                          {item.highlight}
                        </strong>
                      </>
                    )}
                  </p>
                </li>
              );
            })}
          </ol>
        </div>

        {/* Mobile & Tablet Vertical Connected Timeline */}
        <ol className="relative mt-9 space-y-6 before:absolute before:bottom-3 before:left-[23px] before:top-3 before:w-[2.5px] before:rounded-full before:bg-gradient-to-b before:from-[#38BDF8] before:via-[#1668B2] before:to-[#0E4D8A] lg:hidden">
          {MILESTONES.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.li
                key={item.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: "some" }}
                transition={{
                  duration: 0.45,
                  delay: idx * 0.06,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="relative flex items-start gap-4"
              >
                <div className="relative z-10 flex h-12 w-12 shrink-0 items-center justify-center rounded-full border-2 border-[#1668B2] bg-white text-[#10518C] shadow-sm">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <div className="min-w-0 flex-1 rounded-2xl border border-[#DCE8F5] bg-white/90 p-4 shadow-xs backdrop-blur-xs">
                  <h3 className="font-display text-base font-extrabold uppercase leading-tight tracking-tight text-[#0E4D8A]">
                    {item.title}
                    {item.subtitle && (
                      <span className="ml-1.5 text-xs font-bold tracking-[0.04em] text-[#081A2E]">
                        {item.subtitle}
                      </span>
                    )}
                  </h3>
                  <p className="mt-1.5 text-[13px] leading-relaxed text-[#334155]">
                    {item.description}
                    {item.highlight && (
                      <>
                        {" "}
                        <strong className="font-semibold italic text-[#1668B2]">
                          {item.highlight}
                        </strong>
                      </>
                    )}
                  </p>
                </div>
              </motion.li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
