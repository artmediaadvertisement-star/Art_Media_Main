"use client";

import { ManagedImg } from "@/components/media/ManagedMedia";
import { useState } from "react";

interface YouTubeEmbedCardProps {
  id: string;
  title: string;
}

export function YouTubeEmbedCard({ id, title }: YouTubeEmbedCardProps) {
  const [playing, setPlaying] = useState(false);
  const [thumbSrc, setThumbSrc] = useState(
    `https://i.ytimg.com/vi/${id}/maxresdefault.jpg`,
  );

  if (playing) {
    return (
      <div className="relative aspect-video w-full overflow-hidden bg-[#081A2E]">
        <iframe
          className="absolute inset-0 block h-full w-full border-0"
          width="100%"
          height="100%"
          style={{ width: "100%", height: "100%" }}
          src={`https://www.youtube.com/embed/${id}?autoplay=1&rel=0`}
          title={title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          referrerPolicy="strict-origin-when-cross-origin"
          allowFullScreen
        />
      </div>
    );
  }

  return (
    <button
      type="button"
      onClick={() => setPlaying(true)}
      aria-label={`Play ${title}`}
      className="group/yt relative block aspect-video w-full cursor-pointer overflow-hidden bg-[#081A2E] text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1469b3] focus-visible:ring-inset"
    >
      <ManagedImg
        src={thumbSrc}
        alt={title}
        loading="lazy"
        onError={() => {
          const fallback = `https://i.ytimg.com/vi/${id}/mqdefault.jpg`;
          if (thumbSrc !== fallback) setThumbSrc(fallback);
        }}
        className="h-full w-full object-cover transition-transform duration-500 group-hover/yt:scale-[1.03]"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#081A2E]/45 via-transparent to-[#081A2E]/20 transition-opacity duration-300 group-hover/yt:opacity-75"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 flex items-center justify-center"
      >
        <span className="flex h-11 w-16 items-center justify-center rounded-2xl bg-[#FF0000]/95 shadow-lg transition-transform duration-300 group-hover/yt:scale-110 sm:h-12 sm:w-[68px]">
          <svg
            viewBox="0 0 24 24"
            fill="currentColor"
            className="ml-0.5 h-6 w-6 text-white"
          >
            <path d="M8 5.14v14l11-7-11-7z" />
          </svg>
        </span>
      </span>
    </button>
  );
}
