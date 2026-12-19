/**
 * Content model for the Google Ads landing pages under /lp.
 * Each page is an ordered list of sections that mirrors the wireframe doc
 * ("Stay Willas_ Landing Page Wireframes.docx"). Values in [brackets] are
 * placeholders the business still has to confirm before going live.
 */

export type LpSlug = "villas-in-lonavala" | "villas-near-karjat" | "villas-in-igatpuri";

export type LpPhoto = { src: string; alt: string };

export type LpVilla = {
  id: string;
  /** Slug of the full villa page (/villa/[slug]), used for the popup's "more" link and lead notes. */
  slug: string;
  name: string;
  summary: string;
  sleeps: string;
  priceFrom: string;
  priceNote?: string;
  tags: string[];
  photos: LpPhoto[];
  /** Extra facts shown inside the villa popup. */
  details: string[];
  /** Google Maps pin for the villa (opens in a new tab; no embed). */
  mapUrl: string;
};

export type LpSelectorCard = {
  icon: string;
  label: string;
  result: string;
  /** Id of an LpVilla card or a section anchor (e.g. "group-stays") to scroll to. */
  target: string;
};

export type LpReview = {
  name: string;
  /** Optional: Google reviews don't show the reviewer's city. */
  city?: string;
  villa: string;
  text: string;
  photo?: string;
  segment?: string;
};

export type LpIconItem = { icon: string; text: string };

export type LpSection =
  | { type: "hero" }
  | { type: "selector"; heading: string; cards: LpSelectorCard[] }
  | { type: "villas"; heading: string; note: string }
  | { type: "offer"; title: string; lines: string[]; cta: string }
  | { type: "features"; id: string; heading: string; items: LpIconItem[]; cta?: string }
  | { type: "reviews"; heading: string; reviews: LpReview[] }
  | { type: "promo"; id: string; heading: string; lines: string[]; cta: string; /** Small label above the heading; defaults to the Lonavala/Karjat wording. */ eyebrow?: string; /** Optional photo for the photo + copy layout. */ photo?: LpPhoto }
  | { type: "steps"; heading: string; steps: string[] }
  | { type: "explore"; heading: string; driveTimes: string[]; /** Small print under the drive times. */ driveNote?: string; nearby: string[]; mapPins: { name: string; area: string; href: string }[] }
  | { type: "rules"; heading: string; rows: { rule: string; detail: string }[] }
  | { type: "faq"; heading: string; items: { q: string; a: string }[] }
  | { type: "finalCta"; heading: string };

export type LpGuestOption = string;

export type LpPageConfig = {
  slug: LpSlug;
  path: string;
  meta: { title: string; description: string };
  /** Short label used in lead notes and on the thank-you page. */
  leadLabel: string;
  /** Combined Google rating of this page's villas; without it the header shows no rating. */
  googleRating?: { value: string; count: string; /** Set when the rating covers one villa only. */ villa?: string };
  hero: {
    h1: string;
    subheading: string;
    photos: LpPhoto[];
    trustChips: string[];
  };
  form: {
    guestOptions: LpGuestOption[];
    /** Optional occasion chips (Karjat page only). */
    occasions?: string[];
    button: string;
  };
  villas: LpVilla[];
  sections: LpSection[];
  /** Builds the pre-filled WhatsApp message from the doc's templates. */
  whatsappTemplate: (ctx: { dates?: string; guests?: string; villa?: string; occasion?: string }) => string;
};
