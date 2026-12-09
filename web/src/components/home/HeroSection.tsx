"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Pause, Play } from "lucide-react";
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
      className="relative isolate flex min-h-[max(32rem,100svh)] w-full items-end overflow-hidden bg-[#090D16] sm:h-[100svh] sm:min-h-[640px]"
    >
      <div className="absolute inset-0 bg-black">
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
          className="absolute inset-0 h-full w-full object-cover object-[60%_center] sm:object-center"
        >
          <source src={heroContent.videoLoopSrc} type="video/mp4" />
        </video>
        <div className="absolute right-4 top-24 z-20 flex items-center gap-2 sm:bottom-8 sm:right-8 sm:top-auto">
          {playbackError && <span className="rounded bg-black/90 px-2 py-1 text-xs text-white" role="status">Video unavailable</span>}
          <button type="button" aria-label={playing ? "Pause background video" : "Play background video"}
            className="inline-flex min-h-11 min-w-11 items-center justify-center gap-2 rounded-full border border-white/40 bg-black/45 px-3 text-xs font-semibold text-white backdrop-blur-sm hover:bg-black/70"
            onClick={() => void togglePlayback()}>
            {playing ? <Pause size={16} aria-hidden="true" /> : <Play size={16} aria-hidden="true" />}
            <span className="hidden sm:inline">{playing ? "Pause video" : "Play video"}</span>
          </button>
        </div>
      </div>

      {/* Localized bottom-left contrast scrim only - keeps right & upper video 100% clear */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_top,rgba(9,13,22,.97)_0%,rgba(9,13,22,.77)_27%,rgba(9,13,22,.24)_60%,transparent_82%)] sm:bg-[radial-gradient(ellipse_at_bottom_left,rgba(9,13,22,0.78)_0%,rgba(9,13,22,0.38)_42%,transparent_72%)]"
      />

      {/* Foreground content lockup (bottom-left matching reference layout) */}
      <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-col justify-end px-5 pb-36 pt-40 sm:px-6 sm:pb-16 sm:pt-28 lg:px-8 lg:pb-20">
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
