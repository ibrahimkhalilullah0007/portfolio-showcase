// Analytics loader. Google Tag Manager is the single container route.
// Google Analytics 4 and the Meta Pixel are configured as tags inside the
// GTM container, so this file only loads GTM itself, plus Microsoft Clarity
// directly. Every script loads only when its ID is set in the environment
// and the visitor has accepted measurement cookies. No ID is hardcoded.
// See ANALYTICS-SETUP.md in the repository root for where each ID goes.

type DataLayerEvent = Record<string, unknown>;

declare global {
  interface Window {
    dataLayer?: DataLayerEvent[];
    clarity?: (...args: unknown[]) => void;
  }
}

const GTM_ID = import.meta.env.VITE_GTM_ID as string | undefined;
const GA_ID = import.meta.env.VITE_GA_ID as string | undefined;
const META_PIXEL_ID = import.meta.env.VITE_META_PIXEL_ID as string | undefined;
const CLARITY_ID = import.meta.env.VITE_CLARITY_ID as string | undefined;

export const analyticsConfigured = Boolean(GTM_ID || CLARITY_ID);

const CONSENT_KEY = "measurement-consent";

export type ConsentState = "accepted" | "declined" | "unset";

export function readConsent(): ConsentState {
  try {
    const value = window.localStorage.getItem(CONSENT_KEY);
    if (value === "accepted" || value === "declined") return value;
  } catch {
    return "unset";
  }
  return "unset";
}

export function saveConsent(state: Exclude<ConsentState, "unset">) {
  try {
    window.localStorage.setItem(CONSENT_KEY, state);
  } catch {
    // Storage can be unavailable in private windows. Consent then lasts
    // for this page view only, which is the safe direction.
  }
}

export function analyticsDebugEnabled(): boolean {
  if (import.meta.env.DEV) return true;
  const params = new URLSearchParams(window.location.search);
  return params.get("debug") === "1" || params.get("analytics_debug") === "1";
}

declare global {
  interface Window {
    __analyticsEvents?: DataLayerEvent[];
  }
}

function pushEvent(event: DataLayerEvent) {
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push(event);
  if (analyticsDebugEnabled()) {
    window.__analyticsEvents = window.__analyticsEvents || [];
    window.__analyticsEvents.push(event);
    console.info("[analytics]", event.event, { ...event });
  }
}

let scriptsLoaded = false;

function loadScript(src: string) {
  const script = document.createElement("script");
  script.async = true;
  script.src = src;
  document.head.appendChild(script);
}

export function loadMeasurementScripts() {
  if (scriptsLoaded || readConsent() !== "accepted") return;
  scriptsLoaded = true;

  // Consent defaults are pushed before the container loads, so tags inside
  // GTM see an explicit granted state for measurement only. Advertising
  // storage stays denied until a future consent choice changes it.
  pushEvent({
    event: "consent_update",
    analytics_storage: "granted",
    ad_storage: "denied",
    ad_user_data: "denied",
    ad_personalization: "denied",
  });

  if (GTM_ID) {
    // Public identifiers are shared with the container so GTM variables can
    // read them. They are not secrets and carry no personal data.
    pushEvent({
      event: "analytics_config",
      ga_measurement_id: GA_ID || "",
      meta_pixel_id: META_PIXEL_ID || "",
    });
    loadScript("https://www.googletagmanager.com/gtm.js?id=" + encodeURIComponent(GTM_ID));
  }

  if (CLARITY_ID) {
    window.clarity =
      window.clarity ||
      function clarityStub(...args: unknown[]) {
        const queue = (window.clarity as unknown as { q?: unknown[] }).q || [];
        queue.push(args);
        (window.clarity as unknown as { q?: unknown[] }).q = queue;
      };
    loadScript("https://www.clarity.ms/tag/" + encodeURIComponent(CLARITY_ID));
  }
}

export type FunnelEvent = "page_view" | "view_content" | "form_start" | "form_step" | "generate_lead" | "contact_click";

export function track(event: FunnelEvent, params: DataLayerEvent = {}) {
  // Events are always pushed to the dataLayer, even before consent, so the
  // funnel shape is testable in GTM preview. Tags inside GTM must still
  // respect the consent state before sending anything to GA4 or Meta.
  pushEvent({
    event,
    page_path: window.location.pathname,
    page_title: document.title,
    ...params,
  });
  if (window.clarity && readConsent() === "accepted") {
    window.clarity("event", event);
    if (typeof params.segment === "string") {
      window.clarity("set", "segment", params.segment);
    }
  }
}

