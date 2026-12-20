"use client";

import { useCallback, useEffect, useRef, useState } from "react";

const STORAGE_KEY = "artmedia_preloader_seen";
const TOTAL_DURATION_MS = 1900;
const HOLD_AT_END_MS = 100;
const CURTAIN_DURATION_MS = 360;

type ReelBeat = {
  idx: string;
  cat: string;
  beatBg: "normal" | "blue";
  endPct: number;
};

const REEL_BEATS: readonly ReelBeat[] = [
  { idx: "01 / 08", cat: "KINETIC INTRO", beatBg: "normal", endPct: 11 },
  { idx: "02 / 08", cat: "HIGHWAY BILLBOARDS", beatBg: "normal", endPct: 26 },
  { idx: "03 / 08", cat: "KINETIC INTRO", beatBg: "normal", endPct: 36 },
  { idx: "04 / 08", cat: "DIGITAL STREET BOARDS", beatBg: "normal", endPct: 51 },
  { idx: "05 / 08", cat: "BRAND IMPACT", beatBg: "blue", endPct: 61 },
  { idx: "06 / 08", cat: "METRO TRANSIT MEDIA", beatBg: "normal", endPct: 76 },
  { idx: "07 / 08", cat: "SIGNATURE STATEMENT", beatBg: "normal", endPct: 87 },
  { idx: "READY", cat: "ART MEDIA ADS (P) LIMITED", beatBg: "normal", endPct: 100 },
];

type Phase = "playing" | "hiding" | "done";

