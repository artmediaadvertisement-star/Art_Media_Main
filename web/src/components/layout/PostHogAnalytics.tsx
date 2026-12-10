"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { ANALYTICS_CONSENT_EVENT, hasAnalyticsConsent } from "@/services/analyticsConsent";

type Client = (typeof import("posthog-js"))["default"];

const token = process.env.NEXT_PUBLIC_POSTHOG_PROJECT_TOKEN;
const host = process.env.NEXT_PUBLIC_POSTHOG_HOST;
let client: Client | undefined;
let loading: Promise<Client> | undefined;
let warned = false;

const allowedProperties = new Set([
  "distinct_id", "$device_id", "$session_id", "$window_id", "$process_person_profile",
  "$host", "$pathname", "$browser", "$browser_version", "$device_type", "$os",
  "$sdk", "$lib", "$lib_version", "$duration", "$insert_id", "token",
]);

function loadClient() {
  loading ??= import("posthog-js").then(({ default: sdk }) => {
    if (!hasAnalyticsConsent()) return sdk;
    sdk.init(token!, {
      api_host: host,
      defaults: "2026-08-30",
      request_batching: false,
      capture_pageview: false,
      capture_pageleave: true,
      autocapture: false,
      capture_dead_clicks: false,
      capture_heatmaps: false,
      capture_performance: false,
      disable_session_recording: true,
      disable_surveys: true,
      advanced_disable_flags: true,
      disable_external_dependency_loading: true,
      person_profiles: "never",
      persistence: "localStorage",
      cross_subdomain_cookie: false,
      before_send: (event) => {
        if (!event || !hasAnalyticsConsent() || !["$pageview", "$pageleave"].includes(event.event)) return null;
        const properties = event.properties ?? {};
        const clean = Object.fromEntries(Object.entries(properties).filter(([key]) => allowedProperties.has(key)));
        const page = properties.$current_url;
        if (typeof page === "string") {
          const url = URL.parse(page);
          if (url?.origin === window.location.origin) clean.$current_url = url.origin + url.pathname;
        }
        const referrer = typeof properties.$referrer === "string" ? URL.parse(properties.$referrer) : null;
        if (referrer?.protocol === "https:" || referrer?.protocol === "http:") clean.$referrer = referrer.origin;
        return { ...event, properties: clean };
      },
    });
    client = sdk;
    return sdk;
  }).finally(() => { loading = undefined; });
  return loading;
}

export function PostHogAnalytics() {
  const path = usePathname();
  const last = useRef<string | null>(null);

  useEffect(() => {
    let disposed = false;

    async function sync() {
      if (!hasAnalyticsConsent()) {
        last.current = null;
        if (client && !client.has_opted_out_capturing()) client.opt_out_capturing();
        return;
      }
      if (!token || !host) {
        if (process.env.NODE_ENV === "development" && !warned) {
          warned = true;
          const variable = !token ? "NEXT_PUBLIC_POSTHOG_PROJECT_TOKEN" : "NEXT_PUBLIC_POSTHOG_HOST";
          console.warn(variable + " variable required by PostHog is missing or un-configured, this causes events to be silently missed. This error stops appearing once " + variable + " is configured");
        }
        return;
      }
      try {
        const sdk = client ?? await loadClient();
        if (disposed || !client || !hasAnalyticsConsent() || !path || last.current === path) return;
        if (sdk.has_opted_out_capturing()) sdk.opt_in_capturing();
        last.current = path;
        sdk.capture("$pageview", { $current_url: window.location.origin + path, $pathname: path });
      } catch {
        // Analytics must never interfere with navigation.
      }
    }

    void sync();
    const changed = () => { void sync(); };
    window.addEventListener(ANALYTICS_CONSENT_EVENT, changed);
    window.addEventListener("storage", changed);
    return () => {
      disposed = true;
      window.removeEventListener(ANALYTICS_CONSENT_EVENT, changed);
      window.removeEventListener("storage", changed);
    };
  }, [path]);

  return null;
}
