"use client";

import { useEffect, useRef, useState } from "react";
import { ManagedNextImage as Image } from "@/components/media/ManagedMedia";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ArrowRight,
  BookOpen,
  Briefcase,
  Building2,
  ChevronDown,
  Globe,
  HeartHandshake,
  Layers,
  Megaphone,
  Menu,
  ShieldCheck,
  Sparkles,
  X,
} from "lucide-react";
import { siteConfig } from "@/data/site";
import type { SolutionVerticalId } from "@/types/site";

interface SiteHeaderProps {
  onSelectVertical?: (verticalId: SolutionVerticalId) => void;
}

/**
 * Header Glassmorphism Transparency Controls:
 * - HEADER_TOP_OPACITY: opacity over hero (0 = fully transparent, 1 = solid white).
 *   Example: 0.72 = 72% white (28% transparent), 0.50 = 50% transparent.
 * - HEADER_SCROLLED_OPACITY: opacity after scrolling past hero.
 * - Change `backdrop-blur-[2px]` / `backdrop-blur-sm` below (`backdrop-blur-none`,
 *   `backdrop-blur-[2px]`, `backdrop-blur-sm`, `backdrop-blur-md`) to adjust glass blur.
 */
const HEADER_TOP_OPACITY = 0.09;
const HEADER_SCROLLED_OPACITY = 0.72;

const verticalIcons: Record<SolutionVerticalId, typeof Megaphone> = {
  "outdoor-advertising": Megaphone,
  "indoor-advertising": Building2,
  "digital-marketing": Globe,
  "events-entertainment": Sparkles,
};

const moreItemIcons: Record<string, typeof Layers> = {
  "CSR Initiatives": HeartHandshake,
  Careers: Briefcase,
  "Blogs & Insights": BookOpen,
  "Privacy & Cookie Policies": ShieldCheck,
};

