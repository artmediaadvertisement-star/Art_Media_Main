"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import {siteConfig} from "@/data/site";
import { usePathname } from "next/navigation";
import { ArrowUp, Cookie } from "lucide-react";

const COOKIE_STORAGE_KEY = "artmedia_cookie_consent_v1";
const COOKIE_CHANGE_EVENT = "artmedia-cookie-consent-change";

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
  const [showBackToTop, setShowBackToTop] = useState(false);

  const cookieStatus = useSyncExternalStore(
    subscribeCookieChoice,
    getClientCookieChoice,
    getServerCookieChoice
  );

  useEffect(() => {
    const handleScroll = () => {
      setShowBackToTop(window.scrollY > 480);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleCookieChoice = (choice: "accepted" | "essential") => {
    window.localStorage.setItem(COOKIE_STORAGE_KEY, choice);
    window.dispatchEvent(new Event(COOKIE_CHANGE_EVENT));
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <>
      {/* Cookie Consent Banner */}
      {cookieStatus === "unknown" ? (
        <aside
          aria-label="Cookie consent"
          className="fixed bottom-4 left-4 right-4 z-40 max-w-md rounded-2xl border border-slate-200 bg-white p-4 shadow-xl sm:bottom-6 sm:left-6 sm:right-auto"
        >
          <div className="flex items-start gap-3">
            <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#EEF5FC] text-[#1668B2]">
              <Cookie className="h-4 w-4" aria-hidden="true" />
            </span>
            <div className="space-y-3">
              <div>
                <h2 className="font-display text-sm font-bold text-[#0A0A0A]">
                  Cookie Preferences
                </h2>
                <p className="mt-1 text-xs leading-relaxed text-[#4B5563]">
                  We remember your choice in this browser. Allow optional analytics to help us understand which pages visitors use.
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

      {showWhatsApp && siteConfig.whatsappNumber && <a className="fixed bottom-20 right-5 z-40 rounded-full bg-green-800 px-4 py-3 text-sm font-bold text-white" href={"https://wa.me/"+siteConfig.whatsappNumber.replace(/\D/g,"")}>WhatsApp</a>}
      {showBackToTop ? (
        <div className="fixed bottom-5 right-5 z-40 sm:bottom-6 sm:right-6">
          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Back to top"
            className="flex h-11 w-11 items-center justify-center rounded-full border border-slate-200 bg-white text-[#0A0A0A] shadow-lg transition-all hover:-translate-y-0.5 hover:border-[#1668B2] hover:text-[#1668B2]"
          >
            <ArrowUp className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      ) : null}
    </>
  );
}
