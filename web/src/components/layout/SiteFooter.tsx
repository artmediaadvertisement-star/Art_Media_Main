"use client";

import { useState } from "react";
import { ManagedNextImage as Image } from "@/components/media/ManagedMedia";
import Link from "next/link";
import {
  Building2,
  CalendarCheck2,
  ChevronRight,
  Clapperboard,
  Globe,
  Mail,
  MapPin,
  Megaphone,
  Phone,
  TrendingUp,
} from "lucide-react";
import { siteConfig } from "@/data/site";
import { Modal } from "@/components/ui/Modal";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import type { SocialLinks, SolutionVerticalId } from "@/types/site";

type FooterModalType = "terms" | "social" | null;

interface SiteFooterProps {
  onSelectVertical?: (verticalId: SolutionVerticalId) => void;
}

function SocialGlyph({ name }: { name: keyof SocialLinks }) {
  switch (name) {
    case "linkedin":
      return (
        <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
          <path d="M6.94 8.5H3.56V19.5H6.94V8.5ZM5.25 3.5C4.14 3.5 3.25 4.39 3.25 5.5C3.25 6.6 4.14 7.5 5.25 7.5C6.35 7.5 7.25 6.6 7.25 5.5C7.25 4.39 6.35 3.5 5.25 3.5ZM20.44 13.02C20.44 9.88 18.76 8.22 16.16 8.22C14.35 8.22 13.48 9.21 13.02 9.93V8.5H9.65C9.7 9.48 9.65 19.5 9.65 19.5H13.02V13.36C13.02 13.02 13.05 12.69 13.15 12.45C13.42 11.78 14.03 11.09 15.07 11.09C16.41 11.09 17.07 12.11 17.07 13.6V19.5H20.44V13.02Z" />
        </svg>
      );
    case "instagram":
      return (
        <svg
          viewBox="0 0 24 24"
          className="h-4 w-4 fill-none stroke-current"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
          <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
          <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
        </svg>
      );
    case "facebook":
      return (
        <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
          <path d="M14 13.5H16.5L17.5 9.5H14V7.5C14 6.47 14 5.5 16 5.5H17.5V2.14C17.17 2.1 15.94 2 14.64 2C11.93 2 10 3.66 10 6.7V9.5H7V13.5H10V22H14V13.5Z" />
        </svg>
      );
    case "youtube":
      return (
        <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
          <path d="M21.58 7.19C21.35 6.33 20.67 5.65 19.81 5.42C18.25 5 12 5 12 5C12 5 5.75 5 4.19 5.42C3.33 5.65 2.65 6.33 2.42 7.19C2 8.75 2 12 2 12C2 12 2 15.25 2.42 16.81C2.65 17.67 3.33 18.35 4.19 18.58C5.75 19 12 19 12 19C12 19 18.25 19 19.81 18.58C20.67 18.35 21.35 17.67 21.58 16.81C22 15.25 22 12 22 12C22 12 22 8.75 21.58 7.19ZM10 15V9L15.2 12L10 15Z" />
        </svg>
      );
    case "threads":
      return (
        <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
          <path d="M12.186 24h-.007c-3.581-.024-6.334-1.205-8.184-3.509C2.35 18.44 1.5 15.586 1.472 12.01v-.017c.03-3.579.879-6.43 2.525-8.482C5.845 1.205 8.6.024 12.18 0h.014c2.746.02 5.043.725 6.826 2.098 1.677 1.29 2.858 3.13 3.509 5.467l-2.04.569c-1.104-3.96-3.898-5.984-8.304-6.015-2.91.022-5.11.936-6.54 2.717C4.307 6.504 3.616 8.914 3.589 12c.027 3.086.718 5.496 2.057 7.164 1.43 1.783 3.631 2.698 6.54 2.717 2.623-.02 4.358-.631 5.8-2.045 1.647-1.613 1.618-3.593 1.09-4.798-.31-.71-.873-1.3-1.634-1.75-.192 1.352-.622 2.446-1.284 3.272-.886 1.102-2.14 1.704-3.73 1.79-1.202.065-2.361-.218-3.259-.801-1.063-.689-1.685-1.74-1.752-2.964-.065-1.19.408-2.285 1.33-3.082.88-.76 2.119-1.207 3.583-1.291a13.853 13.853 0 0 1 3.02.142c-.126-.742-.375-1.332-.75-1.757-.513-.586-1.308-.883-2.359-.89h-.029c-.844 0-1.992.232-2.721 1.32l-1.757-1.182c.98-1.454 2.568-2.256 4.478-2.256h.044c3.194.02 5.097 1.975 5.287 5.388.108.046.216.094.321.142 1.49.7 2.58 1.761 3.154 3.07.797 1.82.871 4.79-1.548 7.158-1.85 1.81-4.094 2.628-7.277 2.65Zm1.003-11.69c-.242 0-.487.007-.739.021-1.836.103-2.98.946-2.916 2.143.067 1.256 1.452 1.839 2.784 1.767 1.224-.065 2.818-.543 3.086-3.71a10.5 10.5 0 0 0-2.215-.221Z" />
        </svg>
      );
  }
}

