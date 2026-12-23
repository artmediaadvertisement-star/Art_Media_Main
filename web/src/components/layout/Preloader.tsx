"use client";

import { useCallback, useEffect, useRef, useState } from "react";

const STORAGE_KEY = "artmedia_preloader_seen";
const TOTAL_DURATION_MS = 6400;
const HOLD_AT_END_MS = 650;
const CURTAIN_DURATION_MS = 650;
const MAX_HYDRATION_DELAY_MS = 10000;

type ReelBeat =
  | {
      kind: "word";
      idx: string;
      cat: string;
      beatBg: "normal" | "blue";
      endPct: number;
      text: string;
      accentWord?: string;
    }
  | {
      kind: "media";
      idx: string;
      cat: string;
      beatBg: "normal";
      endPct: number;
      src: string;
      alt: string;
      label: string;
    }
  | {
      kind: "logo";
      idx: string;
      cat: string;
      beatBg: "normal";
      endPct: number;
    };

const REEL_BEATS: readonly ReelBeat[] = [
  {
    kind: "word",
    idx: "01 / 12",
    cat: "KINETIC INTRO",
    beatBg: "normal",
    endPct: 7,
    text: "MAKE",
  },
  {
    kind: "media",
    idx: "02 / 12",
    cat: "OUTDOOR ADVERTISING",
    beatBg: "normal",
    endPct: 17,
    src: "/media/ooh-hoardings.webp",
    alt: "ART MEDIA Highway Billboard",
    label: "Highway Billboards",
  },
  {
    kind: "media",
    idx: "03 / 12",
    cat: "DIGITAL OOH",
    beatBg: "normal",
    endPct: 27,
    src: "/media/services-hero.webp",
    alt: "ART MEDIA Digital Street Board",
    label: "Digital & Street Boards",
  },
  {
    kind: "word",
    idx: "04 / 12",
    cat: "KINETIC INTRO",
    beatBg: "normal",
    endPct: 34,
    text: "YOUR",
  },
  {
    kind: "media",
    idx: "05 / 12",
    cat: "TRANSIT MEDIA",
    beatBg: "normal",
    endPct: 44,
    src: "/media/transit/hero-bus-wrap.webp",
    alt: "ART MEDIA Branded Bus Wrap Transit Media",
    label: "Bus & Fleet Branding",
  },
  {
    kind: "media",
    idx: "06 / 12",
    cat: "STREET FURNITURE",
    beatBg: "normal",
    endPct: 54,
    src: "/media/transit/godrej-vijay-sales-bus-shelter.webp",
    alt: "ART MEDIA Bus Shelter Advertising",
    label: "Bus Shelters & Street Furniture",
  },
  {
    kind: "word",
    idx: "07 / 12",
    cat: "BRAND IMPACT",
    beatBg: "blue",
    endPct: 61,
    text: "BRAND",
  },
  {
    kind: "media",
    idx: "08 / 12",
    cat: "INDOOR MEDIA",
    beatBg: "normal",
    endPct: 71,
    src: "/media/service-indoor-media.webp",
    alt: "ART MEDIA Indoor & Mall Media",
    label: "Indoor & Mall Media",
  },
  {
    kind: "media",
    idx: "09 / 12",
    cat: "EXPERIENTIAL",
    beatBg: "normal",
    endPct: 81,
    src: "/media/service-events.webp",
    alt: "ART MEDIA Events & Brand Activations",
    label: "Events & Activations",
  },
  {
    kind: "word",
    idx: "10 / 12",
    cat: "SIGNATURE STATEMENT",
    beatBg: "normal",
    endPct: 88,
    text: "STAND",
    accentWord: "OUT",
  },
  {
    kind: "media",
    idx: "11 / 12",
    cat: "EXHIBITIONS",
    beatBg: "normal",
    endPct: 95,
    src: "/media/service-exhibitions.webp",
    alt: "ART MEDIA Exhibitions & Conferences",
    label: "Exhibitions & Conferences",
  },
  {
    kind: "logo",
    idx: "READY",
    cat: "ART MEDIA ADS (P) LIMITED",
    beatBg: "normal",
    endPct: 100,
  },
];

type Phase = "playing" | "hiding" | "done";

