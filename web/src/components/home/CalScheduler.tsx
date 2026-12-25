"use client";

import { useEffect, useState } from "react";
import Cal, { getCalApi } from "@calcom/embed-react";

export function CalScheduler({ calLink }: { calLink: string }) {
  const [{ ready, isMobile }, setViewport] = useState({
    ready: false,
    isMobile: false,
  });

  useEffect(() => {
    const media = window.matchMedia("(max-width: 767px)");
    const updateViewport = () =>
      setViewport({ ready: true, isMobile: media.matches });
    updateViewport();
    media.addEventListener("change", updateViewport);
    return () => media.removeEventListener("change", updateViewport);
  }, []);

  useEffect(() => {
    if (!ready) return;
    (async function () {
      const cal = await getCalApi({ namespace: "campaign-consultation" });
      cal("ui", {
        theme: "light",
        cssVarsPerTheme: {
          light: { "cal-brand": "#1469b3" },
          dark: { "cal-brand": "#38BDF8" },
        },
        hideEventTypeDetails: isMobile,
        layout: "month_view",
      });
    })().catch(() => {
      // The direct booking link remains available if the embed script fails.
    });
  }, [ready, isMobile]);

  if (!ready) {
    return (
      <div
        aria-hidden="true"
        className="min-h-[480px] w-full animate-pulse rounded-xl bg-[#F8FAFC] sm:min-h-[620px]"
      />
    );
  }

  return (
    <div className="w-full min-w-0">
      <Cal
        namespace="campaign-consultation"
        calLink={calLink}
        style={{
          width: "100%",
          minHeight: isMobile ? "480px" : "620px",
          overflow: "visible",
        }}
        config={{
          layout: "month_view",
          useSlotsViewOnSmallScreen: "true",
          theme: "light",
        }}
      />
    </div>
  );
}
