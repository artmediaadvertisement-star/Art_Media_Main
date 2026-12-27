import { ManagedNextImage as Image } from "@/components/media/ManagedMedia";
import Link from "next/link";
import {
  Calendar,
  Clock,
  ExternalLink,
  Mail,
  MapPin,
  Navigation,
  Phone,
} from "lucide-react";
import { IntakeForm } from "@/components/home/IntakeForm";
import { Booking } from "@/components/home/Booking";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { siteConfig as site } from "@/data/site";

export const metadata = {
  title: "Contact & campaign planning",
  alternates: { canonical: "/contact" },
};

const MAP_EMBED_URL =
  "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1120.0324997765858!2d72.85561721232034!3d19.22465149085207!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8bae00c9cda532ef%3A0xbea0b2f685281718!2sArt%20Media%20Advertising!5e0!3m2!1sen!2sin!4v1797179232441!5m2!1sen!2sin";

const MAP_DIRECTIONS_URL =
  "https://www.google.com/maps/dir/?api=1&destination=Art+Media+Advertising,+D-102,+Krishna+Nagari,+S.V.+Road,+Borivali+West,+Mumbai+400092";

function bookingOptions(setting: string) {
  const links = new Map<string, string>();
  for (const line of setting.split("\n")) {
    const [title, url, extra] = line.split("|").map(value => value.trim());
    if (
      !extra && title &&
      /^https:\/\/(?:www\.)?cal\.com\/(?:team\/)?[\w-]+\/[\w-]+\/?$/.test(url || "")
    ) {
      const normalized = url.replace(/\/$/, "");
      if (!links.has(normalized)) links.set(normalized, title);
    }
  }
  return Array.from(links, ([url, title]) => ({ title, url }));
}

