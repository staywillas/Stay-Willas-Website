import type { LeadAttribution } from "@/lib/angle-house-measurement";
import type { LpSlug } from "@/data/lp/types";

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
  metaPixel("Lead", { lp: slug }, leadId);
}

/**
 * Resolves once the lead events have had time to leave, so the page can be unloaded: waits for the Google tag and
 * the Meta Pixel to be loaded (1.5 s at most; a visitor blocking them shouldn't wait longer), then 300 ms to send.
 */
export async function lpLeadSent() {
  const pause = (ms: number) => new Promise<void>((resolve) => window.setTimeout(resolve, ms));
  const browser = window as Window & { google_tag_manager?: unknown; fbq?: Fbq & { callMethod?: unknown } };
  for (let waited = 0; waited < 1500 && !(browser.google_tag_manager && browser.fbq?.callMethod); waited += 100) {
    await pause(100);
  }
  await pause(300);
}

export function trackLpWhatsApp(slug: LpSlug, surface: string) {
  googleTag("event", "lp_whatsapp_click", { lp: slug, surface });
  metaPixel("Contact", { lp: slug, contact_method: "whatsapp", surface });
}

export function trackLpCall(slug: LpSlug, surface: string) {
  googleTag("event", "lp_call_click", { lp: slug, surface });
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