export function Preloader() {
  const [phase, setPhase] = useState<Phase>("playing");
  const [progress, setProgress] = useState(0);
  const [started, setStarted] = useState(false);
  const [activeBeat, setActiveBeat] = useState(0);
  const [prevBeat, setPrevBeat] = useState(-1);

  const intervalRef = useRef<number | null>(null);
  const holdTimerRef = useRef<number | null>(null);
  const unmountTimerRef = useRef<number | null>(null);
  const activeBeatRef = useRef(0);
  const originalOverflowRef = useRef<string>("");

  const clearTimers = useCallback(() => {
    if (intervalRef.current !== null) {
      window.clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
    if (holdTimerRef.current !== null) {
      window.clearTimeout(holdTimerRef.current);
      holdTimerRef.current = null;
    }
    if (unmountTimerRef.current !== null) {
      window.clearTimeout(unmountTimerRef.current);
      unmountTimerRef.current = null;
    }
  }, []);

  const revealSite = useCallback(() => {
    clearTimers();
    try {
      window.sessionStorage.setItem(STORAGE_KEY, "1");
    } catch {
      // Ignore storage errors (private mode / restricted context)
    }
    document.body.style.overflow = originalOverflowRef.current;
    setPhase("hiding");
    unmountTimerRef.current = window.setTimeout(() => {
      document.documentElement.dataset.preloader = "skip";
      setPhase("done");
    }, CURTAIN_DURATION_MS + 50);
  }, [clearTimers]);

  useEffect(() => {
    try {
      if (
        document.documentElement.dataset.preloader === "skip" ||
        window.sessionStorage.getItem(STORAGE_KEY) === "1"
      ) {
        document.documentElement.dataset.preloader = "skip";
        setPhase("done");
        return;
      }
    } catch {
      // Continue if sessionStorage is unavailable
    }

    const connection = (navigator as Navigator & { connection?: { saveData?: boolean; effectiveType?: string } }).connection;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || connection?.saveData || connection?.effectiveType === "2g" || connection?.effectiveType === "slow-2g" || performance.now() > 2200) {
      try {
        window.sessionStorage.setItem(STORAGE_KEY, "1");
      } catch {
        // Ignore storage errors
      }
      document.documentElement.dataset.preloader = "skip";
      setPhase("done");
      return;
    }

    document.documentElement.dataset.preloader = "active";
    setStarted(true);
    originalOverflowRef.current = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    activeBeatRef.current = 0;
    setActiveBeat(0);
    setPrevBeat(-1);
    setProgress(0);
    setPhase("playing");

    const startTime = performance.now();
    intervalRef.current = window.setInterval(() => {
      const elapsed = performance.now() - startTime;
      const rawProgress = Math.min(1, elapsed / TOTAL_DURATION_MS);
      const pct = Math.min(100, Math.round(rawProgress * 100));
      setProgress(pct);

      let nextBeat = REEL_BEATS.findIndex((b) => pct <= b.endPct);
      if (nextBeat === -1) nextBeat = REEL_BEATS.length - 1;

      if (nextBeat !== activeBeatRef.current) {
        setPrevBeat(activeBeatRef.current);
        activeBeatRef.current = nextBeat;
        setActiveBeat(nextBeat);
      }

      if (rawProgress >= 1) {
        if (intervalRef.current !== null) {
          window.clearInterval(intervalRef.current);
          intervalRef.current = null;
        }
        holdTimerRef.current = window.setTimeout(() => {
          revealSite();
        }, HOLD_AT_END_MS);
      }
    }, 40);

    return () => {
      clearTimers();
      document.body.style.overflow = originalOverflowRef.current;
    };
  }, [clearTimers, revealSite]);

  if (phase === "done") {
    return null;
  }

  const currentMeta = REEL_BEATS[activeBeat] ?? REEL_BEATS[0];
  const isBlueBeat = phase === "playing" && currentMeta.beatBg === "blue";
  const isHidden = phase === "hiding";
  const activeDotIdx = activeBeat <= 2 ? 0 : activeBeat <= 4 ? 1 : 2;
  const formattedPct = progress < 10 ? `0${progress}` : String(progress);

  const frameClassName = (idx: number) => {
    const isActive = idx === activeBeat;
    const isExiting = idx === prevBeat && !isActive;
    if (isActive) {
      return "opacity-100 scale-100 blur-0";
    }
    if (isExiting) {
      return "opacity-0 scale-[0.92] blur-[8px]";
    }
    return "opacity-0 scale-[1.08] blur-[8px]";
  };

  return (
    <div
      id="art-media-preloader"
      role="status"
      aria-live="polite"
      aria-label="ART MEDIA website loading"
      className="fixed inset-0 z-[9999] flex flex-col items-center justify-between overflow-hidden px-6 pt-[26px] pb-[30px] font-sans"
      style={{
        backgroundColor: isBlueBeat ? "#1668B2" : "#FFFFFF",
        color: isBlueBeat ? "#FFFFFF" : "#0A0A0A",
        clipPath: isHidden ? "inset(0% 0% 100% 0%)" : "inset(0% 0% 0% 0%)",
        visibility: isHidden ? "hidden" : "visible",
        pointerEvents: isHidden ? "none" : "auto",
        transition:
          "clip-path 0.36s cubic-bezier(0.76, 0, 0.24, 1), background-color 0.18s ease, color 0.18s ease, visibility 0.36s",
      }}
    >
      {/* Kinetic Video Stage */}
      <div className="relative flex w-full flex-1 items-center justify-center overflow-hidden">
        {/* Beat 0: MAKE */}
        <div
          className={`pointer-events-none absolute inset-0 flex flex-col items-center justify-center will-change-[opacity,transform,filter] transition-[opacity,transform,filter] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${frameClassName(0)}`}
        >
          <div className="select-none px-3 text-center font-display text-[clamp(3.4rem,13vw,9.25rem)] font-bold uppercase leading-[0.92] tracking-[-0.045em]">
            MAKE
          </div>
        </div>

        {/* Beat 1: Highway Billboards */}
        <div
          className={`pointer-events-none absolute inset-0 flex flex-col items-center justify-center will-change-[opacity,transform,filter] transition-[opacity,transform,filter] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${frameClassName(1)}`}
        >
          <div className="relative aspect-[16/9] w-[min(88vw,720px)] overflow-hidden rounded-[18px] border border-black/[0.08] bg-[#0A0A0A] shadow-[0_28px_64px_-22px_rgba(10,10,10,0.32)]">
            <img
              src={started ? "/media/preloader/billboard.webp" : undefined}
              decoding="async"
              fetchPriority="low"
              alt="ART MEDIA Highway Billboard"
              className="h-full w-full object-cover transition-transform duration-[1400ms] ease-[cubic-bezier(0.16,1,0.3,1)]"
              style={{ transform: activeBeat === 1 ? "scale(1)" : "scale(1.08)" }}
            />
          </div>
          <div className="mt-4 text-[11px] font-bold uppercase tracking-[0.26em] text-[#1668B2]">
            Highway Billboards
          </div>
        </div>

        {/* Beat 2: YOUR */}
        <div
          className={`pointer-events-none absolute inset-0 flex flex-col items-center justify-center will-change-[opacity,transform,filter] transition-[opacity,transform,filter] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${frameClassName(2)}`}
        >
          <div className="select-none px-3 text-center font-display text-[clamp(3.4rem,13vw,9.25rem)] font-bold uppercase leading-[0.92] tracking-[-0.045em]">
            YOUR
          </div>
        </div>

        {/* Beat 3: Digital & Street Boards */}
        <div
          className={`pointer-events-none absolute inset-0 flex flex-col items-center justify-center will-change-[opacity,transform,filter] transition-[opacity,transform,filter] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${frameClassName(3)}`}
        >
          <div className="relative aspect-[16/9] w-[min(88vw,720px)] overflow-hidden rounded-[18px] border border-black/[0.08] bg-[#0A0A0A] shadow-[0_28px_64px_-22px_rgba(10,10,10,0.32)]">
            <img
              src={started ? "/media/preloader/digital-board.webp" : undefined}
              decoding="async"
              fetchPriority="low"
              alt="ART MEDIA Digital Street Board"
              className="h-full w-full object-cover transition-transform duration-[1400ms] ease-[cubic-bezier(0.16,1,0.3,1)]"
              style={{ transform: activeBeat === 3 ? "scale(1)" : "scale(1.08)" }}
            />
          </div>
          <div className="mt-4 text-[11px] font-bold uppercase tracking-[0.26em] text-[#1668B2]">
            Digital &amp; Street Boards
          </div>
        </div>

        {/* Beat 4: BRAND (High-Impact Brand Blue Beat) */}
        <div
          className={`pointer-events-none absolute inset-0 flex flex-col items-center justify-center will-change-[opacity,transform,filter] transition-[opacity,transform,filter] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${frameClassName(4)}`}
        >
          <div className="select-none px-3 text-center font-display text-[clamp(3.4rem,13vw,9.25rem)] font-bold uppercase leading-[0.92] tracking-[-0.045em]">
            BRAND
          </div>
        </div>

        {/* Beat 5: Metro Transit Media */}
        <div
          className={`pointer-events-none absolute inset-0 flex flex-col items-center justify-center will-change-[opacity,transform,filter] transition-[opacity,transform,filter] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${frameClassName(5)}`}
        >
          <div className="relative aspect-[16/9] w-[min(88vw,720px)] overflow-hidden rounded-[18px] border border-black/[0.08] bg-[#0A0A0A] shadow-[0_28px_64px_-22px_rgba(10,10,10,0.32)]">
            <img
              src={started ? "/media/preloader/metro-train.webp" : undefined}
              decoding="async"
              fetchPriority="low"
              alt="ART MEDIA Branded Metro Train"
              className="h-full w-full object-cover transition-transform duration-[1400ms] ease-[cubic-bezier(0.16,1,0.3,1)]"
              style={{ transform: activeBeat === 5 ? "scale(1)" : "scale(1.08)" }}
            />
          </div>
          <div className="mt-4 text-[11px] font-bold uppercase tracking-[0.26em] text-[#1668B2]">
            Metro Transit Media
          </div>
        </div>

        {/* Beat 6: STAND OUT. */}
        <div
          className={`pointer-events-none absolute inset-0 flex flex-col items-center justify-center will-change-[opacity,transform,filter] transition-[opacity,transform,filter] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${frameClassName(6)}`}
        >
          <div className="select-none px-3 text-center font-display text-[clamp(3.4rem,13vw,9.25rem)] font-bold uppercase leading-[0.92] tracking-[-0.045em]">
            STAND <span className="text-[#1668B2]">OUT</span>
          </div>
        </div>

        {/* Beat 7: Official ART MEDIA Logo Lock-in */}
        <div
          className={`pointer-events-none absolute inset-0 flex flex-col items-center justify-center will-change-[opacity,transform,filter] transition-[opacity,transform,filter] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${frameClassName(7)}`}
        >
          <img
            src="/brand/logo-color.webp"
            alt="ART MEDIA ADS (P) LIMITED"
            className="h-auto w-[min(78vw,340px)] object-contain"
          />
          <div className="mt-5 text-[11px] font-bold uppercase tracking-[0.26em] text-[#1668B2]">
            Billboards • Digital Boards • Metro Transit
          </div>
        </div>
      </div>

      {/* Bottom Cinema Timecode & Precision Progress Bar */}
      <div className="z-10 flex w-full max-w-5xl flex-col gap-3">
        <div className="flex items-center justify-between gap-4 text-[11px] font-semibold uppercase tracking-[0.2em]">
          <span className="opacity-70">MAKE YOUR BRAND STAND OUT</span>
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1.5" aria-hidden="true">
              {[0, 1, 2].map((dotIdx) => (
                <span
                  key={dotIdx}
                  className={`h-1.5 rounded-full transition-all duration-200 ${
                    dotIdx === activeDotIdx
                      ? "w-6"
                      : dotIdx < activeDotIdx
                        ? "w-1.5 opacity-55"
                        : "w-1.5 opacity-25"
                  }`}
                  style={{
                    backgroundColor:
                      dotIdx <= activeDotIdx
                        ? isBlueBeat
                          ? "#FFFFFF"
                          : "#1668B2"
                        : "currentColor",
                  }}
                />
              ))}
            </div>
            <span className="w-10 text-right font-bold tabular-nums">
              {formattedPct}%
            </span>
          </div>
        </div>
        <div
          className="h-[3px] w-full overflow-hidden rounded-full"
          style={{
            backgroundColor: isBlueBeat
              ? "rgba(255,255,255,0.28)"
              : "rgba(10,10,10,0.1)",
          }}
        >
          <div
            className="h-full rounded-full transition-[width] duration-75 ease-linear"
            style={{
              width: `${progress}%`,
              backgroundColor: isBlueBeat ? "#FFFFFF" : "#1668B2",
            }}
          />
        </div>
      </div>
    </div>
  );
}
