"use client";

import { useSyncExternalStore } from "react";
import { siteConfig } from "@/data/site";
import { usePathname } from "next/navigation";
import { Calendar, Cookie, Mail, MessageCircle, Phone } from "lucide-react";
import { FloatingButton, FloatingButtonItem } from "@/components/ui/floating-button";

import { ANALYTICS_CONSENT_KEY as COOKIE_STORAGE_KEY, ANALYTICS_CONSENT_EVENT as COOKIE_CHANGE_EVENT } from "@/services/analyticsConsent";

function subscribeCookieChoice(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener(COOKIE_CHANGE_EVENT, callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(COOKIE_CHANGE_EVENT, callback);
  };
}

function getClientCookieChoice(): string {
  try{return window.localStorage.getItem(COOKIE_STORAGE_KEY) ?? "unknown";}catch{return "essential";}
}

function getServerCookieChoice(): string {
  return "accepted";
}

export function FloatingActions() {
  const pathname = usePathname();
  const showWhatsApp = pathname !== "/contact" && !pathname.startsWith("/careers");

  const cookieStatus = useSyncExternalStore(
    subscribeCookieChoice,
    getClientCookieChoice,
    getServerCookieChoice
  );

  const handleCookieChoice = (choice: "accepted" | "essential") => {
    window.localStorage.setItem(COOKIE_STORAGE_KEY, choice);
    window.dispatchEvent(new Event(COOKIE_CHANGE_EVENT));
  };

  return (
    <>
      {/* Cookie Consent Banner */}
      {cookieStatus === "unknown" ? (
        <aside
          aria-label="Cookie consent"
          className="responsive-cookie-banner fixed bottom-4 left-4 right-4 z-40 max-w-md rounded-2xl border border-slate-200 bg-white p-4 shadow-xl sm:bottom-6 sm:left-6 sm:right-auto"
        >
          <div className="flex items-start gap-3">
            <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#EEF5FC] text-[#1668B2]">
              <Cookie className="h-4 w-4" aria-hidden="true" />
            </span>
            <div className="space-y-3">
              <div>
                <h2 className="font-display text-sm font-bold text-[#0E4D8A]">
                  Cookie Preferences
                </h2>
                <p className="mt-1 text-xs leading-relaxed text-[#4B5563]">
                  Optional analytics, including PostHog, help us understand which pages visitors use.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => handleCookieChoice("accepted")}
                  className="rounded-full bg-[#1668B2] px-3.5 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-[#10518C]"
                >
                  Accept All
                </button>
                <button
                  type="button"
                  onClick={() => handleCookieChoice("essential")}
                  className="rounded-full border border-slate-300 bg-white px-3.5 py-1.5 text-xs font-semibold text-[#0A0A0A] transition-colors hover:bg-[#F6F8FB]"
                >
                  Essential Only
                </button>
              </div>
            </div>
          </div>
        </aside>
      ) : null}

      {showWhatsApp && (
        <div data-cookie-pending={cookieStatus === "unknown"} className="responsive-quick-actions fixed bottom-20 right-5 z-40 sm:right-6">
          <FloatingButton
            triggerContent={
              <button
                type="button"
                aria-label="Open quick actions"
                className="flex items-center justify-center h-12 w-12 rounded-full bg-[#1469b3] text-white z-10 shadow-lg transition-colors hover:bg-[#10518C]"
              >
                <MessageCircle className="h-5 w-5" aria-hidden="true" />
              </button>
            }
          >
            {[
              {
                icon: (
                  <svg
                    className="h-5 w-5"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2zm5.79 14.07c-.24.68-1.41 1.3-1.95 1.38-.5.07-1.13.1-1.82-.12-.42-.13-.96-.31-1.65-.61-2.9-1.25-4.79-4.17-4.94-4.36-.14-.2-1.18-1.57-1.18-3 0-1.42.75-2.12 1.01-2.41.27-.29.58-.36.77-.36.19 0 .39 0 .56.01.18.01.42-.07.66.5.24.58.82 2.01.89 2.15.07.15.12.32.02.51-.1.2-.15.32-.29.49-.15.17-.31.38-.44.51-.15.15-.3.31-.13.6.17.29.76 1.25 1.63 2.03 1.12 1 2.06 1.31 2.35 1.46.29.15.46.12.63-.07.17-.2.73-.85.92-1.14.19-.29.39-.24.65-.15.27.1 1.69.8 1.98.94.29.15.48.22.55.34.07.12.07.7-.17 1.38z" />
                  </svg>
                ),
                bgColor: "bg-[#1469b3] hover:bg-[#10518C]",
                label: "WhatsApp",
                href: `https://wa.me/${(siteConfig.whatsappNumber ?? "").replace(/\D/g, "")}?text=${encodeURIComponent("Hi Art Media Pvt Ltd team, I would like to inquire about your advertising & media services.")}`,
                external: true,
              },
              {
                icon: <Calendar className="h-5 w-5" aria-hidden="true" />,
                bgColor: "bg-[#1469b3] hover:bg-[#10518C]",
                label: "Schedule a meeting",
                href: "/contact#book",
                external: false,
              },
              {
                icon: <Mail className="h-5 w-5" aria-hidden="true" />,
                bgColor: "bg-[#1469b3] hover:bg-[#10518C]",
                label: "Email",
                href: `mailto:${siteConfig.contactEmail}`,
                external: false,
              },
              {
                icon: <Phone className="h-5 w-5" aria-hidden="true" />,
                bgColor: "bg-[#1469b3] hover:bg-[#10518C]",
                label: "Call",
                href: `tel:${siteConfig.contactPhone.replace(/[^\d+]/g, "")}`,
                external: false,
              },
            ].map((item) => (
              <FloatingButtonItem key={item.label}>
                <a
                  href={item.href}
                  target={item.external ? "_blank" : undefined}
                  rel={item.external ? "noopener noreferrer" : undefined}
                  aria-label={item.label}
                  className={`h-12 w-12 rounded-full flex items-center justify-center text-white shadow-md transition-colors ${item.bgColor}`}
                >
                  {item.icon}
                </a>
              </FloatingButtonItem>
            ))}
          </FloatingButton>
        </div>
      )}
    </>
  );
}
