"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, Menu, X } from "lucide-react";
import { siteConfig } from "@/data/site";

const companyLinks = [
  { label: "About us", href: "/about" },
  { label: "Awards & recognition", href: "/awards-recognition" },
  { label: "Sponsored events", href: "/sponsored-events" },
  { label: "CSR initiatives", href: "/csr" },
  { label: "Careers", href: "/careers" },
  { label: "Blogs & insights", href: "/blog" },
];
const solutions = siteConfig.navItems.find(item => item.href === "/services")?.children ?? [];
const groups = [
  { label: "Our Solutions", links: solutions },
  { label: "Company", links: companyLinks },
];

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const header = useRef<HTMLElement>(null);
  const mobileToggle = useRef<HTMLButtonElement>(null);

  function close() {
    setOpen(null);
    setMobileOpen(false);
  }

  useEffect(() => {
    function outside(event: PointerEvent) {
      if (!header.current?.contains(event.target as Node)) close();
    }
    function escape(event: KeyboardEvent) {
      if (event.key !== "Escape" || (!open && !mobileOpen)) return;
      const group = document.activeElement?.closest("[data-navigation-group]");
      if (group && open) {
        group.querySelector("button")?.focus();
        setOpen(null);
      } else {
        if (mobileOpen) mobileToggle.current?.focus();
        close();
      }
    }
    document.addEventListener("pointerdown", outside);
    document.addEventListener("keydown", escape);
    return () => {
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("keydown", escape);
    };
  }, [open, mobileOpen]);

  return (
    <header className="site-nav" ref={header}>
      <div className="page-width site-nav-inner">
        <Link href="/" onClick={close} aria-label="Art Media Ads (P) Limited - Home">
          <Image src={siteConfig.logoColorSrc} alt="" width={220} height={114} priority className="site-logo" />
        </Link>
        <nav className="desktop-nav" aria-label="Main navigation">
          <Link href="/portfolio" onClick={close} aria-current={pathname.startsWith("/portfolio") ? "page" : undefined}>Portfolio</Link>
          {groups.map(({ label, links }, index) => {
            const id = `desktop-menu-${index}`;
            const shown = open === id;
            return (
              <div className="nav-group" data-navigation-group key={id}>
                <button type="button" aria-expanded={shown} aria-controls={id} onClick={() => setOpen(shown ? null : id)}>
                  {label}<ChevronDown size={15} className="disclosure-icon" aria-hidden="true" />
                </button>
                <ul className="nav-popover stagger-list" data-open={shown} inert={!shown} id={id}>
                  {links.map(({ label, href }) => <li key={href}><Link href={href} onClick={close} aria-current={pathname === href ? "page" : undefined}>{label}</Link></li>)}
                </ul>
              </div>
            );
          })}
          <Link className="action-link" href="/contact" onClick={close}>Contact</Link>
        </nav>
        <button type="button" className="mobile-menu-toggle" ref={mobileToggle} data-mobile-toggle aria-controls="mobile-menu" aria-expanded={mobileOpen} aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"} onClick={() => { setOpen(null); setMobileOpen(!mobileOpen); }}>
          <span className="icon-swap" data-alternate={mobileOpen}><Menu size={22} aria-hidden="true" /><X size={22} aria-hidden="true" /></span>
        </button>
      </div>
      <nav className="mobile-nav nav-popover" data-open={mobileOpen} inert={!mobileOpen} id="mobile-menu" aria-label="Mobile navigation">
        <Link href="/portfolio" onClick={close}>Portfolio</Link>
        {groups.map(({ label, links }, index) => {
          const id = `mobile-menu-${index}`;
          const shown = open === id;
          return (
            <div data-navigation-group key={id}>
              <button type="button" aria-expanded={shown} aria-controls={id} onClick={() => setOpen(shown ? null : id)}>{label}<ChevronDown size={16} className="disclosure-icon" aria-hidden="true" /></button>
              <div className="fold" id={id} data-open={shown} inert={!shown}>
                <ul className="stagger-list">{links.map(({ label, href }) => <li key={href}><Link href={href} onClick={close}>{label}</Link></li>)}</ul>
              </div>
            </div>
          );
        })}
        <Link href="/contact" onClick={close}>Contact</Link>
      </nav>
    </header>
  );
}
