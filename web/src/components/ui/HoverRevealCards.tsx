"use client";

import React from "react";
import { useSiteMediaResolver } from "@/components/media/ManagedMedia";

export interface CardItem {
  id: string | number;
  title: string;
  subtitle: string;
  answer?: string;
  imageUrl: string;
}

export interface HoverRevealCardsProps {
  items: CardItem[];
  className?: string;
  cardClassName?: string;
  /** Enables a very slow continuous marquee when items exceed this count. */
  marqueeThreshold?: number;
}

function joinClasses(...classes: (string | undefined | false)[]) {
  return classes.filter(Boolean).join(" ");
}

export const HoverRevealCards: React.FC<HoverRevealCardsProps> = ({
  items,
  className,
  cardClassName,
  marqueeThreshold = 4,
}) => {
  const resolveImage=useSiteMediaResolver();
  const [revealed, setRevealed] = React.useState<CardItem["id"] | null>(null);
  const useMarquee = items.length > marqueeThreshold;

  const renderCard = (item: CardItem, key: string, ariaHidden = false) => (
    <div
      key={key}
      role="listitem"
      data-faq-card
      data-faq-clone={ariaHidden}
      data-revealed={!ariaHidden && revealed === item.id}
      aria-hidden={ariaHidden || undefined}
      aria-label={ariaHidden ? undefined : `${item.title}, ${item.subtitle}`}
      tabIndex={ariaHidden ? -1 : 0}
      className={joinClasses(
        "group/card relative h-80 cursor-pointer overflow-hidden rounded-2xl border border-slate-200/70 bg-cover bg-center shadow-lg transition-all duration-500 ease-in-out",
        "group-hover:scale-[0.97] group-hover:opacity-60 group-hover:blur-[2px]",
        "hover:!scale-105 hover:!opacity-100 hover:!blur-none focus-visible:!scale-105 focus-visible:!opacity-100 focus-visible:!blur-none",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1668B2] focus-visible:ring-offset-2",
        useMarquee && "w-[280px] shrink-0 sm:w-[300px]",
        cardClassName,
      )}
      style={{ backgroundImage: `url("${resolveImage(item.imageUrl).src}"), url("${item.imageUrl}")` }}
    >
      {/* Gradient overlay for text contrast */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#080D18]/95 via-[#080D18]/60 to-[#080D18]/20 transition-opacity duration-500 group-hover/card:from-[#080D18]/98 group-hover/card:via-[#080D18]/80" />

      {/* Card Content */}
      <div className="faq-card-content absolute inset-x-0 bottom-0 p-6 text-white">
        <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#38BDF8]">
          {item.subtitle}
        </p>
        <h3 className="font-display mt-1.5 text-lg font-bold leading-snug tracking-tight text-white">
          {item.title}
        </h3>
        {item.answer ? (
          <p className="faq-card-answer mt-0 max-h-0 overflow-hidden text-xs leading-relaxed text-slate-200 opacity-0 transition-all duration-500 ease-out motion-reduce:transition-none group-hover/card:mt-2.5 group-hover/card:max-h-44 group-hover/card:opacity-100 group-focus-visible/card:mt-2.5 group-focus-visible/card:max-h-44 group-focus-visible/card:opacity-100">
            {item.answer}
          </p>
        ) : null}
      </div>
      {!ariaHidden && item.answer && (
        <button
          type="button"
          className="faq-touch-toggle"
          aria-label={revealed === item.id ? `Hide answer: ${item.title}` : `Show answer: ${item.title}`}
          aria-expanded={revealed === item.id}
          onClick={() => setRevealed((previous) => previous === item.id ? null : item.id)}
        >
          <span aria-hidden="true">{revealed === item.id ? "−" : "+"}</span>
        </button>
      )}
    </div>
  );

  if (useMarquee) {
    return (
      <div className={joinClasses("relative w-full overflow-hidden py-4", className)}>
        <style>{`
          @keyframes hoverRevealMarquee {
            0% { transform: translateX(0); }
            100% { transform: translateX(-50%); }
          }
          .hover-reveal-marquee-track {
            animation: hoverRevealMarquee 80s linear infinite;
          }
          .hover-reveal-marquee:hover .hover-reveal-marquee-track,
          .hover-reveal-marquee:focus-within .hover-reveal-marquee-track {
            animation-play-state: paused;
          }
          @media (prefers-reduced-motion: reduce) {
            .hover-reveal-marquee-track {
              animation: none !important;
            }
          }
        `}</style>
        <div
          role="list"
          className="hover-reveal-marquee group flex w-full overflow-hidden"
        >
          <div className="hover-reveal-marquee-track flex w-max gap-4 px-2">
            {items.map((item) => renderCard(item, `primary-${item.id}`))}
            {items.map((item) => renderCard(item, `clone-${item.id}`, true))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      role="list"
      className={joinClasses(
        "group mx-auto grid w-full max-w-7xl grid-cols-1 gap-4 py-2 sm:grid-cols-2 lg:grid-cols-4",
        className,
      )}
    >
      {items.map((item) => renderCard(item, String(item.id)))}
    </div>
  );
};

export default HoverRevealCards;
