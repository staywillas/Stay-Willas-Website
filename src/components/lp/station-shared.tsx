"use client";

import { useEffect, type RefObject } from "react";
import { LP_VILLAS } from "@/data/lp/shared";
import type { StationRoutes, StationStop, StationVillaRoute } from "@/data/lp/station-routes";
import type { LpPhoto, LpSlug } from "@/data/lp/types";
import { WhatsAppLink } from "./lp-links";
import { WhatsAppGlyph, lpBtnWhatsApp, lpBtnWhatsAppLight, lpH3 } from "./lp-ui";

export type StationProps = {
  slug: LpSlug;
  /** Section id; only the comparison page changes it, to avoid duplicates. */
  id?: string;
  /** Put before "#villaId" when the villa cards are on another page. */
  hrefBase?: string;
};

export const STATION_FOOTNOTE = "Road times are approximate and change with traffic and season.";

/** Shortest road time wins; a tie goes to the first station listed. */
export function nearestStation(data: StationRoutes, villa: StationVillaRoute): StationStop {
  const minutes = (stop: StationStop) => Number(villa.legs[stop.id].duration.match(/\d+/)?.[0] ?? Infinity);
  return data.stations.reduce((best, stop) => (minutes(stop) < minutes(best) ? stop : best));
}

export function stationVillaPhoto(villaId: string): LpPhoto {
  return Object.values(LP_VILLAS).find((villa) => villa.id === villaId)!.photos[0];
}

/**
 * Plays the section's entrance once: data-st goes "pre" -> "in". Markup is visible without data-st,
 * so no-JS and reduced-motion visitors, or a section already on screen, never see a hidden state.
 * `watchRef`: the part that has to be on screen to start it, when the section is much taller than a phone screen.
 */
export function useStationReveal(ref: RefObject<HTMLElement | null>, watchRef?: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const section = ref.current;
    if (!section || typeof IntersectionObserver === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const watched = watchRef?.current ?? section;
    if (watched.getBoundingClientRect().top < window.innerHeight) return;

    section.dataset.st = "pre";
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          section.dataset.st = "in";
          observer.disconnect();
        }
      },
      { threshold: watchRef ? 0.4 : 0.12 },
    );
    observer.observe(watched);
    return () => {
      observer.disconnect();
      delete section.dataset.st;
    };
  }, [ref, watchRef]);
}

/** Help with the last stretch over WhatsApp. No pickup is promised: the business doesn't offer one. */
export function StationHelp({
  slug, data, station, night = false, stacked = false, className = "",
}: {
  slug: LpSlug;
  data: StationRoutes;
  /** Named in the message when the visitor has picked a route. */
  station?: StationStop;
  night?: boolean;
  /** Keep the button under the text on wide screens too. */
  stacked?: boolean;
  className?: string;
}) {
  return (
    <div
      className={`flex flex-col gap-5 border-t pt-6 ${stacked ? "sm:items-start" : "sm:flex-row sm:items-center sm:justify-between sm:gap-8"} ${night ? "border-[var(--lp-line-night)]" : "border-[var(--lp-line)]"} ${className}`}
    >
      <div>
        <p className={`${lpH3} ${night ? "text-[var(--lp-on-night)]!" : ""}`}>{data.pickup.title}</p>
        <p className={`mt-1.5 text-pretty text-[13px] leading-5 ${night ? "text-[var(--lp-on-night-muted)]" : "text-[var(--lp-muted)]"}`}>{data.pickup.text}</p>
      </div>
      <WhatsAppLink
        slug={slug}
        surface="station_journey"
        message={`Hi, I'm coming by train${station ? ` to ${station.name} station` : ""} and need help getting to the villa. Can you help me plan the last stretch?`}
        className={`${night ? lpBtnWhatsAppLight : lpBtnWhatsApp} w-full shrink-0 sm:w-auto`}
      >
        <WhatsAppGlyph />
        {data.pickup.cta}
      </WhatsAppLink>
    </div>
  );
}
