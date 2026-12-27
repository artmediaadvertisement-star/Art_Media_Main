"use client";

import { ManagedMotionImg } from "@/components/media/ManagedMotionImg";
import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, X } from "lucide-react";

const cx = (...c: (string | false | undefined)[]) => c.filter(Boolean).join(" ");

export type LayoutGridCard = {
  id: string | number;
  title: string;
  subtitle?: string;
  content: React.ReactNode;
  className: string;
  thumbnail: string;
  imageAlt?: string;
};

export const LayoutGrid = ({ cards }: { cards: LayoutGridCard[] }) => {
  const [selected, setSelected] = useState<LayoutGridCard | null>(null);
  const selectedIndex = selected
    ? cards.findIndex((card) => card.id === selected.id)
    : -1;

  const showPrev = () => {
    if (selectedIndex < 0 || cards.length <= 1) return;
    setSelected(cards[(selectedIndex - 1 + cards.length) % cards.length]!);
  };

  const showNext = () => {
    if (selectedIndex < 0 || cards.length <= 1) return;
    setSelected(cards[(selectedIndex + 1) % cards.length]!);
  };

  useEffect(() => {
    if (!selected) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelected(null);
      if (e.key === "ArrowLeft") showPrev();
      if (e.key === "ArrowRight") showNext();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selected, selectedIndex, cards]);

  return (
    <>
      <div className="grid w-full grid-cols-1 gap-4 md:grid-cols-3 md:auto-rows-[270px] lg:auto-rows-[300px]">
        {cards.map((card) => (
          <motion.button
            key={card.id}
            type="button"
            layoutId={`portfolio-card-${card.id}`}
            onClick={() => setSelected(card)}
            className={cx(
              card.className,
              "group relative min-h-[240px] w-full overflow-hidden rounded-2xl border border-[#DCE6EF] bg-[#080D18] text-left shadow-[0_14px_34px_-22px_rgba(8,13,24,0.35)] transition-shadow duration-300 hover:shadow-[0_24px_48px_-20px_rgba(22,104,178,0.4)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1668B2] focus-visible:ring-offset-2"
            )}
          >
            <ManagedMotionImg
              layoutId={`portfolio-image-${card.id}`}
              src={card.thumbnail}
              alt={card.imageAlt || card.title}
              loading="lazy"
              decoding="async"
              className="absolute inset-0 h-full w-full bg-[#1E293B] object-cover object-center transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
            />

            {/* Subtle dark hover scrim for crisp legibility */}
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-[#080D18]/85 via-[#080D18]/20 to-transparent opacity-80 transition-opacity duration-300 group-hover:opacity-95"
            />

            {/* Bottom caption on tile */}
            <div className="relative z-10 flex h-full flex-col justify-end p-5">
              {card.subtitle && (
                <span className="mb-1.5 inline-flex w-fit items-center rounded-full border border-white/20 bg-white/15 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white backdrop-blur-sm">
                  {card.subtitle}
                </span>
              )}
              <h3 className="font-display line-clamp-2 text-base font-bold leading-snug text-white sm:text-lg">
                {card.title}
              </h3>
            </div>
          </motion.button>
        ))}
      </div>

      {/* Expanded Spotlight Overlay (viewport-centered so it never clips inside tall sections) */}
      <AnimatePresence>
        {selected && (
          <div
            className="responsive-portfolio-overlay fixed inset-0 z-[90] flex items-center justify-center p-4 sm:p-8"
            role="dialog"
            aria-modal="true"
            aria-label={selected.title}
          >
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.24 }}
              onClick={() => setSelected(null)}
              className="fixed inset-0 bg-[#080D18]/75 backdrop-blur-sm"
            />

            {/* Expanded Card */}
            <motion.div
              layoutId={`portfolio-card-${selected.id}`}
              className="responsive-portfolio-panel relative z-10 flex max-h-[85vh] w-full max-w-4xl flex-col justify-end overflow-hidden rounded-3xl border border-white/15 bg-[#080D18] shadow-2xl"
              style={{ minHeight: "min(560px, 78vh)" }}
            >
              <ManagedMotionImg
                layoutId={`portfolio-image-${selected.id}`}
                src={selected.thumbnail}
                alt={selected.imageAlt || selected.title}
                className="responsive-portfolio-photo absolute inset-0 h-full w-full object-cover object-center"
              />

              <button
                type="button"
                aria-label="Close preview"
                onClick={() => setSelected(null)}
                className="absolute right-4 top-4 z-30 flex h-10 w-10 items-center justify-center rounded-full border border-white/25 bg-[#080D18]/65 text-white backdrop-blur-md transition-colors hover:bg-[#1668B2]"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>

              {cards.length > 1 && (
                <>
                  <button
                    type="button"
                    aria-label="Previous project"
                    onClick={(e) => {
                      e.stopPropagation();
                      showPrev();
                    }}
                    className="absolute left-3 top-1/2 z-30 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/25 bg-[#080D18]/65 text-white backdrop-blur-md transition-colors hover:bg-[#1668B2] sm:left-4 sm:h-11 sm:w-11"
                  >
                    <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    aria-label="Next project"
                    onClick={(e) => {
                      e.stopPropagation();
                      showNext();
                    }}
                    className="absolute right-3 top-1/2 z-30 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/25 bg-[#080D18]/65 text-white backdrop-blur-md transition-colors hover:bg-[#1668B2] sm:right-4 sm:h-11 sm:w-11"
                  >
                    <ChevronRight className="h-5 w-5" aria-hidden="true" />
                  </button>
                </>
              )}

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="responsive-portfolio-scrim pointer-events-none absolute inset-0 z-10 bg-gradient-to-t from-[#080D18]/92 via-[#080D18]/40 to-transparent"
              />

              <motion.div
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 16 }}
                transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                className="responsive-portfolio-caption relative z-20 p-6 sm:p-8"
              >
                {selected.content}
              </motion.div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
};
