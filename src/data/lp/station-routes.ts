import type { LpSlug } from "./types";

/*
 * "From the platform to the pool": station-to-villa routes for the /lp pages.
 *
 * Source: Google Maps, checked 2026-12-18.
 * - Road legs: fastest driving route, station -> villa.
 * - Train times: Google Maps transit, typical express/local timings.
 * Villa points:
 * - The Angle House and Canopy Crest: their own Google listings.
 *   Canopy Crest is 18.7101,73.3344, not the 18.7857,73.3444 in schema.ts.
 * - Willow Peak: plus code P9P9+5XW.
 * - Grand X: "Gold Valley Sector E, Tungarli".
 * - Blue Horizon: the Tattva Life society (19.0125,73.4620, Pinglas), not the villa gate. Checked 2026-12-19.
 * - Slatewood: left out until the client sends its pin (known only as "Khopoli").
 * - Nivaant: no Google listing, and the plot address does not resolve,
 *   so its legs are measured to Hatond village (18.6920,73.2559).
 *   Re-check them against the real gate pin before launch.
 * Road times change with traffic: keep the "~".
 */

export type StationLeg = {
  /** Road time from the station to the villa gate, e.g. "[X] min". */
  duration: string;
  /** Road distance from the station to the villa gate, e.g. "[X] km". */
  distance: string;
};

export type StationStop = {
  id: string;
  /** Sign-board name, without the word "station". */
  name: string;
  /** Indian Railways station code shown on the ticket. Verify before launch. */
  code: string;
  /** How long the train takes to reach this station. */
  trains: { from: string; duration: string }[];
};

export type StationVillaRoute = {
  /** Matches the villa card's element id on the page (used for the "See this villa" link). */
  villaId: string;
  name: string;
  /** Locality shown as the destination. */
  area: string;
  /** One leg per station id in `stations`. */
  legs: Record<string, StationLeg>;
};

export type StationRoutes = {
  /** False until the business confirms every time and distance on this page. */
  confirmed: boolean;
  eyebrow: string;
  heading: string;
  intro: string;
  stations: StationStop[];
  villas: StationVillaRoute[];
  /** How guests cover the last stretch. Confirm with the business. */
  modeNote: string;
  pickup: { title: string; text: string; cta: string };
};

/** A page without an entry (Igatpuri: the villa's position is unconfirmed) shows no station section. */
export const STATION_ROUTES: Partial<Record<LpSlug, StationRoutes>> = {
  "villas-in-lonavala": {
    confirmed: true,
    eyebrow: "Coming by train?",
    heading: "From the platform to the pool",
    intro: "Get off at Lonavala, or at Kamshet for The Angle House. This is the last stretch to each villa, by road.",
    stations: [
      {
        id: "lonavala",
        name: "Lonavala",
        code: "LNL",
        trains: [
          { from: "Mumbai", duration: "~2–2.5 hrs" },
          { from: "Pune", duration: "~1 hr" },
        ],
      },
      {
        id: "kamshet",
        name: "Kamshet",
        code: "KMST",
        trains: [
          { from: "Pune", duration: "~1 hr" },
          { from: "Mumbai", duration: "~3 hrs, change at Lonavala" },
        ],
      },
    ],
    villas: [
      {
        villaId: "the-angle-house",
        name: "The Angle House",
        area: "Kamshet",
        legs: {
          lonavala: { duration: "~35 min", distance: "20 km" },
          kamshet: { duration: "~11 min", distance: "2.5 km" },
        },
      },
      {
        villaId: "willow-peak",
        name: "Willow Peak Cottages",
        area: "Kurwande",
        legs: {
          lonavala: { duration: "~21 min", distance: "6.4 km" },
          kamshet: { duration: "~44 min", distance: "23 km" },
        },
      },
      {
        villaId: "grand-x",
        name: "Grand X",
        // Locality from src/data/property-editorial.ts ("Gold Valley Sector E, Tungarli, Lonavala").
        area: "Tungarli",
        legs: {
          lonavala: { duration: "~12 min", distance: "3.4 km" },
          kamshet: { duration: "~35 min", distance: "20 km" },
        },
      },
    ],
    modeNote: "By cab or your own car",
    pickup: {
      title: "Need help with the last stretch?",
      text: "Tell us your train and we will help you plan the last stretch to the villa.",
      cta: "WhatsApp us",
    },
  },
  "villas-near-karjat": {
    confirmed: true,
    eyebrow: "Coming by train?",
    heading: "From the platform to the pool",
    intro: "Karjat is the closer stop for Blue Horizon, Khopoli for Canopy Crest and Nivaant. Pick yours to see the last stretch by road.",
    stations: [
      {
        id: "karjat",
        name: "Karjat",
        code: "KJT",
        trains: [{ from: "Mumbai", duration: "~2 hrs" }],
      },
      {
        id: "khopoli",
        name: "Khopoli",
        code: "KP",
        trains: [{ from: "Mumbai", duration: "~2.5 hrs" }],
      },
    ],
    villas: [
      {
        villaId: "blue-horizon",
        name: "Blue Horizon",
        area: "Karjat",
        legs: {
          karjat: { duration: "~50 min", distance: "21 km" },
          khopoli: { duration: "~90 min", distance: "41 km" },
        },
      },
      {
        villaId: "canopy-crest",
        name: "Canopy Crest",
        area: "Khopoli",
        legs: {
          karjat: { duration: "~70 min", distance: "39 km" },
          khopoli: { duration: "~50 min", distance: "24 km" },
        },
      },
      {
        villaId: "nivaant",
        name: "Nivaant",
        area: "Khopoli",
        legs: {
          // Approximate: measured to Hatond village, see note at top.
          karjat: { duration: "~70 min", distance: "42 km" },
          khopoli: { duration: "~50 min", distance: "26 km" },
        },
      },
    ],
    modeNote: "By cab or your own car",
    pickup: {
      title: "Need help with the last stretch?",
      text: "Tell us your train and we will help you plan the last stretch to the villa.",
      cta: "WhatsApp us",
    },
  },
};
