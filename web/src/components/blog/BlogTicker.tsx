"use client";

import Link from "next/link";
import { Newspaper } from "lucide-react";

interface TickerItem {
  slug: string;
  title: string;
  category: string;
}

export function BlogTicker({ items }: { items: TickerItem[] }) {
  if (items.length === 0) return null;
  const loop = [...items, ...items];

  return (
    <div className="border-y border-[#E2E8F0] bg-[#F8FAFC]">
      <div className="mx-auto flex max-w-[1280px] items-center overflow-hidden px-4 sm:px-6 lg:px-8">
        <span className="z-10 flex shrink-0 items-center gap-1.5 bg-[#1469b3] px-3 py-2 text-[11px] font-bold uppercase tracking-[0.12em] text-white">
          <Newspaper className="h-3.5 w-3.5" aria-hidden="true" />
          Latest
        </span>

        <div className="group relative flex-1 overflow-hidden py-2 pl-4">
          <div className="flex w-max items-center gap-8 motion-safe:animate-[blogTicker_38s_linear_infinite] group-hover:[animation-play-state:paused]">
            {loop.map((item, idx) => (
              <Link
                key={`${item.slug}-${idx}`}
                href={`/blog/${item.slug}`}
                className="flex shrink-0 items-center gap-2 whitespace-nowrap text-xs font-medium text-[#1E293B] !no-underline transition-colors hover:text-[#1469b3] sm:text-[13px]"
              >
                <span className="font-bold uppercase tracking-wide text-[#1469b3]">
                  {item.category}
                </span>
                <span aria-hidden="true" className="text-[#CBD5E1]">
                  •
                </span>
                <span>{item.title}</span>
              </Link>
            ))}
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes blogTicker {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
          }
        }
      `}</style>
    </div>
  );
}
