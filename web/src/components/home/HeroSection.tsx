"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { heroContent } from "@/data/home";
import { ArrowFillButton } from "@/components/ui/ArrowFillButton";

export function HeroSection() {
  const video = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const connection = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
    const player = video.current;
    const sync = () => {
      if (motion.matches) player?.pause();
      else if (!connection?.saveData) void player?.play().catch(() => {});
    };
    sync();
    motion.addEventListener("change", sync);
    return () => motion.removeEventListener("change", sync);
  }, []);

  return (
    <section
      id="top"
      aria-label="Art Media Ads Hero"
      className="relative isolate flex h-[100svh] min-h-[640px] w-full items-end overflow-hidden bg-[#090D16]"
    >
      {/* Looping pure-media AV background (4K-sourced avartmedia.mp4, cropped H.264) */}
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
        className="absolute inset-0 h-full w-full object-cover object-center"
      >
        <source src={heroContent.videoLoopSrc} type="video/mp4" />
      </video>

      {/* Localized bottom-left contrast scrim only — keeps right & upper video 100% clear */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,rgba(9,13,22,0.78)_0%,rgba(9,13,22,0.38)_42%,transparent_72%)]"
      />

      {/* Foreground content lockup (bottom-left matching reference layout) */}
      <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-col justify-end px-4 pb-12 pt-28 sm:px-6 sm:pb-16 lg:px-8 lg:pb-20">
        <div className="max-w-2xl animate-fade-up">
          <h1 className="font-sans text-4xl font-extrabold leading-[1.06] tracking-tight text-white sm:text-5xl lg:text-[4rem]">
            {heroContent.headlinePrimary}
            <span className="mt-1 block">
              <span className="font-serif-accent font-normal italic text-[#1668B2] drop-shadow-[0_2px_14px_rgba(238,245,252,0.18)]">
                {heroContent.headlineAccent}
              </span>
            </span>
          </h1>

          <p className="mt-4 max-w-xl text-base leading-relaxed text-[#EEF5FC]/90 sm:text-lg">
            {heroContent.subheadline}
          </p>

          <div className="mt-7 flex flex-wrap items-center">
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
            <Link href="/portfolio" className="ml-4 rounded-full border border-white/80 px-4 py-2 text-sm font-bold text-white">View portfolio</Link>
          </div>
        </div>
      </div>
      <button type="button" className="absolute bottom-5 right-4 z-20 rounded-full bg-black/80 px-4 py-2 text-xs font-semibold text-white sm:bottom-8 sm:right-8"
        onClick={() => playing ? video.current?.pause() : void video.current?.play().catch(() => {})}>
        {playing ? "Pause background video" : "Play background video"}
      </button>
    </section>
  );
}