export function SiteHeader({ onSelectVertical }: SiteHeaderProps) {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [footerVisible, setFooterVisible] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [hoveredSolutionIdx, setHoveredSolutionIdx] = useState<number>(0);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileExpanded, setMobileExpanded] = useState<string | null>(null);
  const [touchLayout, setTouchLayout] = useState(false);
  const [navigationReady, setNavigationReady] = useState(false);
  const hideHeader = footerVisible && !touchLayout;
  const headerRef = useRef<HTMLElement>(null);
  const closeTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const query = window.matchMedia("(max-width: 1023px), (max-width: 1366px) and (pointer: coarse)");
    const sync = () => {
      setTouchLayout(query.matches);
      if (!query.matches) setMobileOpen(false);
    };
    sync();
    setNavigationReady(true);
    query.addEventListener("change", sync);
    return () => query.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    if (!mobileOpen || !touchLayout) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = previous; };
  }, [mobileOpen, touchLayout]);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 24);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const footerEl = document.getElementById("footer");
    if (!footerEl) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const isVisible = entries.some((entry) => entry.isIntersecting);
        setFooterVisible(isVisible);
        if (isVisible) {
          setOpenDropdown(null);
          if (!window.matchMedia("(max-width: 1023px), (max-width: 1366px) and (pointer: coarse)").matches) setMobileOpen(false);
        }
      },
      { rootMargin: "0px 0px -60px 0px", threshold: 0.01 }
    );

    observer.observe(footerEl);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const handleOutsideClick = (event: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(event.target as Node)) {
        setOpenDropdown(null);
      }
    };

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        const focused = document.activeElement;
        if (focused instanceof HTMLElement && headerRef.current?.contains(focused)) {
          (focused.closest("[data-navigation-group]")?.querySelector<HTMLButtonElement>("button") ?? headerRef.current.querySelector<HTMLButtonElement>("[data-mobile-toggle]"))?.focus();
        }
        setOpenDropdown(null);
        setMobileOpen(false);
      }
    };

    document.addEventListener("mousedown", handleOutsideClick);
    window.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
      window.removeEventListener("keydown", handleEscape);
    };
  }, []);


  const overHero = pathname === "/" && !scrolled && !mobileOpen;
  const navTextClass = overHero
    ? "text-white hover:text-[#CEE7FF] [text-shadow:0_1px_4px_#081322]"
    : "text-[#0A0A0A] hover:text-[#1668B2]";
  const activeTextClass = overHero
    ? "text-[#CEE7FF] [text-shadow:0_1px_4px_#081322]"
    : "text-[#1668B2]";

  const handleMouseEnter = (label: string) => {
    if (closeTimeoutRef.current) {
      clearTimeout(closeTimeoutRef.current);
      closeTimeoutRef.current = null;
    }
    setOpenDropdown(label);
  };

  const handleMouseLeave = () => {
    closeTimeoutRef.current = setTimeout(() => {
      setOpenDropdown(null);
    }, 140);
  };

  const handleNavClick = () => {
    setOpenDropdown(null);
    setMobileOpen(false);
  };

  return (
    <header
      ref={headerRef}
      aria-hidden={hideHeader}
      inert={hideHeader}
      data-mobile-open={mobileOpen}
      data-over-hero={overHero}
      style={{
        backgroundColor: `rgba(255, 255, 255, ${overHero ? HEADER_TOP_OPACITY : scrolled ? HEADER_SCROLLED_OPACITY : 0.93})`,
      }}
      className={`responsive-site-header fixed left-0 right-0 top-0 z-50 w-full transition-[background-color,backdrop-filter,box-shadow,opacity,translate] duration-300 motion-reduce:transition-none ${hideHeader
        ? "pointer-events-none -translate-y-full opacity-0"
        : "translate-y-0 opacity-100"
        } ${scrolled
          ? "backdrop-blur-sm border-b border-slate-300/70 shadow-[0_8px_30px_rgba(8,13,24,0.10)]"
          : "backdrop-blur-[2px] border-b border-white/25 shadow-[inset_0_1px_0_rgba(255,255,255,0.35),0_4px_24px_rgba(8,13,24,0.08)]"
        }`}
    >
      <div className="responsive-header-row mx-auto flex h-20 max-w-7xl items-center justify-between gap-6 px-4 sm:px-6 lg:h-[84px] lg:px-8">
        <Link
          href="/"
          onClick={() => {
            handleNavClick();
            if (window.location.pathname === "/") {
              window.scrollTo({ top: 0, behavior: "smooth" });
            }
          }}
          className="flex shrink-0 items-center py-1 focus-visible:rounded-md"
          aria-label="Art Media Pvt Ltd - Home"
        >
          <Image
            src={siteConfig.logoColorSrc}
            alt="Art Media Pvt Ltd"
            width={220}
            height={114}
            priority
            className="h-14 w-auto object-contain sm:h-[58px] lg:h-[64px]"
          />
        </Link>

        {/* Desktop single-row navigation */}
        <nav
          aria-label="Main navigation"
          className="responsive-desktop-nav hidden lg:flex lg:items-center lg:gap-1.5 xl:gap-4"
        >
          {siteConfig.navItems.map((item) => {
            const hasChildren = Boolean(item.children && item.children.length > 0);
            const isActive = (item.href === "/" ? pathname === "/" : pathname.startsWith(item.href));
            const isOpen = openDropdown === item.label;

            if (!hasChildren) {
              return (
                <Link
                  key={item.label}
                  href={item.href}
                  prefetch={false}
                  onClick={handleNavClick}
                  className={`relative whitespace-nowrap px-2 py-2 text-[13.5px] font-semibold tracking-[-0.01em] transition-colors xl:px-2.5 xl:text-[15.5px] ${isActive
                    ? activeTextClass
                    : navTextClass
                    }`}
                >
                  {item.label}
                  <span
                    className={`absolute inset-x-2 bottom-0 h-[2px] rounded-full bg-[#1668B2] transition-transform duration-200 xl:inset-x-2.5 ${isActive ? "scale-x-100" : "scale-x-0"
                      }`}
                    aria-hidden="true"
                  />
                </Link>
              );
            }

            return (
              <div
                key={item.label}
                data-navigation-group
                className="relative"
                onMouseEnter={() => handleMouseEnter(item.label)}
                onMouseLeave={handleMouseLeave}
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenDropdown(isOpen ? null : item.label)}
                  className={`relative inline-flex items-center gap-1 whitespace-nowrap px-2 py-2 text-[13.5px] font-semibold tracking-[-0.01em] transition-colors xl:px-2.5 xl:text-[15.5px] ${isActive || isOpen
                    ? activeTextClass
                    : navTextClass
                    }`}
                >
                  {item.label}
                  <ChevronDown
                    className={`h-3.5 w-3.5 transition-transform duration-200 ${isOpen ? "rotate-180" : ""
                      }`}
                    aria-hidden="true"
                  />
                  <span
                    className={`absolute inset-x-2 bottom-0 h-[2px] rounded-full bg-[#1668B2] transition-transform duration-200 xl:inset-x-2.5 ${isActive ? "scale-x-100" : "scale-x-0"
                      }`}
                    aria-hidden="true"
                  />
                </button>

                {isOpen && item.children ? (
                  item.label === "Our Solutions" ? (
                    <div
                     
                      className="absolute left-1/2 top-full z-50 mt-2.5 w-[min(680px,calc(100vw-2rem))] -translate-x-1/2 animate-fade-up rounded-2xl border border-[#4B5563]/15 bg-white/95 p-3.5 shadow-2xl backdrop-blur-md"
                    >
                      <div className="grid grid-cols-[1.08fr_0.92fr] gap-3.5">
                        {/* Left stack of solution options */}
                        <ul className="flex flex-col justify-between gap-1">
                          {item.children.map((child, idx) => {
                            const isHovered = hoveredSolutionIdx === idx;

                            return (
                              <li key={child.label}>
                                <a
                                  href={child.href}
                                 
                                  onMouseEnter={() => setHoveredSolutionIdx(idx)} onFocus={() => setHoveredSolutionIdx(idx)}
                                  onClick={() => {
                                    if (child.verticalId && onSelectVertical) {
                                      onSelectVertical(child.verticalId);
                                    }
                                    setOpenDropdown(null);
                                  }}
                                  className={`group flex items-start rounded-xl border p-2.5 transition-colors ${
                                    isHovered
                                      ? "border-[#1668B2]/25 bg-[#EEF5FC]"
                                      : "border-transparent hover:bg-[#EEF5FC]/70"
                                  }`}
                                >
                                  <span className="min-w-0">
                                    <span
                                      className={`flex items-center gap-2 text-sm font-bold leading-snug ${
                                        isHovered ? "text-[#10518C]" : "text-[#0A0A0A]"
                                      }`}
                                    >
                                      {child.label}
                                      {child.badge ? (
                                        <span className="rounded-full bg-white px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-[#1668B2]">
                                          {child.badge}
                                        </span>
                                      ) : null}
                                    </span>
                                    <span className="mt-1 line-clamp-2 block text-xs leading-snug text-[#4B5563]">
                                      {child.description}
                                    </span>
                                  </span>
                                </a>
                              </li>
                            );
                          })}
                        </ul>

                        {/* Right live-switching image preview */}
                        {(() => {
                          const activeChild =
                            item.children[hoveredSolutionIdx] ?? item.children[0];
                          return (
                            <a
                              href={activeChild.href}
                              onClick={() => {
                                if (activeChild.verticalId && onSelectVertical) {
                                  onSelectVertical(activeChild.verticalId);
                                }
                                setOpenDropdown(null);
                              }}
                              className="group flex h-full flex-col overflow-hidden rounded-xl border border-[#1668B2]/15 bg-gradient-to-b from-[#F6F8FB] to-[#EEF5FC]/70 p-2.5 shadow-sm transition-all duration-300 hover:border-[#1668B2]/35 hover:shadow-md"
                            >
                              <div className="relative min-h-[240px] w-full flex-1 overflow-hidden rounded-lg bg-[#090D16]">
                                {item.children.map((previewItem, idx) =>
                                  previewItem.previewSrc ? (
                                    <Image
                                      key={previewItem.label}
                                      src={previewItem.previewSrc}
                                      alt={previewItem.previewAlt ?? previewItem.label}
                                      fill
                                      sizes="360px"
                                      className={`object-cover object-center transition-all duration-500 ${
                                        hoveredSolutionIdx === idx
                                          ? "scale-100 opacity-100 group-hover:scale-[1.03]"
                                          : "scale-105 opacity-0"
                                      }`}
                                    />
                                  ) : null
                                )}
                                <div
                                  aria-hidden="true"
                                  className="absolute inset-0 bg-gradient-to-t from-[#081322]/75 via-[#081322]/15 to-transparent"
                                />
                                <span className="absolute bottom-3 left-3 rounded-full border border-white/20 bg-[#081322]/65 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-white backdrop-blur-sm">
                                  {activeChild.badge ?? "Art Media Pvt Ltd Vertical"}
                                </span>
                              </div>

                              <div className="mt-3 space-y-1.5 px-1 pb-1">
                                <div className="flex items-center justify-between gap-2">
                                  <span className="font-display text-[15px] font-bold tracking-tight text-[#081A2E] transition-colors group-hover:text-[#1668B2]">
                                    {activeChild.label}
                                  </span>
                                  <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-white text-[#1668B2] shadow-sm ring-1 ring-[#1668B2]/15 transition-all duration-200 group-hover:bg-[#1668B2] group-hover:text-white">
                                    <ArrowRight
                                      className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
                                      aria-hidden="true"
                                    />
                                  </span>
                                </div>
                                <p className="line-clamp-2 text-xs leading-relaxed text-[#4B5563]">
                                  {activeChild.previewCaption ?? activeChild.description}
                                </p>
                              </div>
                            </a>
                          );
                        })()}
                      </div>
                    </div>
                  ) : (
                    <div
                     
                      className="absolute right-0 top-full z-50 mt-2.5 w-[360px] rounded-2xl border border-[#4B5563]/15 bg-white/95 p-3 shadow-2xl backdrop-blur-md"
                    >
                      <ul className="grid grid-cols-2 gap-2">
                        {item.children.map((child) => {
                          const IconComponent =
                            moreItemIcons[child.label] ?? Layers;
                          return (
                            <li key={child.label}>
                              <a
                                href={child.href}
                               
                                onClick={() => setOpenDropdown(null)}
                                className="group flex h-full flex-col items-center justify-center gap-2 rounded-xl border border-transparent bg-[#F6F8FB] p-3.5 text-center transition-colors hover:border-[#1668B2]/25 hover:bg-[#EEF5FC]"
                              >
                                <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-white text-[#1668B2] shadow-xs transition-colors group-hover:bg-[#1668B2] group-hover:text-white">
                                  <IconComponent className="h-4 w-4" aria-hidden="true" />
                                </span>
                                <span className="text-xs font-bold leading-snug text-[#0A0A0A] group-hover:text-[#10518C]">
                                  {child.label}
                                </span>
                              </a>
                            </li>
                          );
                        })}
                      </ul>
                    </div>
                  )
                ) : null}
              </div>
            );
          })}
        </nav>

        {/* Mobile menu trigger */}
        <div className="responsive-mobile-toggle flex items-center gap-2 lg:hidden">
          <a
            href="/contact"
            onClick={handleNavClick}
            className="rounded-full bg-[#1668B2] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#10518C]"
          >
            Inquire
          </a>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            disabled={!navigationReady}
            aria-expanded={mobileOpen}
            data-mobile-toggle
          aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            className={`inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 hover:bg-[#EEF5FC] hover:text-[#1668B2] ${overHero ? "text-white" : "text-[#0A0A0A]"}`}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      {mobileOpen ? (
        <div className="responsive-mobile-drawer max-h-[calc(100dvh-5rem)] animate-fade-up overflow-y-auto border-t border-white/40 bg-white/95 px-4 py-4 shadow-lg backdrop-blur-xl lg:hidden">
          <nav aria-label="Mobile navigation" className="space-y-1">
            {siteConfig.navItems.map((item) => {
              const hasChildren = Boolean(item.children && item.children.length > 0);
              const isExpanded = mobileExpanded === item.label;

              if (!hasChildren) {
                return (
                  <a
                    key={item.label}
                    href={item.href}
                    onClick={handleNavClick}
                    className={`block rounded-lg px-3 py-2.5 text-sm font-semibold ${(item.href === '/' ? pathname === '/' : pathname.startsWith(item.href))
                      ? "bg-[#EEF5FC] text-[#1668B2]"
                      : "text-[#0A0A0A] hover:bg-[#F6F8FB]"
                      }`}
                  >
                    {item.label}
                  </a>
                );
              }

              return (
                <div key={item.label} className="rounded-lg border border-slate-100">
                  <button
                    type="button"
                    aria-expanded={isExpanded}
                    onClick={() =>
                      setMobileExpanded(isExpanded ? null : item.label)
                    }
                    className="flex w-full items-center justify-between px-3 py-2.5 text-left text-sm font-semibold text-[#0A0A0A]"
                  >
                    <span>{item.label}</span>
                    <ChevronDown
                      className={`h-4 w-4 text-[#4B5563] transition-transform ${isExpanded ? "rotate-180" : ""
                        }`}
                    />
                  </button>
                  {isExpanded && item.children ? (
                    <div className="space-y-1 border-t border-slate-100 bg-[#F6F8FB] p-2">
                      {item.children.map((child) => (
                        <a
                          key={child.label}
                          href={child.href}
                          onClick={() => {
                            if (child.verticalId && onSelectVertical) {
                              onSelectVertical(child.verticalId);
                            }
                            setMobileOpen(false);
                          }}
                          className="block rounded-lg px-3 py-2 text-xs font-semibold text-[#0A0A0A] hover:bg-white hover:text-[#1668B2]"
                        >
                          {child.label}
                        </a>
                      ))}
                    </div>
                  ) : null}
                </div>
              );
            })}
          </nav>
        </div>
      ) : null}
    </header>
  );
}
