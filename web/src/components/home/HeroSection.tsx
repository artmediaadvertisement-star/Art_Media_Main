"use client";

import { useEffect, useRef } from "react";
import { useSiteImage } from "@/components/media/ManagedMedia";
import { heroContent } from "@/data/home";
import { ArrowFillButton } from "@/components/ui/ArrowFillButton";

export function HeroSection() {
  const poster=useSiteImage(heroContent.posterSrc);
  const video = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const connection = (navigator as Navigator & { connection?: { saveData?: boolean; effectiveType?: string } }).connection;
    const player = video.current;
    const sync = () => {
      if (motion.matches || connection?.saveData || (window.matchMedia("(max-width: 639px)").matches && /^(slow-)?2g$/.test(connection?.effectiveType ?? ""))) player?.pause();
      else if (!connection?.saveData) void player?.play().catch(() => {});
    };
    const timer = window.setTimeout(sync, 250);
    motion.addEventListener("change", sync);
    return () => { window.clearTimeout(timer); motion.removeEventListener("change", sync); player?.pause(); };
  }, [poster.replaced]);

  return (
    <section
      id="top"
      aria-label="Art Media Pvt Ltd Hero"
      className="responsive-home-hero relative isolate flex h-[100svh] min-h-[640px] w-full items-end overflow-hidden bg-[#090D16]"
    >
      {/* Looping pure-media AV background (4K-sourced avartmedia.mp4, cropped H.264) */}
      {poster.replaced ? <img src={poster.src} alt={poster.alt??""} onError={poster.fail} className="absolute inset-0 h-full w-full object-cover object-center" fetchPriority="high" /> : <video
        ref={video}
        muted
        loop
        playsInline
        preload="none"
        poster={heroContent.posterSrc}
        aria-hidden="true"
        className="absolute inset-0 h-full w-full object-cover object-center"
      >
        <source media="(max-width: 639px) and (orientation: portrait)" src="/media/hero-loop-mobile.mp4" type="video/mp4" />
        <source src={heroContent.videoLoopSrc} type="video/mp4" />
      </video>}

      {/* Localized bottom-left contrast scrim only - keeps right & upper video 100% clear */}
      <div
        aria-hidden="true"
        className="responsive-home-scrim absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,rgba(9,13,22,0.78)_0%,rgba(9,13,22,0.38)_42%,transparent_72%)]"
      />

      {/* Foreground content lockup (bottom-left matching reference layout) */}
      <div className="responsive-hero-content relative z-10 mx-auto flex w-full max-w-7xl flex-col justify-end px-4 pb-12 pt-28 sm:px-6 sm:pb-16 lg:px-8 lg:pb-20">
        <div className="max-w-2xl animate-fade-up font-['General_Sans',sans-serif]">
          <h1 className="font-['Clash_Grotesk',sans-serif] text-4xl font-bold leading-[1.06] tracking-tight text-white sm:text-5xl lg:text-[4rem]">
            {heroContent.headlinePrimary}
            <span className="mt-1 block">
              <span className="responsive-hero-accent font-['Clash_Grotesk',sans-serif] font-semibold text-[#1668B2] drop-shadow-[0_2px_14px_rgba(238,245,252,0.18)]">
                {heroContent.headlineAccent}
              </span>
            </span>
          </h1>

          <p className="mt-4 max-w-xl text-base leading-relaxed text-[#EEF5FC]/90 sm:text-lg">
            {heroContent.subheadline}
          </p>

          <div className="mt-7 flex flex-wrap items-center">
            <ArrowFillButton
              btnText="View Our Services"
              href="/services"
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
          </div>
        </div>
      </div>
    </section>
  );
}
