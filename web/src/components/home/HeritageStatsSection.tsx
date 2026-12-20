"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { TextRoll } from "@/components/ui/TextRoll";

const milestones = [
  {
    id: "established",
    eyebrow: "Established",
    title: "1997",
    accent: "in Mumbai",
    threshold: 0.14,
  },
  {
    id: "experience",
    eyebrow: "Experience",
    title: "25+ Years",
    accent: "of Industry Excellence",
    threshold: 0.38,
  },
  {
    id: "presence",
    eyebrow: "Presence",
    title: "Pan-India",
    accent: "Campaigns Across\nKey Markets",
    threshold: 0.64,
  },
] as const;

// Wavy horizontal path across a 1200x72 viewBox with 4 peaks/nodes at x = 150, 450, 750, 1050
const WAVE_PATH =
  "M 30 56 C 85 32, 115 24, 150 24 C 225 24, 260 52, 315 52 C 370 52, 405 24, 450 24 C 525 24, 560 52, 615 52 C 670 52, 705 24, 750 24 C 825 24, 860 52, 915 52 C 970 52, 1005 24, 1050 24 C 1095 24, 1130 16, 1168 18";

const NODE_POSITIONS = [
  { x: 150, y: 24, threshold: 0.14 },
  { x: 450, y: 24, threshold: 0.38 },
  { x: 750, y: 24, threshold: 0.64 },
  { x: 1050, y: 24, threshold: 0.88 },
];

export function HeritageStatsSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const pathRef = useRef<SVGPathElement | null>(null);
  const [progress, setProgress] = useState(0);
  const [pathLength, setPathLength] = useState(1260);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce), (max-width: 1023px), (max-width: 1366px) and (pointer: coarse)");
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

      const startTop = vh * 0.95;
      const endTop = vh * 0.42;
      const raw = (startTop - rect.top) / Math.max(1, startTop - endTop);
      const clamped = Math.max(0, Math.min(1, raw));
      setProgress(clamped);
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

  const pageShiftX = reducedMotion ? 0 : (progress - 1) * 56;
  const dashOffset = pathLength * (1 - progress);
  const arrowReady = progress >= 0.94;

  return (
    <section
      ref={sectionRef}
      aria-label="Verified company milestones"
      className="relative overflow-hidden bg-white py-8 sm:py-10 lg:py-10"
    >
      {/* Subtle corner wave accents */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 -top-24 h-64 w-64 rounded-full bg-[#1668B2]/[0.06] blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -right-24 h-64 w-64 rounded-full bg-[#1668B2]/[0.08] blur-3xl"
      />

      <div
        className="relative mx-auto max-w-7xl px-4 will-change-transform sm:px-6 lg:px-8"
        style={{
          transform: `translate3d(${pageShiftX.toFixed(2)}px, 0, 0)`,
          opacity: reducedMotion ? 1 : 0.25 + progress * 0.75,
        }}
      >
        {/* Flowing left-to-right wavy timeline arrow (desktop) */}
        <div className="hidden lg:block" aria-hidden="true">
          <svg
            viewBox="0 0 1200 72"
            fill="none"
            className="h-16 w-full overflow-visible"
            preserveAspectRatio="none"
          >
            <defs>
              <linearGradient
                id="heritageTimelineGrad"
                x1="0%"
                y1="0%"
                x2="100%"
                y2="0%"
              >
                <stop offset="0%" stopColor="#93C5FD" />
                <stop offset="45%" stopColor="#2563EB" />
                <stop offset="100%" stopColor="#10518C" />
              </linearGradient>
            </defs>

            <path
              d={WAVE_PATH}
              stroke="#E2E8F0"
              strokeWidth="2.5"
              strokeLinecap="round"
            />

            <path
              ref={pathRef}
              d={WAVE_PATH}
              stroke="url(#heritageTimelineGrad)"
              strokeWidth="3"
              strokeLinecap="round"
              strokeDasharray={pathLength}
              strokeDashoffset={dashOffset}
            />

            <path
              d="M 1156 10 L 1170 18 L 1157 27"
              stroke="#10518C"
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
              style={{
                opacity: arrowReady ? 1 : 0,
                transform: arrowReady ? "translateX(0)" : "translateX(-6px)",
                transition: "opacity 240ms ease, transform 240ms ease",
              }}
            />

            {NODE_POSITIONS.map((node, index) => {
              const active = progress >= node.threshold;
              return (
                <circle
                  key={index}
                  cx={node.x}
                  cy={node.y}
                  r="8"
                  fill="#FFFFFF"
                  stroke="#10518C"
                  strokeWidth="3"
                  style={{
                    opacity: active ? 1 : 0.25,
                    transformOrigin: `${node.x}px ${node.y}px`,
                    transform: active ? "scale(1)" : "scale(0.65)",
                    transition: "opacity 280ms ease, transform 280ms ease",
                  }}
                />
              );
            })}
          </svg>
        </div>

        {/* 4 Milestone columns with 3D letter-by-letter TextRoll */}
        <dl className="mt-2 grid grid-cols-1 gap-8 text-center sm:grid-cols-2 lg:mt-4 lg:grid-cols-4 lg:gap-0">
          {milestones.map((item, index) => {
            const active = reducedMotion || progress >= item.threshold;
            return (
              <div
                key={item.id}
                className="px-4 transition-all duration-500 ease-out lg:px-6"
                style={{
                  opacity: active ? 1 : 0.25,
                  transform: active ? "translateX(0px)" : "translateX(-16px)",
                }}
              >
                <dt className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#4B5563]">
                  {item.eyebrow}
                </dt>
                <dd className="font-display mt-2 text-3xl font-extrabold tracking-tight text-[#0A0A0A] sm:text-[2rem]">
                  <TextRoll
                    active={active}
                    duration={0.45}
                    getEnterDelay={(i) => index * 0.08 + i * 0.05}
                    getExitDelay={(i) => index * 0.08 + i * 0.05 + 0.16}
                  >
                    {item.title}
                  </TextRoll>
                </dd>
                <p className="font-serif-accent mt-1.5 whitespace-pre-line text-base italic leading-snug text-[#1668B2] sm:text-lg">
                  {item.accent}
                </p>
              </div>
            );
          })}

          {/* 4th Column: Know More -> About Us */}
          <div
            className="flex flex-col items-center justify-center px-4 transition-all duration-500 ease-out lg:px-6"
            style={{
              opacity: reducedMotion || progress >= 0.84 ? 1 : 0.25,
              transform:
                reducedMotion || progress >= 0.84
                  ? "translateX(0px)"
                  : "translateX(-16px)",
            }}
          >
            <dt className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#4B5563]">
              Know More
            </dt>
            <dd className="mt-3">
              <Link
                href="/about"
                className="inline-flex items-center gap-2 rounded-full bg-[#1668B2] px-6 py-2.5 text-sm font-semibold text-white shadow-sm transition-all hover:bg-[#10518C] hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1668B2] focus-visible:ring-offset-2"
              >
                <span>About Us</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </dd>
          </div>
        </dl>
      </div>
    </section>
  );
}