const footerServices: {
  label: string;
  verticalId: SolutionVerticalId;
  href: string;
  icon: typeof Megaphone;
}[] = [
  {
    label: "Outdoor Advertising (OOH)",
    verticalId: "outdoor-advertising",
    href: "/services/outdoor-media",
    icon: Megaphone,
  },
  {
    label: "Indoor Advertising",
    verticalId: "indoor-advertising",
    href: "/services/indoor-media",
    icon: Building2,
  },
  {
    label: "Digital Marketing",
    verticalId: "digital-marketing",
    href: "/services/digital-marketing",
    icon: TrendingUp,
  },
  {
    label: "Events",
    verticalId: "events-entertainment",
    href: "/services/events",
    icon: CalendarCheck2,
  },
  {
    label: "Entertainment",
    verticalId: "events-entertainment",
    href: "/services/entertainment",
    icon: Clapperboard,
  },
];

const quickLinks = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Our Services", href: "/services" },
  { label: "Projects", href: "/projects" },
  { label: "Awards", href: "/awards-recognition" },
  { label: "CSR", href: "/csr" },
  { label: "Careers", href: "/careers" },
  { label: "Contact Us", href: "/contact" },
];

const socialChannels: { key: keyof SocialLinks; label: string }[] = [
  { key: "linkedin", label: "LinkedIn" },
  { key: "instagram", label: "Instagram" },
  { key: "facebook", label: "Facebook" },
  { key: "youtube", label: "YouTube" },
  { key: "threads", label: "Threads" },
];

