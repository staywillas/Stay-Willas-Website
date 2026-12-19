import type { LeadAttribution } from "@/lib/angle-house-measurement";
import type { LpSlug } from "@/data/lp/types";

/**
 * Google Ads conversions for the /lp ad landing pages.
 * Each page gets its own conversion actions, per the wireframe doc. The labels
 * below are placeholders until the conversion actions are created in Google Ads.
 */
const ADS_ACCOUNT = "AW-18249597691";
const CONVERSION_LABELS: Record<LpSlug, { lead: string; whatsapp: string; call: string }> = {
  "villas-in-lonavala": { lead: "TODO_LONAVALA_LEAD", whatsapp: "TODO_LONAVALA_WHATSAPP", call: "TODO_LONAVALA_CALL" },
  "villas-near-karjat": { lead: "TODO_KARJAT_LEAD", whatsapp: "TODO_KARJAT_WHATSAPP", call: "TODO_KARJAT_CALL" },
  "villas-in-igatpuri": { lead: "TODO_IGATPURI_LEAD", whatsapp: "TODO_IGATPURI_WHATSAPP", call: "TODO_IGATPURI_CALL" },
};

type Gtag = (...args: unknown[]) => void;
type AnalyticsWindow = Window & { dataLayer?: IArguments[]; gtag?: Gtag };

function googleTag(...args: unknown[]) {
  if (typeof window === "undefined") return;
  const browser = window as AnalyticsWindow;
  browser.dataLayer ??= [];
  if (!browser.gtag) {
    browser.gtag = function () {
      // eslint-disable-next-line prefer-rest-params
      browser.dataLayer?.push(arguments);
    };
  }
  browser.gtag(...args);
}

function sendConversion(slug: LpSlug, kind: "lead" | "whatsapp" | "call", transactionId?: string) {
  const label = CONVERSION_LABELS[slug][kind];
  if (label.startsWith("TODO")) return;
  googleTag("event", "conversion", {
    send_to: `${ADS_ACCOUNT}/${label}`,
    ...(transactionId ? { transaction_id: transactionId } : {}),
  });
}

type Fbq = (...args: unknown[]) => void;

const PIXEL_RETRY_MS = 500;
const PIXEL_MAX_TRIES = 120;

/**
 * Sends a Meta Pixel standard event. The base code in app/layout.tsx is lazyOnload, so fbq may not
 * exist yet when a visitor clicks: wait for it (up to a minute), then give up quietly. Never create
 * window.fbq here, or the base code would see it and skip loading the pixel.
 */
function metaPixel(event: "Lead" | "Contact", params: Record<string, string>, eventId?: string, tries = 0) {
  if (typeof window === "undefined") return;
  const { fbq } = window as Window & { fbq?: Fbq };
  if (typeof fbq === "function") {
    if (eventId) fbq("track", event, params, { eventID: eventId });
    else fbq("track", event, params);
  } else if (tries < PIXEL_MAX_TRIES) {
    window.setTimeout(() => metaPixel(event, params, eventId, tries + 1), PIXEL_RETRY_MS);
  }
}

export function trackLpLead(slug: LpSlug, leadId: string) {
  googleTag("event", "generate_lead", { lp: slug, transaction_id: leadId });
  sendConversion(slug, "lead", leadId);
  metaPixel("Lead", { lp: slug }, leadId);
}

export function trackLpWhatsApp(slug: LpSlug, surface: string) {
  googleTag("event", "lp_whatsapp_click", { lp: slug, surface });
  sendConversion(slug, "whatsapp");
  metaPixel("Contact", { lp: slug, contact_method: "whatsapp", surface });
}

export function trackLpCall(slug: LpSlug, surface: string) {
  googleTag("event", "lp_call_click", { lp: slug, surface });
  sendConversion(slug, "call");
  metaPixel("Contact", { lp: slug, contact_method: "call", surface });
}

export function trackLpScrollDepth(slug: LpSlug, percent: 50 | 75) {
  googleTag("event", "lp_scroll_depth", { lp: slug, percent });
}

export function getLpAttribution(): LeadAttribution {
  const params = new URLSearchParams(window.location.search);
  return {
    utmSource: params.get("utm_source") || undefined,
    utmMedium: params.get("utm_medium") || undefined,
    utmCampaign: params.get("utm_campaign") || undefined,
    utmTerm: params.get("utm_term") || undefined,
    gclid: params.get("gclid") || undefined,
    gbraid: params.get("gbraid") || undefined,
    wbraid: params.get("wbraid") || undefined,
    landingPath: window.location.pathname,
  };
}
