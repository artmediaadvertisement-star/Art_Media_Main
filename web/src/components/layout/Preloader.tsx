"use client";

import { ManagedImg } from "@/components/media/ManagedMedia";
import { useCallback, useEffect, useRef, useState } from "react";

const STORAGE_KEY = "artmedia_preloader_seen";
const TOTAL_DURATION_MS = 7600;
const HOLD_AT_END_MS = 700;
const CURTAIN_DURATION_MS = 650;
const MAX_HYDRATION_DELAY_MS = 10000;

interface QuadrantItem {
  src: string;
  alt: string;
  label: string;
}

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
      kind: "circle";
      idx: string;
      cat: string;
      beatBg: "normal";
      endPct: number;
      title: string;
      subtitle?: string;
      items: readonly [QuadrantItem, QuadrantItem, QuadrantItem, QuadrantItem];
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
    idx: "01 / 09",
    cat: "KINETIC INTRO",
    beatBg: "normal",
    endPct: 8,
    text: "MAKE",
  },
  {
    kind: "circle",
    idx: "02 / 09",
    cat: "OUTDOOR ADVERTISING",
    beatBg: "normal",
    endPct: 24,
    title: "Outdoor",
    subtitle: "Advertising",
    items: [
      {
        src: "/media/preloader/outdoor-1.webp",
        alt: "Sunlit highway unipole billboard",
        label: "Billboards",
      },
      {
        src: "/media/preloader/outdoor-2.webp",
        alt: "Curved digital LED outdoor screen",
        label: "Digital LED",
      },
      {
        src: "/media/preloader/outdoor-3.webp",
        alt: "Skyscraper outdoor building wrap",
        label: "Building Wraps",
      },
      {
        src: "/media/preloader/outdoor-4.webp",
        alt: "Modern glass bus queue shelter",
        label: "Bus Shelters",
      },
    ],
  },
  {
    kind: "word",
    idx: "03 / 09",
    cat: "KINETIC INTRO",
    beatBg: "normal",
    endPct: 32,
    text: "YOUR",
  },
  {
    kind: "circle",
    idx: "04 / 09",
    cat: "TRANSIT MEDIA",
    beatBg: "normal",
    endPct: 48,
    title: "Transit",
    subtitle: "Media",
    items: [
      {
        src: "/media/preloader/transit-bus.webp",
        alt: "Full-wrapped city electric bus",
        label: "Bus",
      },
      {
        src: "/media/preloader/transit-airport.webp",
        alt: "Sunlit airport terminal digital totem",
        label: "Airport",
      },
      {
        src: "/media/preloader/transit-train.webp",
        alt: "Elevated metro train wrap",
        label: "Train",
      },
      {
        src: "/media/preloader/transit-cab.webp",
        alt: "Branded city taxi cab wrap",
        label: "Cab",
      },
    ],
  },
  {
    kind: "word",
    idx: "05 / 09",
    cat: "BRAND IMPACT",
    beatBg: "blue",
    endPct: 56,
    text: "BRAND",
  },
  {
    kind: "circle",
    idx: "06 / 09",
    cat: "INDOOR MEDIA",
    beatBg: "normal",
    endPct: 72,
    title: "Indoor",
    subtitle: "Media",
    items: [
      {
        src: "/media/preloader/indoor-1.webp",
        alt: "Luxury shopping mall atrium LED banners",
        label: "Malls",
      },
      {
        src: "/media/preloader/indoor-2.webp",
        alt: "Multiplex cinema foyer digital wall",
        label: "Cinema",
      },
      {
        src: "/media/preloader/indoor-3.webp",
        alt: "Corporate lobby digital standee totem",
        label: "Corporate",
      },
      {
        src: "/media/preloader/indoor-4.webp",
        alt: "Upscale indoor food court digital screens",
        label: "Food Courts",
      },
    ],
  },
  {
    kind: "word",
    idx: "07 / 09",
    cat: "SIGNATURE STATEMENT",
    beatBg: "normal",
    endPct: 80,
    text: "STAND",
    accentWord: "OUT",
  },
  {
    kind: "circle",
    idx: "08 / 09",
    cat: "EVENTS & ENTERTAINMENT",
    beatBg: "normal",
    endPct: 93,
    title: "Events &",
    subtitle: "Entertainment",
    items: [
      {
        src: "/media/preloader/events-1.webp",
        alt: "Golden-hour luxury brand launch stage",
        label: "Launches",
      },
      {
        src: "/media/preloader/events-2.webp",
        alt: "Modern exhibition pavilion showcase",
        label: "Exhibitions",
      },
      {
        src: "/media/preloader/events-3.webp",
        alt: "Vibrant live entertainment stage show",
        label: "Live Shows",
      },
      {
        src: "/media/preloader/events-4.webp",
        alt: "Red carpet premiere backdrop",
        label: "Premieres",
      },
    ],
  },
  {
    kind: "logo",
    idx: "READY",
    cat: "ART MEDIA ADS (P) LIMITED",
    beatBg: "normal",
    endPct: 100,
  },
];

