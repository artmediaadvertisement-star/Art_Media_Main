import Link from "next/link";
import type { ReactNode } from "react";

export function PageFrame({
  title,
  intro,
  children,
  parent,
  heroImageSrc,
}: {
  title: string;
  intro: string;
  children: ReactNode;
  parent?: { label: string; href: string };
  heroImageSrc?: string;
}) {
  return (
    <main className="editorial">
      <header
        className={`page-intro relative overflow-hidden ${
          heroImageSrc
            ? "flex min-h-[340px] items-center bg-[#9AA5B4] text-white sm:min-h-[400px]"
            : ""
        }`}
      >
        {heroImageSrc ? (
          <>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={heroImageSrc}
              alt=""
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 h-full w-full object-contain object-right"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#080D18]/85 via-[#080D18]/55 to-transparent"
            />
          </>
        ) : null}
        <div className="page-width relative z-10 w-full">
          <nav
            aria-label="Breadcrumb"
            className={heroImageSrc ? "!text-slate-200 [&_a]:!text-white" : ""}
          >
            <Link href="/">Home</Link>
            <span> / </span>
            {parent && (
              <>
                <Link href={parent.href}>{parent.label}</Link>
                <span> / </span>
              </>
            )}
            {title}
          </nav>
          <h1 className={heroImageSrc ? "!text-white" : ""}>{title}</h1>
          <p className={heroImageSrc ? "!text-slate-100" : ""}>{intro}</p>
        </div>
      </header>
      <div className="page-width page-body">{children}</div>
    </main>
  );
}

export function CampaignLink({ service }: { service?: string }) {
  return (
    <Link
      className="action-link"
      href={service ? "/contact?service=" + encodeURIComponent(service) : "/contact"}
    >
      Plan a campaign <span aria-hidden="true">↗</span>
    </Link>
  );
}