export default async function Contact({ searchParams }: { searchParams: Promise<{ service?: string }> }) {
  const { service } = await searchParams;
  const links = bookingOptions(process.env.CAL_BOOKING_OPTIONS || "");
  const officePhone = site.contactPhone.replace(/[^+0-9]/g, "");

  return (
    <main className="editorial font-sans">
      <link rel="preconnect" href="https://www.google.com" />
      <link rel="preconnect" href="https://maps.google.com" />
      <link rel="preconnect" href="https://maps.gstatic.com" crossOrigin="anonymous" />
      <link rel="dns-prefetch" href="https://www.google.com" />
      <link rel="dns-prefetch" href="https://maps.gstatic.com" />

      <header className="responsive-inner-hero relative flex min-h-[420px] w-full items-center overflow-hidden border-b border-[#CDDFED] bg-[#EAF3FB] pt-24 pb-16 sm:min-h-[480px] lg:min-h-[560px]">
        <Image
          src="/media/contact-hero.webp"
          alt="Mumbai coastal skyline and outdoor billboard"
          fill
          priority
          sizes="100vw"
          className="object-cover object-right"
        />
        <div
          aria-hidden="true"
          className="responsive-light-scrim pointer-events-none absolute inset-0 bg-gradient-to-r from-[#EAF3FB]/92 via-[#EAF3FB]/55 to-transparent"
        />
        <div className="relative z-10 w-full px-4 py-8 text-center sm:px-10 sm:py-10 sm:text-left lg:px-16 xl:px-20">
          <h1 className="font-display text-[clamp(2.4rem,7vw,6rem)] font-extrabold leading-[1.03] tracking-[-0.045em] text-[#0A0A0A]">
            Plan a{" "}
            <span className="font-serif-accent font-normal italic text-[#1668B2]">
              campaign
            </span>
          </h1>
          <p className="font-sans mx-auto mt-4 max-w-[60ch] text-[clamp(0.95rem,1.8vw,1.3rem)] leading-relaxed text-[#385369] sm:mx-0 sm:mt-5">
            Tell us where you want to be seen, who you want to reach and when you want to go live.
          </p>
        </div>
      </header>

      <div className="page-body w-full px-4 sm:px-10 lg:px-16 xl:px-20">
        <section className="grid items-stretch gap-8 lg:grid-cols-12 lg:gap-12">
          <ScrollReveal className="flex min-w-0 w-full flex-col gap-5 sm:gap-6 lg:col-span-5">
            <div className="text-center lg:text-left">
              <h2 className="font-display font-bold tracking-tight text-[#0A0A0A]">
                Send a{" "}
                <span className="font-serif-accent font-normal italic text-[#1668B2]">
                  brief
                </span>
              </h2>
              <p className="mx-auto mt-2 max-w-lg text-sm leading-relaxed text-[#4B5563] lg:mx-0">
                Share your goals, target locations, and preferred launch window. Our
                planning team responds promptly with site availability and a
                tailored media plan.
              </p>
            </div>

            {/* Structured Contact Info Card */}
            <div className="divide-y divide-[#E6EEF5] overflow-hidden rounded-2xl border border-[#DCE6EF] bg-[#F8FAFC] shadow-[0_12px_32px_-22px_rgba(16,38,56,0.16)]">
              <div className="flex items-start gap-3.5 p-4 transition-colors hover:bg-white">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#D4E3F0] bg-white text-[#1668B2] shadow-sm">
                  <MapPin className="h-4.5 w-4.5" aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <div className="text-[11px] font-bold uppercase tracking-wider text-[#64748B]">
                    Office Address
                  </div>
                  <p className="mt-0.5 text-sm leading-relaxed text-[#0A0A0A]">
                    {site.officeAddress}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5 p-4 transition-colors hover:bg-white">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#D4E3F0] bg-white text-[#1668B2] shadow-sm">
                  <Phone className="h-4.5 w-4.5" aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <div className="text-[11px] font-bold uppercase tracking-wider text-[#64748B]">
                    Call Us
                  </div>
                  <div className="mt-0.5 flex flex-wrap items-center gap-x-2.5 gap-y-0.5 text-sm font-semibold text-[#0A0A0A]">
                    <a
                      href={`tel:${officePhone}`}
                      className="!no-underline !text-[#0A0A0A] transition-colors hover:!text-[#1668B2]"
                    >
                      {site.contactPhone}
                    </a>
                    <span className="text-[#CBDCE8]" aria-hidden="true">
                      |
                    </span>
                    <a
                      href="tel:02228619595"
                      className="!no-underline !text-[#4B5563] transition-colors hover:!text-[#1668B2]"
                    >
                      022-28619595
                    </a>
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-3.5 p-4 transition-colors hover:bg-white">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#D4E3F0] bg-white text-[#1668B2] shadow-sm">
                  <Mail className="h-4.5 w-4.5" aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <div className="text-[11px] font-bold uppercase tracking-wider text-[#64748B]">
                    Email
                  </div>
                  <a
                    href={`mailto:${site.contactEmail}`}
                    className="mt-0.5 inline-block text-sm font-semibold !text-[#1668B2] !no-underline transition-colors hover:!text-[#10518C]"
                  >
                    {site.contactEmail}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5 p-4 transition-colors hover:bg-white">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#D4E3F0] bg-white text-[#1668B2] shadow-sm">
                  <Clock className="h-4.5 w-4.5" aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <div className="text-[11px] font-bold uppercase tracking-wider text-[#64748B]">
                    Working Hours
                  </div>
                  <p className="mt-0.5 text-sm text-[#0A0A0A]">
                    Mon – Sat, 10:00 AM – 7:00 PM IST
                  </p>
                </div>
              </div>
            </div>

            {/* Quick Action Pills */}
            <div className="grid grid-cols-2 gap-2.5 sm:flex sm:flex-wrap">
              <a
                href={MAP_DIRECTIONS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="col-span-2 inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full bg-[#1668B2] px-4 py-2.5 text-xs font-bold !text-white !no-underline shadow-[0_8px_18px_-8px_rgba(22,104,178,0.65)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#10518C] sm:col-span-1"
              >
                <Navigation className="h-3.5 w-3.5" aria-hidden="true" />
                Get directions
                <ExternalLink className="h-3 w-3 opacity-80" aria-hidden="true" />
              </a>

              <a
                href="#book"
                className="inline-flex items-center justify-center gap-1.5 whitespace-nowrap rounded-full border border-[#DCE6EF] bg-white px-3 py-2.5 text-xs font-bold !text-[#102638] !no-underline transition-all duration-200 hover:-translate-y-0.5 hover:border-[#9CC0E0] hover:bg-[#EEF5FC] hover:!text-[#1668B2] sm:gap-2 sm:px-4"
              >
                <Calendar className="h-3.5 w-3.5 shrink-0 text-[#1668B2]" aria-hidden="true" />
                Arrange a meeting
              </a>

              {site.whatsappNumber && (
                <a
                  href={`https://wa.me/${site.whatsappNumber.replace(/\D/g, "")}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 whitespace-nowrap rounded-full border border-[#D1E7DC] bg-[#F2FBF6] px-3 py-2.5 text-xs font-bold !text-[#166534] !no-underline transition-all duration-200 hover:-translate-y-0.5 hover:border-[#86EFAC] hover:bg-[#E6F8EE] sm:gap-2 sm:px-4"
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    className="h-3.5 w-3.5 text-[#25D366]"
                    aria-hidden="true"
                  >
                    <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2zm0 18.15c-1.48 0-2.93-.4-4.2-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.26 8.26 0 0 1-1.26-4.38c0-4.54 3.7-8.24 8.25-8.24 4.54 0 8.24 3.7 8.24 8.24 0 4.54-3.7 8.24-8.24 8.24zm4.52-6.17c-.25-.12-1.47-.72-1.7-.8-.23-.09-.39-.13-.56.12-.17.25-.64.8-.79.97-.14.17-.29.19-.54.06-.25-.12-1.05-.39-2-1.23-.74-.66-1.24-1.47-1.38-1.72-.14-.25-.02-.38.11-.5.11-.11.25-.29.37-.43.12-.14.17-.25.25-.41.08-.17.04-.31-.02-.43-.06-.12-.56-1.35-.77-1.85-.2-.48-.41-.42-.56-.43h-.48c-.17 0-.43.06-.66.31-.23.25-.87.85-.87 2.07 0 1.22.89 2.4 1.01 2.57.12.17 1.75 2.67 4.24 3.74.59.26 1.05.41 1.41.52.59.19 1.13.16 1.56.1.48-.07 1.47-.6 1.67-1.18.21-.58.21-1.07.15-1.18-.06-.1-.23-.17-.48-.29z" />
                  </svg>
                  WhatsApp
                </a>
              )}
            </div>

            {/* Fast-Loading Embedded Map */}
            <div className="relative h-[300px] w-full min-w-0 overflow-hidden rounded-2xl border border-[#DCE6EF] bg-[#EEF5FC] shadow-[0_16px_40px_-24px_rgba(16,38,56,0.18)] lg:h-auto lg:min-h-[300px] lg:flex-1">
              <iframe
                title="Art Media Advertising office location"
                src={MAP_EMBED_URL}
                width="100%"
                height="100%"
                style={{ width: "100%", height: "100%" }}
                className="absolute inset-0 block h-full w-full border-0"
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </ScrollReveal>

          <ScrollReveal delay={0.08} className="flex min-w-0 w-full flex-col lg:col-span-7">
            <IntakeForm service={service} />
          </ScrollReveal>
        </section>

        <ScrollReveal className="mt-14 sm:mt-16 lg:mt-20">
          <Booking links={links} />
        </ScrollReveal>
      </div>
    </main>
  );
}