const QUADRANT_RADIUS = [
  "rounded-tl-[100%] rounded-tr-[22px] rounded-bl-[22px] rounded-br-[12px]",
  "rounded-tr-[100%] rounded-tl-[22px] rounded-br-[22px] rounded-bl-[12px]",
  "rounded-bl-[100%] rounded-tl-[22px] rounded-br-[22px] rounded-tr-[12px]",
  "rounded-br-[100%] rounded-tr-[22px] rounded-bl-[22px] rounded-tl-[12px]",
] as const;

const QUADRANT_LABEL_POS = [
  "right-3 top-3 sm:right-4 sm:top-4",
  "left-3 top-3 sm:left-4 sm:top-4",
  "right-3 bottom-3 sm:right-4 sm:bottom-4",
  "left-3 bottom-3 sm:left-4 sm:bottom-4",
] as const;

type Phase = "playing" | "hiding" | "done";

export function Preloader({ forceReplay = false }: { forceReplay?: boolean } = {}) {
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
    if (!forceReplay) {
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
    }

    const connection = (
      navigator as Navigator & {
        connection?: { saveData?: boolean; effectiveType?: string };
      }
    ).connection;
    if (
      !forceReplay &&
      (window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
        connection?.saveData ||
        connection?.effectiveType === "2g" ||
        connection?.effectiveType === "slow-2g" ||
        performance.now() > MAX_HYDRATION_DELAY_MS)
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
    activeBeat <= 1 ? 0 : activeBeat <= 3 ? 1 : activeBeat <= 5 ? 2 : 3;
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
      className="fixed inset-0 z-[9999] flex flex-col items-center justify-center overflow-hidden p-3 font-sans sm:p-6"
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

            {beat.kind === "circle" && (
              <div className="relative aspect-square w-[min(95vw,78svh,660px)] sm:w-[min(90vw,80svh,760px)] lg:w-[min(86vw,82svh,820px)]">
                {/* 4 Circular Quarter-Petal Bright Visual Quadrants */}
                <div className="grid h-full w-full grid-cols-2 grid-rows-2 gap-2 sm:gap-3 lg:gap-4">
                  {beat.items.map((item, qIdx) => (
                    <div
                      key={item.src}
                      className={`relative h-full w-full overflow-hidden border border-[#DCE6EF] bg-[#EEF5FC] shadow-[0_22px_50px_-20px_rgba(8,26,46,0.3)] ${QUADRANT_RADIUS[qIdx]}`}
                    >
                      <ManagedImg
                        src={started ? item.src : undefined}
                        loading="eager"
                        decoding="async"
                        fetchPriority="high"
                        alt={item.alt}
                        className="h-full w-full object-cover transition-transform duration-[1400ms] ease-[cubic-bezier(0.16,1,0.3,1)]"
                        style={{
                          transform:
                            activeBeat === idx ? "scale(1)" : "scale(1.07)",
                        }}
                      />
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#081A2E]/25 via-transparent to-transparent"
                      />
                      <span
                        className={`absolute z-10 rounded-full bg-white/92 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-[#081A2E] shadow-sm backdrop-blur-xs sm:px-3.5 sm:py-1.5 sm:text-xs ${QUADRANT_LABEL_POS[qIdx]}`}
                      >
                        {item.label}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Centered Overlapping Hub Badge */}
                <div className="absolute left-1/2 top-1/2 z-20 flex h-[36%] w-[36%] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-[#1469b3]/20 bg-white p-3 text-center shadow-[0_24px_60px_-14px_rgba(20,105,179,0.45)] ring-[6px] ring-white sm:p-5 sm:ring-[10px] lg:ring-[12px]">
                  <div className="flex flex-col items-center justify-center font-display text-[clamp(0.95rem,3.4vw,1.95rem)] font-extrabold leading-[1.08] tracking-tight text-[#081A2E]">
                    <span>{beat.title}</span>
                    {beat.subtitle ? (
                      <span className="font-serif-accent font-normal italic text-[#1469b3]">
                        {beat.subtitle}
                      </span>
                    ) : null}
                  </div>
                </div>
              </div>
            )}

            {beat.kind === "logo" && (
              <>
                <ManagedImg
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
    </div>
  );
}
