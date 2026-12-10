export const ANALYTICS_CONSENT_KEY = "artmedia_cookie_consent_v2";
export const ANALYTICS_CONSENT_EVENT = "artmedia-cookie-consent-change";

export function hasAnalyticsConsent() {
  try {
    return window.localStorage.getItem(ANALYTICS_CONSENT_KEY) === "accepted";
  } catch {
    return false;
  }
}