export function SiteFooter({ onSelectVertical }: SiteFooterProps) {
  const [modalType, setModalType] = useState<FooterModalType>(null);
  const [selectedSocialName, setSelectedSocialName] = useState<string>("");
  const currentYear = 2027;

  return (
    <footer
      id="footer"
      className="responsive-footer relative flex min-h-0 flex-col justify-between overflow-hidden bg-white text-[#0A0A0A] lg:min-h-[100svh]"
    >
      {/* Bottom-anchored Mumbai skyline & Bandra-Worli Sea Link preserving full width */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[55svh] min-h-[320px] max-h-[540px] w-full"
      >
        <Image
          src={siteConfig.footerBgSrc}
          alt=""
          fill
          sizes="100vw"
          className="object-cover object-bottom"
        />
        <div className="absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-white via-white/80 to-transparent" />
      </div>

      {/* Main 5-column footer grid centered above the skyline */}
      <ScrollReveal className="responsive-footer-body relative z-10 mx-auto flex w-full max-w-[1440px] flex-1 flex-col justify-center px-5 pb-24 pt-10 sm:px-8 sm:pb-32 lg:px-14 lg:pb-56 lg:pt-12">
        <div className="grid gap-9 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-[1.2fr_1fr_0.8fr_1.15fr_0.9fr] lg:gap-8">
          {/* Column 1: Brand Identity */}
          <div className="space-y-4 text-center sm:text-left">
            <div className="flex flex-col items-center">
              <Image
                src={siteConfig.logoColorSrc}
                alt={siteConfig.companyName}
                width={260}
                height={135}
                className="h-20 w-auto max-w-[220px] object-contain object-center sm:h-[92px]"
              />
              <div className="mt-2.5 flex w-full max-w-[220px] items-center gap-2.5 text-[11px] font-semibold tracking-wider text-[#4B5563]">
                <span className="h-px flex-1 bg-slate-300" aria-hidden="true" />
                <span>Since {siteConfig.establishedYear}</span>
                <span className="h-px flex-1 bg-slate-300" aria-hidden="true" />
              </div>
            </div>

            <p className="text-[13.5px] leading-relaxed text-[#4B5563]">
              Art Media Pvt Ltd is a leading pan-India media and communication
              company crafting high-visibility Outdoor, Indoor, Transit, and
              Digital campaigns. Established in 1997, we combine over three
              decades of industry insight, creative craft, and disciplined
              execution to build enduring brand presence nationwide
            </p>
          </div>

          {/* Column 2: Our Services */}
          <div>
            <h3 className="font-display text-lg font-bold text-[#0E4D8A]">
              Our Services
            </h3>
            <div className="mt-1.5 h-[2.5px] w-10 rounded-full bg-[#1668B2]" />
            <ul className="mt-5 space-y-3.5">
              {footerServices.map((service) => {
                const Icon = service.icon;
                return (
                  <li key={service.href}>
                    <a
                      href={service.href}
                      onClick={() => onSelectVertical?.(service.verticalId)}
                      className="group flex items-center gap-3 text-[13.5px] font-medium text-[#0A0A0A] transition-colors hover:text-[#1668B2]"
                    >
                      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-[#EEF5FC] text-[#1668B2] transition-colors group-hover:bg-[#1668B2] group-hover:text-white">
                        <Icon className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <span>{service.label}</span>
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Column 3: Quick Links */}
          <div>
            <h3 className="font-display text-lg font-bold text-[#0E4D8A]">
              Quick Links
            </h3>
            <div className="mt-1.5 h-[2.5px] w-10 rounded-full bg-[#1668B2]" />
            <ul className="mt-4 divide-y divide-slate-200/90">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="group flex items-center justify-between py-2.5 text-[13.5px] font-medium text-[#0A0A0A] transition-colors hover:text-[#1668B2]"
                  >
                    <span>{link.label}</span>
                    <ChevronRight
                      className="h-3.5 w-3.5 text-[#4B5563] transition-transform group-hover:translate-x-0.5 group-hover:text-[#1668B2]"
                      aria-hidden="true"
                    />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Contact Us */}
          <div>
            <h3 className="font-display text-lg font-bold text-[#0E4D8A]">
              Contact Us
            </h3>
            <div className="mt-1.5 h-[2.5px] w-10 rounded-full bg-[#1668B2]" />
            <ul className="mt-5 space-y-3.5 text-[13px] leading-snug text-[#0A0A0A]">
              <li className="flex items-start gap-2.5">
                <MapPin
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#1668B2]"
                  aria-hidden="true"
                />
                <a
                  href="https://share.google/oWZDGSKRkThI3kT7y"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#4B5563] transition-colors hover:text-[#1668B2]"
                >
                  <strong className="block font-semibold text-[#0A0A0A]">
                    {siteConfig.companyName}
                  </strong>
                  Krishna Nagari, D-102, Swami Vivekanand Rd, behind Malgudi,
                  Datta Park, Borivali West, Mumbai, Maharashtra 400092
                </a>
              </li>

              <li className="flex items-start gap-2.5">
                <Phone
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#1668B2]"
                  aria-hidden="true"
                />
                <a
                  href="tel:+919833391905"
                  className="font-medium text-[#0A0A0A] transition-colors hover:text-[#1668B2]"
                >
                  +91 98333 91905
                </a>
              </li>

              <li className="flex items-center gap-2.5">
                <span
                  className="flex h-4 w-4 shrink-0 items-center justify-center text-[13px] leading-none text-[#1668B2]"
                  aria-hidden="true"
                >
                  ☎
                </span>
                <a
                  href="tel:02228065555"
                  className="font-medium text-[#0A0A0A] transition-colors hover:text-[#1668B2]"
                >
                  022 2806 5555
                </a>
              </li>

              <li className="flex items-center gap-2.5">
                <span
                  className="flex h-4 w-4 shrink-0 items-center justify-center text-[13px] leading-none text-[#1668B2]"
                  aria-hidden="true"
                >
                  ☎
                </span>
                <a
                  href="tel:02228619595"
                  className="font-medium text-[#0A0A0A] transition-colors hover:text-[#1668B2]"
                >
                  022-28619595
                </a>
              </li>

              <li className="flex items-center gap-2.5">
                <Mail
                  className="h-4 w-4 shrink-0 text-[#1668B2]"
                  aria-hidden="true"
                />
                <a
                  href={`mailto:${siteConfig.contactEmail}`}
                  className="break-all font-medium text-[#0A0A0A] transition-colors hover:text-[#1668B2]"
                >
                  {siteConfig.contactEmail}
                </a>
              </li>

              <li className="flex items-center gap-2.5">
                <Globe
                  className="h-4 w-4 shrink-0 text-[#1668B2]"
                  aria-hidden="true"
                />
                <a
                  href={siteConfig.websiteUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-[#0A0A0A] transition-colors hover:text-[#1668B2]"
                >
                  {siteConfig.websiteLabel}
                </a>
              </li>
            </ul>
          </div>

          {/* Column 5: Follow Us */}
          <div>
            <h3 className="font-display text-lg font-bold text-[#0E4D8A]">
              Follow Us
            </h3>
            <div className="mt-1.5 h-[2.5px] w-10 rounded-full bg-[#1668B2]" />
            <div className="mt-5 grid w-fit grid-cols-3 gap-2.5">
              {socialChannels.map((channel) => {
                const url = siteConfig.socialLinks[channel.key];

                if (url) {
                  return (
                    <a
                      key={channel.key}
                      href={url}
                      target="_blank"
                      rel="noopener noreferrer"
                      title={channel.label}
                      aria-label={`Art Media Pvt Ltd on ${channel.label}`}
                      className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white text-[#1668B2] shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-[#1668B2] hover:bg-[#1668B2] hover:text-white hover:shadow-sm"
                    >
                      <SocialGlyph name={channel.key} />
                    </a>
                  );
                }

                return (
                  <button
                    key={channel.key}
                    type="button"
                    title={channel.label}
                    aria-label={`Art Media Pvt Ltd on ${channel.label}`}
                    onClick={() => {
                      setSelectedSocialName(channel.label);
                      setModalType("social");
                    }}
                    className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white text-[#1668B2] shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-[#1668B2] hover:bg-[#1668B2] hover:text-white hover:shadow-sm"
                  >
                    <SocialGlyph name={channel.key} />
                  </button>
                );
              })}
              {siteConfig.whatsappNumber ? (
                <a
                  href={`https://wa.me/${siteConfig.whatsappNumber.replace(/\D/g, "")}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  title="WhatsApp"
                  aria-label="Chat with Art Media Pvt Ltd on WhatsApp"
                  className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white text-[#1668B2] shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-[#1668B2] hover:bg-[#1668B2] hover:text-white hover:shadow-sm"
                >
                  <svg
                    viewBox="0 0 24 24"
                    className="h-4 w-4 fill-current"
                    aria-hidden="true"
                  >
                    <path d="M20.52 3.48A11.86 11.86 0 0 0 12.06 0C5.49 0 .16 5.33.16 11.9c0 2.1.55 4.15 1.59 5.96L0 24l6.33-1.66a11.84 11.84 0 0 0 5.73 1.46h.01c6.57 0 11.9-5.33 11.9-11.9 0-3.18-1.24-6.17-3.45-8.42ZM12.07 21.8h-.01a9.86 9.86 0 0 1-5.03-1.38l-.36-.21-3.76.99 1-3.66-.24-.38a9.85 9.85 0 0 1-1.51-5.26c0-5.45 4.44-9.89 9.9-9.89 2.64 0 5.13 1.03 7 2.9a9.83 9.83 0 0 1 2.9 7c0 5.45-4.44 9.89-9.89 9.89Zm5.42-7.41c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.07 2.88 1.22 3.08.15.2 2.1 3.21 5.09 4.5.71.31 1.27.49 1.7.63.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.12-.27-.2-.57-.35Z" />
                  </svg>
                </a>
              ) : null}
            </div>
          </div>
        </div>
      </ScrollReveal>

      {/* Crisp blue rule & bottom legal bar */}
      <div className="relative z-10 border-t-2 border-[#1668B2] bg-white/95 backdrop-blur-xs">
        <div className="mx-auto flex max-w-[1440px] flex-col items-start justify-between gap-3 px-6 py-4 text-xs text-[#4B5563] sm:flex-row sm:items-center sm:px-8 lg:px-14">
          <p className="font-medium text-[#0A0A0A]">
            © {currentYear} {siteConfig.companyName}. All Rights Reserved.
          </p>
          <div className="flex flex-wrap items-center gap-3 font-medium">
            <a href="/privacy-policy" className="transition-colors hover:text-[#1668B2]">
              Privacy Policy
            </a>
            <span className="text-slate-300" aria-hidden="true">
              |
            </span>
            <a href="/cookies-policy" className="transition-colors hover:text-[#1668B2]">
              Cookies Policy
            </a>
            <span className="text-slate-300" aria-hidden="true">
              |
            </span>
            <button
              type="button"
              onClick={() => setModalType("terms")}
              className="transition-colors hover:text-[#1668B2]"
            >
              Terms of Use
            </button>
          </div>
        </div>
      </div>

      {/* Policy & Social Preview Modals */}
      <Modal
        open={modalType === "terms"}
        onClose={() => setModalType(null)}
        title="Terms of Use (Preview Summary)"
        subtitle={siteConfig.companyName}
      >
        <div className="space-y-4 text-sm leading-relaxed text-[#4B5563]">
          <p>
            All outdoor media site availabilities and package configurations
            are subject to formal booking confirmation and terms executed
            with {siteConfig.companyName}
          </p>
        </div>
      </Modal>

      <Modal
        open={modalType === "social"}
        onClose={() => setModalType(null)}
        title={`Art Media Pvt Ltd on ${selectedSocialName}`}
        subtitle="Official Social Channels"
      >
        <div className="space-y-4 text-sm leading-relaxed text-[#4B5563]">
          <p>
            The official {selectedSocialName} profile link can be attached via
            environment configuration once confirmed.
          </p>
          <p>
            For immediate campaign or media inquiries, reach our Mumbai desk at{" "}
            <a
              href={`mailto:${siteConfig.contactEmail}`}
              className="font-semibold text-[#1668B2] hover:underline"
            >
              {siteConfig.contactEmail}
            </a>{" "}
            or{" "}
            <a
              href={`tel:${siteConfig.contactPhone.replace(/[^\d+]/g, "")}`}
              className="font-semibold text-[#1668B2] hover:underline"
            >
              {siteConfig.contactPhone}
            </a>
            .
          </p>
        </div>
      </Modal>
    </footer>
  );
}