export function Preloader() {
  const [phase, setPhase] = useState<Phase>("playing");
  const [progress, setProgress] = useState(0);
  const [started, setStarted] = useState(false);
  const [activeBeat, setActiveBeat] = useState(0);
  const [prevBeat, setPrevBeat] = useState(-1);

  const rafRef = useRef<number | null>(null);
  const holdTimerRef = useRef<number | null>(null);
  const unmountTimerRef = useRef<number | null>(null);
  const activeBeatRef = useRef(0);
  const lastPctRef = useRef(-1);
  const originalOverflowRef = useRef<string>("");

  const clearTimers = useCallback(() => {
    if (rafRef.current !== null) {
      window.cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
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
    }, CURTAIN_DURATION_MS + 60);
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

    const connection = (
      navigator as Navigator & {
        connection?: { saveData?: boolean; effectiveType?: string };
      }
    ).connection;
    if (
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      connection?.saveData ||
      connection?.effectiveType === "2g" ||
      connection?.effectiveType === "slow-2g" ||
      performance.now() > MAX_HYDRATION_DELAY_MS
    ) {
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
    lastPctRef.current = 0;
    setActiveBeat(0);
    setPrevBeat(-1);
    setProgress(0);
    setPhase("playing");

    const startTime = performance.now();

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const rawProgress = Math.min(1, elapsed / TOTAL_DURATION_MS);
      const pct = Math.min(100, Math.round(rawProgress * 100));

      if (pct !== lastPctRef.current) {
        lastPctRef.current = pct;
        setProgress(pct);
      }

      let nextBeat = REEL_BEATS.findIndex((b) => pct <= b.endPct);
      if (nextBeat === -1) nextBeat = REEL_BEATS.length - 1;

      if (nextBeat !== activeBeatRef.current) {
        setPrevBeat(activeBeatRef.current);
        activeBeatRef.current = nextBeat;
        setActiveBeat(nextBeat);
      }

      if (rawProgress >= 1) {
        rafRef.current = null;
        holdTimerRef.current = window.setTimeout(() => {
          revealSite();
        }, HOLD_AT_END_MS);
        return;
      }

      rafRef.current = window.requestAnimationFrame(tick);
    };

    rafRef.current = window.requestAnimationFrame(tick);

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
  const activeDotIdx =
    activeBeat <= 2 ? 0 : activeBeat <= 5 ? 1 : activeBeat <= 8 ? 2 : 3;
  const formattedPct = progress < 10 ? `0${progress}` : String(progress);

  const frameClassName = (idx: number) => {
    const isActive = idx === activeBeat;
    const isExiting = idx === prevBeat && !isActive;
    if (isActive) {
      return "opacity-100 scale-100";
    }
    if (isExiting) {
      return "opacity-0 scale-[0.98]";
    }
    return "opacity-0 scale-[1.03]";
  };

  return (
    <div
      id="art-media-preloader"
      role="status"
      aria-live="polite"
      aria-label="ART MEDIA website loading"
      className="fixed inset-0 z-[9999] flex flex-col items-center justify-between overflow-hidden px-6 pt-[26px] pb-[30px] font-sans"
      style={{
        backgroundColor: isBlueBeat ? "#1469b3" : "#FFFFFF",
        color: isBlueBeat ? "#FFFFFF" : "#0A0A0A",
        clipPath: isHidden ? "inset(0% 0% 100% 0%)" : "inset(0% 0% 0% 0%)",
        visibility: isHidden ? "hidden" : "visible",
        pointerEvents: isHidden ? "none" : "auto",
        transition: `clip-path ${CURTAIN_DURATION_MS}ms cubic-bezier(0.76, 0, 0.24, 1), background-color 0.35s ease, color 0.35s ease, visibility ${CURTAIN_DURATION_MS}ms`,
      }}
    >
      {/* Kinetic Video Stage */}
      <div className="relative flex w-full flex-1 items-center justify-center overflow-hidden">
        {REEL_BEATS.map((beat, idx) => (
          <div
            key={`${beat.kind}-${idx}`}
            className={`pointer-events-none absolute inset-0 flex flex-col items-center justify-center transition-[opacity,transform] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${frameClassName(idx)}`}
          >
            {beat.kind === "word" && (
              <div className="select-none px-3 text-center font-display text-[clamp(3.4rem,13vw,9.25rem)] font-bold uppercase leading-[0.92] tracking-[-0.045em]">
                {beat.text}
                {beat.accentWord ? (
                  <>
                    {" "}
                    <span className="text-[#1469b3]">{beat.accentWord}</span>
                  </>
                ) : null}
              </div>
            )}

            {beat.kind === "media" && (
              <>
                <div className="relative aspect-[16/9] w-[min(88vw,720px)] overflow-hidden rounded-[18px] border border-black/[0.08] bg-[#0A0A0A] shadow-[0_28px_64px_-22px_rgba(10,10,10,0.32)]">
                  <img
                    src={started ? beat.src : undefined}
                    loading="eager"
                    decoding="async"
                    fetchPriority="high"
                    alt={beat.alt}
                    className="h-full w-full object-cover transition-transform duration-[2000ms] ease-[cubic-bezier(0.16,1,0.3,1)]"
                    style={{
                      transform: activeBeat === idx ? "scale(1)" : "scale(1.04)",
                    }}
                  />
                </div>
                <div className="mt-4 text-[11px] font-bold uppercase tracking-[0.26em] text-[#1469b3]">
                  {beat.label}
                </div>
              </>
            )}

            {beat.kind === "logo" && (
              <>
                <img
                  src="/brand/logo-color.webp"
                  alt="ART MEDIA ADS (P) LIMITED"
                  className="h-auto w-[min(78vw,340px)] object-contain"
                />
                <div className="mt-5 text-center text-[11px] font-bold uppercase tracking-[0.24em] text-[#1469b3]">
                  OOH • Transit • Digital • Indoor • Events • Exhibitions
                </div>
              </>
            )}
          </div>
        ))}
      </div>

      {/* Bottom Cinema Timecode & Precision Progress Bar */}
      <div className="z-10 flex w-full max-w-5xl flex-col gap-3">
        <div className="flex items-center justify-between gap-4 text-[11px] font-semibold uppercase tracking-[0.2em]">
          <div className="flex min-w-0 items-center gap-3">
            <span className="shrink-0 font-bold tabular-nums text-[#1469b3]" style={{ color: isBlueBeat ? "#FFFFFF" : "#1469b3" }}>
              {currentMeta.idx}
            </span>
            <span className="truncate opacity-70">{currentMeta.cat}</span>
          </div>
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1.5" aria-hidden="true">
              {[0, 1, 2, 3].map((dotIdx) => (
                <span
                  key={dotIdx}
                  className={`h-1.5 rounded-full transition-all duration-300 ${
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
                          : "#1469b3"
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
            className="h-full rounded-full transition-[width] duration-100 ease-linear"
            style={{
              width: `${progress}%`,
              backgroundColor: isBlueBeat ? "#FFFFFF" : "#1469b3",
            }}
          />
        </div>
      </div>
    </div>
  );
}
