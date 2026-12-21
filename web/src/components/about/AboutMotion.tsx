"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { motion, useInView } from "framer-motion";

interface RevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
}

export function Reveal({
  children,
  className = "",
  delay = 0,
  y = 26,
}: RevealProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: "some" }}
      transition={{
        duration: 0.6,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface CountUpStatProps {
  value: number;
  suffix?: string;
  label: string;
  sublabel?: string;
  delay?: number;
}

export function CountUpStat({
  value,
  suffix = "+",
  label,
  sublabel,
  delay = 0,
}: CountUpStatProps) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: "some" });
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    if (!inView) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) {
      const id = requestAnimationFrame(() => setDisplayValue(value));
      return () => cancelAnimationFrame(id);
    }

    let rafId = 0;
    const duration = 1600;
    const startDelay = delay * 1000;
    let startTime: number | null = null;

    const timer = window.setTimeout(() => {
      const tick = (now: number) => {
        if (startTime === null) startTime = now;
        const elapsed = now - startTime;
        const progress = Math.min(elapsed / duration, 1);
        // Smooth ease-out cubic
        const eased = 1 - Math.pow(1 - progress, 3);
        setDisplayValue(Math.round(eased * value));
        if (progress < 1) {
          rafId = requestAnimationFrame(tick);
        }
      };
      rafId = requestAnimationFrame(tick);
    }, startDelay);

    return () => {
      window.clearTimeout(timer);
      cancelAnimationFrame(rafId);
    };
  }, [inView, value, delay]);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: "some" }}
      transition={{ duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] }}
      className="group relative flex flex-col items-center justify-center rounded-2xl border border-white/10 bg-white/[0.04] px-3.5 py-5 text-center backdrop-blur-sm transition-colors duration-300 hover:border-[#38BDF8]/40 hover:bg-white/[0.07] sm:px-6 sm:py-8"
    >
      <div className="font-display text-3xl font-extrabold leading-none tracking-tight text-white sm:text-5xl lg:text-6xl">
        <span className="tabular-nums">{displayValue}</span>
        <span className="text-[#38BDF8]">{suffix}</span>
      </div>
      <div className="mt-2 text-[11px] font-semibold uppercase tracking-[0.09em] text-white/90 sm:mt-3 sm:text-[0.82rem] sm:tracking-[0.12em]">
        {label}
      </div>
      {sublabel ? (
        <p className="mt-1 max-w-[24ch] text-[11px] leading-snug text-white/60 sm:mt-1.5 sm:text-xs sm:leading-relaxed">
          {sublabel}
        </p>
      ) : null}
    </motion.div>
  );
}
