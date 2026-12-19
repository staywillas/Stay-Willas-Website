import { villasInIgatpuri } from "./villas-in-igatpuri";
import { villasInLonavala } from "./villas-in-lonavala";
import { villasNearKarjat } from "./villas-near-karjat";
import type { LpPageConfig, LpSlug } from "./types";

export const LP_PAGES: Record<LpSlug, LpPageConfig> = {
  "villas-in-lonavala": villasInLonavala,
  "villas-near-karjat": villasNearKarjat,
  "villas-in-igatpuri": villasInIgatpuri,
};

export function getLpPage(slug: string | null | undefined): LpPageConfig | undefined {
  return slug && slug in LP_PAGES ? LP_PAGES[slug as LpSlug] : undefined;
}

export * from "./shared";
export type * from "./types";
