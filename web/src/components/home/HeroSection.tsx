"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { heroContent } from "@/data/home";
import { ArrowFillButton } from "@/components/ui/ArrowFillButton";

export function HeroSection() {
  const video = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const [playbackError, setPlaybackError] = useState(false);
  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const connection = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
    const player = video.current;
    if (!player) return;
    player.muted = true;
    const sync = () => {
      if (motion.matches) player.pause();
      else if (!connection?.saveData) void player.play().catch(() => {});
    };
    sync();
    motion.addEventListener("change", sync);
    return () => motion.removeEventListener("change", sync);
  }, []);

  async function togglePlayback() {
    const player = video.current;
    if (!player) return;
    if (!player.paused) {
      player.pause();
      return;
    }
    player.muted = true;
    setPlaybackError(false);
    try {
      await player.play();
    } catch {
      setPlaybackError(true);
    }
  }

  return (
    <section
      id="top"
      aria-label="Art Media Ads Hero"
      className="relative isolate w-full overflow-hidden bg-[#090D16] pt-20 sm:flex sm:h-[100svh] sm:min-h-[640px] sm:items-end sm:pt-0"
    >
      <div className="relative aspect-[96/41] w-full bg-black sm:absolute sm:inset-0 sm:aspect-auto">
        <video
          ref={video}
          onPlay={() => setPlaying(true)}
          onPause={() => setPlaying(false)}
          muted
          loop
          playsInline
          preload="none"
          poster={heroContent.posterSrc}
          aria-hidden="true"
          className="absolute inset-0 h-full w-full object-contain sm:object-cover"
        >
          <source src={heroContent.videoLoopSrc} type="video/mp4" />
        </video>
        <div className="absolute bottom-2 right-2 z-20 flex items-end gap-2 sm:bottom-8 sm:right-8">
          {playbackError && <span className="rounded bg-black/90 px-2 py-1 text-xs text-white" role="status">Video unavailable</span>}
          <button type="button" className="min-h-11 rounded-full bg-black/80 px-4 text-xs font-semibold text-white"
            onClick={() => void togglePlayback()}>
            {playing ? "Pause background video" : "Play background video"}
          </button>
        </div>
      </div>

      {/* Localized bottom-left contrast scrim only — keeps right & upper video 100% clear */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 hidden bg-[radial-gradient(ellipse_at_bottom_left,rgba(9,13,22,0.78)_0%,rgba(9,13,22,0.38)_42%,transparent_72%)] sm:block"
      />

      {/* Foreground content lockup (bottom-left matching reference layout) */}
      <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-col justify-end px-4 pb-10 pt-6 sm:px-6 sm:pb-16 sm:pt-28 lg:px-8 lg:pb-20">
        <div className="max-w-2xl animate-fade-up">
          <h1 className="font-sans text-4xl font-extrabold leading-[1.06] tracking-tight text-white sm:text-5xl lg:text-[4rem]">
            {heroContent.headlinePrimary}
            <span className="mt-1 block">
              <span className="font-serif-accent font-normal italic text-[#69b4f7] sm:text-[#1668B2] drop-shadow-[0_2px_14px_rgba(238,245,252,0.18)]">
                {heroContent.headlineAccent}
              </span>
            </span>
          </h1>

          <p className="mt-4 max-w-xl text-base leading-relaxed text-[#EEF5FC]/90 sm:text-lg">
            {heroContent.subheadline}
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <ArrowFillButton
              btnText="Plan a campaign"
              href="/contact"
              bgColor="rgba(9, 13, 22, 0.55)"
              borderColor="rgba(255, 255, 255, 0.8)"
              textColor="#FFFFFF"
              fillBgColor="#1668B2"
              fillTextColor="#FFFFFF"
              hoverFillBgColor="#1668B2"
              hoverFillTextColor="#FFFFFF"
              arrowColor="#FFFFFF"
              hoverArrowColor="#FFFFFF"
            />
            <Link href="/portfolio" className="rounded-full border border-white/80 px-4 py-2 text-sm font-bold text-white">View portfolio</Link>
          </div>
        </div>
      </div>
    </section>
  );
}
