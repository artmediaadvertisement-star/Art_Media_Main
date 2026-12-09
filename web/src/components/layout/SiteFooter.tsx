"use client";

import { useState } from "react";
import Image from "next/image";
import {
  Calendar,
  CalendarCheck2,
  ChevronRight,
  Globe,
  Layers,
  Mail,
  MapPin,
  Monitor,
  Phone,
  Presentation,
} from "lucide-react";
import { siteConfig } from "@/data/site";
import { Modal } from "@/components/ui/Modal";
import type { SocialLinks, SolutionVerticalId } from "@/types/site";

type FooterModalType = "privacy" | "cookies" | "terms" | "social" | null;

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
  }
}

const footerServices: {
  label: string;
  verticalId: SolutionVerticalId;
  icon: typeof Presentation;
}[] = [
  {
    label: "Outdoor Advertising (OOH)",
    verticalId: "outdoor-advertising",
    icon: Presentation,
  },
  {
    label: "Indoor Advertising",
    verticalId: "indoor-advertising",
    icon: Layers,
  },
  {
    label: "Digital Marketing",
    verticalId: "digital-marketing",
    icon: Monitor,
  },
  {
    label: "Events & Entertainment",
    verticalId: "events-entertainment",
    icon: CalendarCheck2,
  },
];

const quickLinks = [
  { label: "Home", href: "#top" },
  { label: "About Us", href: "#about" },
  { label: "Our Services", href: "#solutions" },
  { label: "Projects", href: "#media-formats" },
  { label: "Awards & CSR", href: "#corporate-pillars" },
  { label: "Contact Us", href: "#contact" },
];

const socialChannels: { key: keyof SocialLinks; label: string }[] = [
  { key: "linkedin", label: "LinkedIn" },
  { key: "instagram", label: "Instagram" },
  { key: "facebook", label: "Facebook" },
  { key: "youtube", label: "YouTube" },
];

