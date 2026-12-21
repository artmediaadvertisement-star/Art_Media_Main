"use client";

import Link from "next/link";
import { useState } from "react";
import {
  Check,
  Copy,
  Printer,
  Share2,
} from "lucide-react";

interface ArticleShareProps {
  title: string;
  slug: string;
  tags: string[];
  compact?: boolean;
}

export function ArticleShare({
  title,
  slug,
  tags,
  compact = false,
}: ArticleShareProps) {
  const [copied, setCopied] = useState(false);

  const shareUrl =
    typeof window !== "undefined"
      ? window.location.href
      : `https://artmediaadvt.com/blog/${slug}`;

  const encodedUrl = encodeURIComponent(shareUrl);
  const encodedTitle = encodeURIComponent(title);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  const handlePrint = () => {
    if (typeof window !== "undefined") {
      window.print();
    }
  };

  const links = [
    {
      label: "Share on WhatsApp",
      short: "WhatsApp",
      href: `https://wa.me/?text=${encodedTitle}%20${encodedUrl}`,
      className: "hover:border-[#25D366] hover:text-[#15803D]",
      icon: (
        <svg
          className="h-4 w-4"
          viewBox="0 0 24 24"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2zm5.79 14.07c-.24.68-1.41 1.3-1.95 1.38-.5.07-1.13.1-1.82-.12-.42-.13-.96-.31-1.65-.61-2.9-1.25-4.79-4.17-4.94-4.36-.14-.2-1.18-1.57-1.18-3 0-1.42.75-2.12 1.01-2.41.27-.29.58-.36.77-.36.19 0 .39 0 .56.01.18.01.42-.07.66.5.24.58.82 2.01.89 2.15.07.15.12.32.02.51-.1.2-.15.32-.29.49-.15.17-.31.38-.44.51-.15.15-.3.31-.13.6.17.29.76 1.25 1.63 2.03 1.12 1 2.06 1.31 2.35 1.46.29.15.46.12.63-.07.17-.2.73-.85.92-1.14.19-.29.39-.24.65-.15.27.1 1.69.8 1.98.94.29.15.48.22.55.34.07.12.07.7-.17 1.38z" />
        </svg>
      ),
    },
    {
      label: "Share on Facebook",
      short: "Facebook",
      href: `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`,
      className: "hover:border-[#1877F2] hover:text-[#1877F2]",
      icon: (
        <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M13.5 21v-8.2h2.75l.41-3.2H13.5V7.55c0-.93.26-1.56 1.59-1.56h1.7V3.13c-.3-.04-1.3-.13-2.47-.13-2.45 0-4.12 1.49-4.12 4.24V9.6H7.44v3.2h2.76V21h3.3z" />
        </svg>
      ),
    },
    {
      label: "Share on X",
      short: "X",
      href: `https://twitter.com/intent/tweet?text=${encodedTitle}&url=${encodedUrl}`,
      className: "hover:border-[#0A0A0A] hover:text-[#0A0A0A]",
      icon: <Share2 className="h-4 w-4" aria-hidden="true" />,
    },
    {
      label: "Share on LinkedIn",
      short: "LinkedIn",
      href: `https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`,
      className: "hover:border-[#0A66C2] hover:text-[#0A66C2]",
      icon: (
        <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M6.94 8.5H3.56V19.5H6.94V8.5ZM5.25 3.5C4.14 3.5 3.25 4.39 3.25 5.5C3.25 6.6 4.14 7.5 5.25 7.5C6.35 7.5 7.25 6.6 7.25 5.5C7.25 4.39 6.35 3.5 5.25 3.5ZM20.44 13.02C20.44 9.88 18.76 8.22 16.09 8.22C14.37 8.22 13.43 9.16 12.96 9.87V8.5H9.59C9.63 9.44 9.59 19.5 9.59 19.5H12.96V13.36C12.96 13.02 12.99 12.69 13.09 12.45C13.36 11.78 13.97 11.09 15.01 11.09C16.35 11.09 17.07 12.11 17.07 13.6V19.5H20.44V13.02Z" />
        </svg>
      ),
    },
  ];

  return (
    <div className={compact ? "flex flex-wrap items-center gap-2" : "space-y-5 border-y border-[#E2E8F0] py-5 print:hidden"}>
      <div className="flex flex-wrap items-center gap-2">
        {!compact && (
          <span className="mr-1 text-xs font-bold uppercase tracking-[0.14em] text-[#475569]">
            Share
          </span>
        )}
        {links.map((item) => (
          <a
            key={item.short}
            href={item.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={item.label}
            className={`inline-flex items-center gap-1.5 border border-[#E2E8F0] bg-white px-2.5 py-1.5 text-xs font-medium text-[#334155] !no-underline transition-colors ${item.className}`}
          >
            {item.icon}
            {!compact && <span>{item.short}</span>}
          </a>
        ))}

        <button
          type="button"
          onClick={handleCopy}
          aria-label="Copy article link"
          className="inline-flex cursor-pointer items-center gap-1.5 border border-[#E2E8F0] bg-white px-2.5 py-1.5 text-xs font-medium text-[#334155] transition-colors hover:border-[#1469b3] hover:text-[#1469b3]"
        >
          {copied ? (
            <>
              <Check className="h-4 w-4 text-emerald-600" aria-hidden="true" />
              {!compact && <span className="text-emerald-700">Copied</span>}
            </>
          ) : (
            <>
              <Copy className="h-4 w-4" aria-hidden="true" />
              {!compact && <span>Copy link</span>}
            </>
          )}
        </button>

        {!compact && (
          <button
            type="button"
            onClick={handlePrint}
            aria-label="Print article"
            className="inline-flex cursor-pointer items-center gap-1.5 border border-[#E2E8F0] bg-white px-2.5 py-1.5 text-xs font-medium text-[#334155] transition-colors hover:border-[#0A0A0A] hover:text-[#0A0A0A]"
          >
            <Printer className="h-4 w-4" aria-hidden="true" />
            <span>Print</span>
          </button>
        )}
      </div>

      {!compact && tags.length > 0 && (
        <div className="flex flex-wrap items-center gap-2">
          <span className="mr-1 text-xs font-bold uppercase tracking-[0.14em] text-[#475569]">
            Tags
          </span>
          {tags.map((tag) => (
            <Link
              key={tag}
              href={`/blog?q=${encodeURIComponent(tag)}`}
              className="border border-[#E2E8F0] bg-[#F8FAFC] px-2.5 py-1 text-xs font-medium text-[#334155] !no-underline transition-colors hover:border-[#1469b3] hover:text-[#1469b3]"
            >
              #{tag}
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
