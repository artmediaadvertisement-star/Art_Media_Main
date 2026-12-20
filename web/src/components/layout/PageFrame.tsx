import Link from "next/link";
import type { ReactNode } from "react";

export function PageFrame({ title, intro, children, parent, heroImageSrc, heroTheme = "dark" }: { title: string; intro: string; children: ReactNode; parent?: { label: string; href: string }; heroImageSrc?: string; heroTheme?: "dark" | "light" }) {
  const isLightHero = heroImageSrc && heroTheme === "light";
  const isDarkHero = heroImageSrc && heroTheme === "dark";
  return <main className="editorial"><header className={heroImageSrc ? "page-intro relative flex min-h-[340px] items-center overflow-hidden sm:min-h-[400px]" : "page-intro"}>
    {heroImageSrc && <>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={heroImageSrc} alt="" className={isLightHero ? "pointer-events-none absolute inset-0 h-full w-full object-cover object-right" : "pointer-events-none absolute inset-0 h-full w-full object-contain object-right"} />
      <div aria-hidden="true" className={isLightHero ? "responsive-light-scrim pointer-events-none absolute inset-0 bg-gradient-to-r from-white/95 via-white/75 to-transparent sm:via-white/60" : "responsive-dark-scrim pointer-events-none absolute inset-0 bg-gradient-to-r from-[#080D18]/85 via-[#080D18]/55 to-transparent"} />
    </>}
    <div className={heroImageSrc ? "page-width relative z-10 w-full" : "page-width"}>
    <nav aria-label="Breadcrumb" className={isDarkHero ? "!text-slate-200 [&_a]:!text-white" : undefined}><Link href="/">Home</Link><span> / </span>{parent && <><Link href={parent.href}>{parent.label}</Link><span> / </span></>}{title}</nav>
    <h1 className={isDarkHero ? "!text-white" : undefined}>{title}</h1>
    <p className={isDarkHero ? "!text-slate-100" : isLightHero ? "max-w-md" : undefined}>{intro}</p>
    {isLightHero && <div aria-hidden="true" className="mt-5 h-1 w-14 rounded-full bg-[#1469b3]/70" />}
  </div></header><div className="page-width page-body">{children}</div></main>;
}

export function CampaignLink({ service }: { service?: string }) {
  return <Link className="action-link" href={service ? "/contact?service=" + encodeURIComponent(service) : "/contact"}>Plan a campaign <span aria-hidden="true">↗</span></Link>;
}