export function SiteFooter({ onSelectVertical }: SiteFooterProps) {
  const [modalType, setModalType] = useState<FooterModalType>(null);
  const [selectedSocialName, setSelectedSocialName] = useState<string>("");
  const currentYear = new Date().getFullYear();

  return (
    <footer
      id="footer"
      className="relative flex min-h-[100svh] flex-col justify-between overflow-hidden bg-white text-[#0A0A0A]"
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
          className="object-cover object-bottom"
        />
        <div className="absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-white via-white/80 to-transparent" />
      </div>

      {/* Main 5-column footer grid centered above the skyline */}
      <div className="relative z-10 mx-auto flex w-full max-w-[1440px] flex-1 flex-col justify-center px-6 pb-40 pt-10 sm:px-8 sm:pb-48 lg:px-14 lg:pb-56 lg:pt-12">
        <div className="grid gap-9 sm:grid-cols-2 lg:grid-cols-[1.2fr_1fr_0.8fr_1.15fr_0.9fr] lg:gap-8">
          {/* Column 1: Brand Identity */}
          <div className="space-y-4">
            <div className="flex flex-col items-start sm:items-center sm:text-center lg:items-center">
              <Image
                src={siteConfig.logoColorSrc}
                alt={siteConfig.companyName}
                width={220}
                height={114}
                className="h-16 w-auto object-contain sm:h-[72px]"
              />
              <div className="mt-2.5 flex w-full max-w-[230px] items-center gap-2.5 text-[11px] font-semibold tracking-wider text-[#4B5563]">
                <span className="h-px flex-1 bg-slate-300" aria-hidden="true" />
                <span>Since {siteConfig.establishedYear}</span>
                <span className="h-px flex-1 bg-slate-300" aria-hidden="true" />
              </div>
            </div>

            <p className="text-[13.5px] leading-relaxed text-[#4B5563]">
              A Mumbai-based media-owner company and 360° advertising agency,
              delivering high-impact brand visibility through Out-of-Home, Indoor,
              Digital and Events &amp; Entertainment.
            </p>

            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-1 text-xs font-semibold text-[#0A0A0A]">
              <span className="inline-flex items-center gap-1.5">
                <Calendar className="h-4 w-4 text-[#1668B2]" aria-hidden="true" />
                <span>
                  Est. <strong>{siteConfig.establishedYear}</strong>
                </span>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-4 w-4 text-[#1668B2]" aria-hidden="true" />
                <span>{siteConfig.city}</span>
              </span>
            </div>
          </div>

          {/* Column 2: Our Services */}
          <div>
            <h3 className="font-display text-lg font-bold text-[#0A0A0A]">
              Our Services
            </h3>
            <div className="mt-1.5 h-[2.5px] w-10 rounded-full bg-[#1668B2]" />
            <ul className="mt-5 space-y-3.5">
              {footerServices.map((service) => {
                const Icon = service.icon;
                return (
                  <li key={service.verticalId}>
                    <a
                      href="#solutions"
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
            <h3 className="font-display text-lg font-bold text-[#0A0A0A]">
              Quick Links
            </h3>
            <div className="mt-1.5 h-[2.5px] w-10 rounded-full bg-[#1668B2]" />
            <ul className="mt-4 divide-y divide-slate-200/90">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="group flex items-center justify-between py-2.5 text-[13.5px] font-medium text-[#0A0A0A] transition-colors hover:text-[#1668B2]"
                  >
                    <span>{link.label}</span>
                    <ChevronRight
                      className="h-3.5 w-3.5 text-[#4B5563] transition-transform group-hover:translate-x-0.5 group-hover:text-[#1668B2]"
                      aria-hidden="true"
                    />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Contact Us */}
          <div>
            <h3 className="font-display text-lg font-bold text-[#0A0A0A]">
              Contact Us
            </h3>
            <div className="mt-1.5 h-[2.5px] w-10 rounded-full bg-[#1668B2]" />
            <ul className="mt-5 space-y-3.5 text-[13px] leading-snug text-[#0A0A0A]">
              <li className="flex items-start gap-2.5">
                <MapPin
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#1668B2]"
                  aria-hidden="true"
                />
                <span className="text-[#4B5563]">
                  <strong className="block font-semibold text-[#0A0A0A]">
                    {siteConfig.companyName}
                  </strong>
                  {siteConfig.officeAddressLine1}
                  <br />
                  {siteConfig.officeAddressLine2}
                  <br />
                  {siteConfig.officeAddressLine3}
                </span>
              </li>

              <li className="flex items-center gap-2.5">
                <Phone
                  className="h-4 w-4 shrink-0 text-[#1668B2]"
                  aria-hidden="true"
                />
                <a
                  href={`tel:${siteConfig.contactPhone.replace(/[^\d+]/g, "")}`}
                  className="font-medium text-[#0A0A0A] transition-colors hover:text-[#1668B2]"
                >
                  {siteConfig.contactPhone}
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
            <h3 className="font-display text-lg font-bold text-[#0A0A0A]">
              Follow Us
            </h3>
            <div className="mt-1.5 h-[2.5px] w-10 rounded-full bg-[#1668B2]" />
            <div className="mt-5 flex items-center gap-2.5">
              {socialChannels.map((channel) => {
                const url = siteConfig.socialLinks[channel.key];

                if (url) {
                  return (
                    <a
                      key={channel.key}
                      href={url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Art Media on ${channel.label}`}
                      className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#1668B2]/35 bg-white/85 text-[#1668B2] shadow-xs transition-all hover:border-[#1668B2] hover:bg-[#1668B2] hover:text-white"
                    >
                      <SocialGlyph name={channel.key} />
                    </a>
                  );
                }

                return (
                  <button
                    key={channel.key}
                    type="button"
                    aria-label={`Art Media on ${channel.label}`}
                    onClick={() => {
                      setSelectedSocialName(channel.label);
                      setModalType("social");
                    }}
                    className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#1668B2]/35 bg-white/85 text-[#1668B2] shadow-xs transition-all hover:border-[#1668B2] hover:bg-[#1668B2] hover:text-white"
                  >
                    <SocialGlyph name={channel.key} />
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Crisp blue rule & bottom legal bar */}
      <div className="relative z-10 border-t-2 border-[#1668B2] bg-white/95 backdrop-blur-xs">
        <div className="mx-auto flex max-w-[1440px] flex-col items-start justify-between gap-3 px-6 py-4 text-xs text-[#4B5563] sm:flex-row sm:items-center sm:px-8 lg:px-14">
          <p className="font-medium text-[#0A0A0A]">
            © {currentYear} {siteConfig.companyName}. All Rights Reserved.
          </p>
          <div className="flex flex-wrap items-center gap-3 font-medium">
            <button
              type="button"
              onClick={() => setModalType("privacy")}
              className="transition-colors hover:text-[#1668B2]"
            >
              Privacy Policy
            </button>
            <span className="text-slate-300" aria-hidden="true">
              |
            </span>
            <button
              type="button"
              onClick={() => setModalType("cookies")}
              className="transition-colors hover:text-[#1668B2]"
            >
              Cookies Policy
            </button>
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
        open={modalType === "privacy"}
        onClose={() => setModalType(null)}
        title="Privacy Policy (Preview Summary)"
        subtitle={siteConfig.companyName}
      >
        <div className="space-y-4 text-sm leading-relaxed text-[#4B5563]">
          <p>
            {siteConfig.companyName} respects client and visitor privacy. Information
            submitted via campaign inquiry forms (contact name, company, email, phone
            number, and campaign requirements) is used solely to respond to
            advertising and partnership inquiries.
          </p>
          <p>
            The dedicated full Privacy Policy route (<code>/privacy-policy</code>) will
            be finalized in Phase 8 alongside approved legal governance text.
          </p>
        </div>
      </Modal>

      <Modal
        open={modalType === "cookies"}
        onClose={() => setModalType(null)}
        title="Cookies Policy (Preview Summary)"
        subtitle={siteConfig.companyName}
      >
        <div className="space-y-4 text-sm leading-relaxed text-[#4B5563]">
          <p>
            This website uses essential browser storage solely to remember your cookie
            consent preference and maintain responsive interface state. No third-party
            advertising trackers are enabled without explicit consent.
          </p>
          <p>
            The dedicated Cookies Policy route (<code>/cookies-policy</code>) will be
            published in Phase 8 with full cookie category details.
          </p>
        </div>
      </Modal>

      <Modal
        open={modalType === "terms"}
        onClose={() => setModalType(null)}
        title="Terms of Use (Preview Summary)"
        subtitle={siteConfig.companyName}
      >
        <div className="space-y-4 text-sm leading-relaxed text-[#4B5563]">
          <p>
            All outdoor media site availabilities, package configurations, and barter
            proposals are subject to formal booking confirmation and terms executed
            with {siteConfig.companyName}.
          </p>
        </div>
      </Modal>

      <Modal
        open={modalType === "social"}
        onClose={() => setModalType(null)}
        title={`Art Media on ${selectedSocialName}`}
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
