"use client";

import { useEffect } from "react";
import Cal, { getCalApi } from "@calcom/embed-react";

export function CalScheduler({ calLink }: { calLink: string }) {
  useEffect(() => {
    (async function () {
      const cal = await getCalApi({ namespace: "campaign-consultation" });
      cal("ui", {
        theme: "light",
        cssVarsPerTheme: {
          light: { "cal-brand": "#1469b3" },
          dark: { "cal-brand": "#38BDF8" },
        },
        hideEventTypeDetails: false,
        layout: "month_view",
      });
    })().catch(() => {
      // The direct booking link remains available if the embed script fails.
    });
  }, []);

  return (
    <div className="mt-5 w-full">
      <Cal
        namespace="campaign-consultation"
        calLink={calLink}
        style={{ width: "100%", height: "100%", overflow: "scroll" }}
        config={{
          layout: "month_view",
          useSlotsViewOnSmallScreen: "true",
          theme: "light",
        }}
      />
    </div>
  );
}