export function trackContactClick(channel: string, segment = "general") {
  track("contact_click", { channel, segment });
}

// Attribution capture. UTM parameters and ad click IDs are read on landing,
// stored for the session, and attached to funnel events and the lead
// submission, so segment, campaign and keyword reporting works in GA4,
// Google Ads and Meta once the container IDs are pasted in.

export type Attribution = {
  utm_source: string;
  utm_medium: string;
  utm_campaign: string;
  utm_term: string;
  utm_content: string;
  gclid: string;
  fbclid: string;
  msclkid: string;
  landing_page: string;
  referrer: string;
  device_type: string;
};

const ATTRIBUTION_KEY = "lead-attribution";
const ATTRIBUTION_FIELDS = [
  "utm_source",
  "utm_medium",
  "utm_campaign",
  "utm_term",
  "utm_content",
  "gclid",
  "fbclid",
  "msclkid",
] as const;

export function captureAttribution(): Attribution {
  const params = new URLSearchParams(window.location.search);
  let stored: Partial<Attribution>;
  try {
    stored = JSON.parse(window.sessionStorage.getItem(ATTRIBUTION_KEY) || "{}") as Partial<Attribution>;
  } catch {
    stored = {};
  }
  const next: Attribution = {
    utm_source: "",
    utm_medium: "",
    utm_campaign: "",
    utm_term: "",
    utm_content: "",
    gclid: "",
    fbclid: "",
    msclkid: "",
    landing_page: stored.landing_page || window.location.pathname,
    referrer: stored.referrer || document.referrer || "",
    device_type: /Mobi|Android|iPhone|iPad/i.test(navigator.userAgent) ? "mobile" : "desktop",
  };
  for (const field of ATTRIBUTION_FIELDS) {
    next[field] = params.get(field) || stored[field] || "";
  }
  try {
    window.sessionStorage.setItem(ATTRIBUTION_KEY, JSON.stringify(next));
  } catch {
    // Session storage can be unavailable. Attribution then travels only
    // through the current page, which still covers the ad landing click.
  }
  return next;
}

export function attributionParams(): Record<string, string> {
  const attribution = captureAttribution();
  const clean: Record<string, string> = {};
  for (const [key, value] of Object.entries(attribution)) {
    if (value) clean[key] = value;
  }
  return clean;
}

// Conversion guard. A lead event fires once per submitted enquiry, never on
// page load, never after failed validation, and never twice on refresh or
// double submit. The key is stored for the session after first success.
export function trackLeadOnce(params: DataLayerEvent): boolean {
  const key = "lead-event-fired:" + String(params.segment || "") + ":" + String(params.method || "");
  try {
    if (window.sessionStorage.getItem(key)) {
      if (analyticsDebugEnabled()) console.info("[analytics] duplicate generate_lead blocked", { ...params });
      return false;
    }
    window.sessionStorage.setItem(key, "1");
  } catch {
    // Storage unavailable. The form level guard still prevents double submit.
  }
  track("generate_lead", params);
  return true;
}

// Lead identity. A unique Lead ID and an ISO timestamp with timezone are
// generated at submission. The Lead ID doubles as the Meta Pixel event_id
// for deduplication between browser and any future server events, and as
// the Clarity custom user ID so the session recording can be found again.
export function generateLeadId(): string {
  const random =
    typeof crypto !== "undefined" && "randomUUID" in crypto
      ? crypto.randomUUID().slice(0, 8)
      : Math.random().toString(36).slice(2, 10);
  return "lead_" + Date.now().toString(36) + "_" + random;
}

export function submissionTimestamp(): string {
  const now = new Date();
  const offsetMinutes = -now.getTimezoneOffset();
  const sign = offsetMinutes >= 0 ? "+" : "-";
  const pad = (value: number) => String(Math.abs(value)).padStart(2, "0");
  const offset = sign + pad(Math.floor(Math.abs(offsetMinutes) / 60)) + ":" + pad(Math.abs(offsetMinutes) % 60);
  return now.toISOString().replace("Z", offset);
}

export function identifyLeadInClarity(leadId: string, tags: Record<string, string>) {
  if (!window.clarity || readConsent() !== "accepted") return;
  window.clarity("identify", leadId);
  for (const [key, value] of Object.entries(tags)) {
    if (value) window.clarity("set", key, value);
  }
}
