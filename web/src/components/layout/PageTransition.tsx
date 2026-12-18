"use client";

import { useLayoutEffect, useRef, useState, type ReactNode } from "react";
import { usePathname } from "next/navigation";

type TransitionMode = "wet-wipe" | "wet-edge-vertical" | "clip-radial" | "clip-diagonal";

const TRANSITION_MS = 880;

function pickTransition(pathname: string): TransitionMode {
  if (pathname === "/" || pathname.startsWith("/about")) {
    return "clip-radial";
  }
  if (
    pathname.startsWith("/portfolio") ||
    pathname.startsWith("/blog")
  ) {
    return "clip-diagonal";
  }
  if (
    pathname.startsWith("/services") ||
    pathname.startsWith("/awards-recognition") ||
    pathname.startsWith("/sponsored-events") ||
    pathname.startsWith("/csr")
  ) {
    return "wet-edge-vertical";
  }
  return "wet-wipe";
}

export function PageTransition({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const prevPath = useRef(pathname);
  const timerRef = useRef<number | null>(null);
  const [active, setActive] = useState<{
    key: number;
    mode: TransitionMode;
  } | null>(null);

  useLayoutEffect(() => {
    if (prevPath.current === pathname) return;
    prevPath.current = pathname;

    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    if (timerRef.current) {
      window.clearTimeout(timerRef.current);
    }

    const mode = pickTransition(pathname);
    setActive((prev) => ({ key: (prev?.key ?? 0) + 1, mode }));

    timerRef.current = window.setTimeout(() => {
      setActive(null);
      timerRef.current = null;
    }, TRANSITION_MS);

    return () => {
      if (timerRef.current) {
        window.clearTimeout(timerRef.current);
        timerRef.current = null;
      }
    };
  }, [pathname]);

  const mode = active?.mode;
  const revealClass =
    mode === "wet-wipe"
      ? "page-reveal-horizontal"
      : mode === "wet-edge-vertical"
        ? "page-reveal-vertical"
        : mode === "clip-radial"
          ? "page-reveal-radial"
          : mode === "clip-diagonal"
            ? "page-reveal-diagonal"
            : undefined;

  return (
    <>
      {/* 1. Horizontal Wet Wipe + Liquid SVG Wave Edge (Careers, Contact, Legal) */}
      {mode === "wet-wipe" && (
        <div
          key={`wipe-${active?.key}`}
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-[70] overflow-hidden"
        >
          <div
            className="page-wet-edge-fringe absolute inset-y-0 w-[140vw] backdrop-blur-[6px]"
            style={{
              background:
                "linear-gradient(90deg, transparent 0%, rgba(56, 189, 248, 0.2) 14%, rgba(22, 104, 178, 0.14) 50%, rgba(56, 189, 248, 0.24) 86%, transparent 100%)",
            }}
          />
          <div className="page-wet-curtain absolute inset-y-0 flex w-[134vw] items-stretch">
            <svg
              viewBox="0 0 120 1000"
              preserveAspectRatio="none"
              className="h-full w-24 shrink-0 sm:w-36"
            >
              <defs>
                <linearGradient id="wet-trail-grad" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.1" />
                  <stop offset="45%" stopColor="#1668B2" stopOpacity="0.72" />
                  <stop offset="100%" stopColor="#0E4A82" stopOpacity="1" />
                </linearGradient>
              </defs>
              <path
                d="M120,0 L120,1000 L44,1000 C-10,835 92,675 38,505 C-14,340 94,175 46,0 Z"
                fill="url(#wet-trail-grad)"
              />
            </svg>
            <div className="relative flex-1 bg-gradient-to-r from-[#0E4A82] via-[#1668B2] to-[#080D18]">
              <div className="absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-[#38BDF8]/25 to-transparent" />
            </div>
            <svg
              viewBox="0 0 120 1000"
              preserveAspectRatio="none"
              className="h-full w-24 shrink-0 sm:w-32"
            >
              <defs>
                <linearGradient id="wet-lead-grad" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#080D18" stopOpacity="1" />
                  <stop offset="55%" stopColor="#1668B2" stopOpacity="0.7" />
                  <stop offset="100%" stopColor="#38BDF8" stopOpacity="0.14" />
                </linearGradient>
              </defs>
              <path
                d="M0,0 L72,0 C118,180 18,340 76,510 C128,670 24,835 76,1000 L0,1000 Z"
                fill="url(#wet-lead-grad)"
              />
            </svg>
          </div>
        </div>
      )}

      {/* 2. Vertical Wet Edge Wave Sweep (Services, Awards, Events, CSR) */}
      {mode === "wet-edge-vertical" && (
        <div
          key={`vert-${active?.key}`}
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-[70] overflow-hidden"
        >
          <div className="page-wet-vertical-fringe absolute inset-x-0 h-[132vh] backdrop-blur-[6px]" />
          <div className="page-wet-vertical-curtain absolute inset-x-0 flex h-[126vh] flex-col">
            <svg
              viewBox="0 0 1000 120"
              preserveAspectRatio="none"
              className="h-20 w-full shrink-0 sm:h-28"
            >
              <defs>
                <linearGradient id="wet-top-grad" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.14" />
                  <stop offset="55%" stopColor="#1668B2" stopOpacity="0.75" />
                  <stop offset="100%" stopColor="#0E4A82" stopOpacity="1" />
                </linearGradient>
              </defs>
              <path
                d="M0,120 L1000,120 L1000,46 C820,-10 660,92 490,38 C320,-14 165,94 0,48 Z"
                fill="url(#wet-top-grad)"
              />
            </svg>
            <div className="flex-1 bg-gradient-to-b from-[#0E4A82] via-[#1668B2] to-[#080D18]" />
            <svg
              viewBox="0 0 1000 120"
              preserveAspectRatio="none"
              className="h-20 w-full shrink-0 sm:h-28"
            >
              <defs>
                <linearGradient id="wet-bot-grad" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#080D18" stopOpacity="1" />
                  <stop offset="48%" stopColor="#1668B2" stopOpacity="0.76" />
                  <stop offset="100%" stopColor="#38BDF8" stopOpacity="0.12" />
                </linearGradient>
              </defs>
              <path
                d="M0,0 L0,72 C180,118 340,18 510,76 C670,128 835,24 1000,76 L1000,0 Z"
                fill="url(#wet-bot-grad)"
              />
            </svg>
          </div>
        </div>
      )}

      {/* 3. Radial Wet-Edge Ripple (Home, About) */}
      {mode === "clip-radial" && (
        <div
          key={`radial-${active?.key}`}
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-[70] flex items-center justify-center overflow-hidden"
        >
          <div className="page-radial-ring h-36 w-36 rounded-full border-[18px] border-[#38BDF8]/45 bg-[#1668B2]/20 backdrop-blur-[5px]" />
        </div>
      )}

      {/* 4. Diagonal Wet-Edge Sheen Sweep (Portfolio, Blog) */}
      {mode === "clip-diagonal" && (
        <div
          key={`diag-${active?.key}`}
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-[70] overflow-hidden"
        >
          <div
            className="page-diag-band absolute -inset-y-[35%] w-[65vw] backdrop-blur-[5px]"
            style={{
              background:
                "linear-gradient(90deg, transparent 0%, rgba(56, 189, 248, 0.25) 28%, rgba(22, 104, 178, 0.78) 52%, rgba(8, 13, 24, 0.85) 68%, rgba(56, 189, 248, 0.22) 86%, transparent 100%)",
            }}
          />
        </div>
      )}

      {/* Incoming Page Clip-Reveal Wrapper */}
      <div
        key={`reveal-${active?.key ?? "stable"}`}
        className={revealClass}
      >
        {children}
      </div>
    </>
  );
}
