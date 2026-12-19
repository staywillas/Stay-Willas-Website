"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { ArrowUp, Car, MapPin, TrainFront } from "lucide-react";
import { STATION_ROUTES } from "@/data/lp/station-routes";
import type { LpSlug } from "@/data/lp/types";
import { WhatsAppLink } from "./lp-links";
import {
  WhatsAppGlyph, lpBtnWhatsApp, lpChipBtn, lpContainer, lpDisplay, lpEyebrow, lpH2, lpH3, lpIndex, lpLabel, lpLink,
  lpSection, lpSmall,
} from "./lp-ui";

/*
 * "From the platform to the pool": a line map from the railway station to each
 * villa. The station is a Japanese-style station sign (ekimeihyō); a fine 1px
 * rail runs from it to one ticket per villa (station code, road time, distance,
 * link to the villa card).
 *
 * Motion: the rail, stops and tickets draw in once when the section scrolls into
 * view. Everything is visible by default; the hidden "pre" state is only set from
 * the effect below, so no-JS and reduced-motion visitors get the finished map.
 *
 * Rail geometry: the rail is 1px wide and centred on x = 13px (mobile spine and
 * desktop stem), stops are 10px circles centred on the rail.
 */

const delay = (ms: number): CSSProperties => ({ transitionDelay: `${ms}ms` });

const reveal = "ease-[cubic-bezier(0.22,1,0.36,1)]";
const rail = `bg-[var(--lp-accent)] transition-[clip-path] duration-500 ${reveal} motion-reduce:transition-none`;
const stop =
  "size-2.5 rounded-full border border-[var(--lp-accent)] bg-[var(--lp-paper)] transition-transform duration-300 ease-out group-data-[sj=pre]/sj:scale-0 motion-reduce:transition-none";

export default function StationJourney({ slug }: { slug: LpSlug }) {
  const data = STATION_ROUTES[slug]!; // lp-page.tsx only renders this when the page has routes
  const [stationId, setStationId] = useState(data.stations[0].id);
  const station = data.stations.find((item) => item.id === stationId) ?? data.stations[0];
  const sectionRef = useRef<HTMLElement>(null);
  const mapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const map = mapRef.current;
    if (!section || !map || typeof IntersectionObserver === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    section.dataset.sj = "pre";
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          section.dataset.sj = "in";
          observer.disconnect();
        }
      },
      { threshold: 0.12 },
    );
    observer.observe(map);
    return () => {
      observer.disconnect();
      delete section.dataset.sj;
    };
  }, []);

  const count = data.villas.length;
  const headingId = `station-journey-${slug}`;

  return (
    <section
      ref={sectionRef}
      id="from-the-station"
      aria-labelledby={headingId}
      className={`group/sj scroll-mt-20 bg-[var(--lp-paper)] ${lpSection}`}
    >
      <div className={lpContainer}>
        <div>
          <p className={lpEyebrow}>{data.eyebrow}</p>
          <h2 id={headingId} className={`mt-4 ${lpH2}`}>
            {data.heading}
          </h2>
          <p className="mt-4 max-w-[560px] text-[15px] leading-6 text-[var(--lp-ink-2)] lg:text-base lg:leading-[26px]">{data.intro}</p>
        </div>

        <div ref={mapRef} className="mt-8 lg:mt-12">
          {data.stations.length > 1 && (
            <div className="mb-6 flex flex-wrap items-center gap-x-4 gap-y-2" role="group" aria-label="Station you get off at">
              <span className={lpLabel}>Get off at</span>
              <div className="flex">
                {data.stations.map((item, index) => (
                  <button
                    key={item.id}
                    type="button"
                    aria-pressed={item.id === station.id}
                    onClick={() => setStationId(item.id)}
                    className={`${lpChipBtn} h-12! px-5! ${index > 0 ? "-ml-px" : ""}`}
                  >
                    {item.name}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Station sign (ekimeihyō) + how long the train takes to get here. */}
          <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:gap-8">
            <div className="w-fit min-w-[220px] rounded-xs border border-[var(--lp-ink)] bg-[var(--lp-surface)] text-center text-[var(--lp-ink)]">
              <p className={`${lpDisplay} px-6 pt-3 text-[26px] uppercase leading-8 tracking-[0.1em]`}>{station.name}</p>
              <div aria-hidden="true" className="relative mt-2 h-1.5 bg-[var(--lp-accent)]">
                <span className="absolute left-1/2 top-1/2 size-2.5 -translate-x-1/2 -translate-y-1/2 bg-[var(--lp-primary)] outline-2 outline-[var(--lp-surface)]" />
              </div>
              <p className={`${lpLabel} px-6 py-2`}>Railway station · {station.code}</p>
            </div>
            <ul className="flex flex-col gap-1.5 lg:flex-row lg:flex-wrap lg:gap-0 lg:pb-2" aria-live="polite">
              {station.trains.map((train, index) => (
                <li key={train.from} className="inline-flex items-center gap-2 text-[13px] leading-5 text-[var(--lp-ink-2)]">
                  {index > 0 && (
                    <span aria-hidden="true" className="hidden px-3 text-[var(--lp-muted)] lg:inline">
                      ·
                    </span>
                  )}
                  <TrainFront size={15} strokeWidth={1.25} aria-hidden="true" className="shrink-0 text-[var(--lp-accent)]" />
                  <span>
                    {train.from} to {station.name}: <strong className="font-semibold text-[var(--lp-ink)]">{train.duration}</strong> by train
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Stem from the sign down to the line. */}
          <div
            aria-hidden="true"
            className={`ml-[12.5px] mt-4 h-5 w-px lg:h-8 ${rail} [clip-path:inset(0)] group-data-[sj=pre]/sj:[clip-path:inset(0_0_100%_0)]`}
          />

          <ul className={`lg:grid lg:gap-6 ${count === 2 ? "lg:max-w-[780px] lg:grid-cols-2" : "lg:grid-cols-3"}`}>
            {data.villas.map((villa, index) => {
              const leg = villa.legs[station.id];
              const first = index === 0;
              const last = index === count - 1;
              const step = 250 + index * 300;
              // Desktop: the horizontal rail runs from the stem (x = 13px) to the centre of the last ticket.
              const across = first
                ? last
                  ? "left-[12.5px] right-1/2"
                  : "left-[12.5px] -right-3"
                : last
                  ? "-left-3 right-1/2"
                  : "-left-3 -right-3";
              return (
                <li key={villa.villaId} className="relative pb-6 pl-9 last:pb-0 lg:pb-0 lg:pl-0 lg:pt-10">
                  {/* Mobile rail: vertical spine, stop, and a short spur to the ticket. */}
                  <span aria-hidden="true" className="lg:hidden">
                    <span
                      style={delay(index * 300)}
                      className={`absolute left-[12.5px] top-0 w-px ${last ? "h-12" : "h-full"} ${rail} [clip-path:inset(0)] group-data-[sj=pre]/sj:[clip-path:inset(0_0_100%_0)]`}
                    />
                    <span
                      style={delay(step)}
                      className={`absolute left-[13px] top-[47.5px] h-px w-[23px] ${rail} [clip-path:inset(0)] group-data-[sj=pre]/sj:[clip-path:inset(0_100%_0_0)]`}
                    />
                    <span style={delay(step)} className={`absolute left-2 top-[43px] ${stop}`} />
                  </span>
                  {/* Desktop rail: horizontal line, a drop to the ticket, and the stop. */}
                  <span aria-hidden="true" className="hidden lg:block">
                    <span
                      style={delay(150 + index * 200)}
                      className={`absolute top-0 h-px ${rail} [clip-path:inset(0)] group-data-[sj=pre]/sj:[clip-path:inset(0_100%_0_0)] ${across}`}
                    />
                    <span
                      style={delay(step)}
                      className={`absolute left-1/2 top-0 h-10 w-px -translate-x-1/2 ${rail} [clip-path:inset(0)] group-data-[sj=pre]/sj:[clip-path:inset(0_0_100%_0)]`}
                    />
                    <span style={delay(step + 150)} className={`absolute left-1/2 top-[35px] z-10 -ml-[5px] ${stop}`} />
                  </span>

                  {/* The ticket. */}
                  <article
                    style={delay(step + 100)}
                    className={`relative h-full rounded-xs border border-[var(--lp-line-strong)] bg-[var(--lp-surface)] transition-[opacity,transform] duration-500 ${reveal} group-data-[sj=pre]/sj:translate-y-3 group-data-[sj=pre]/sj:opacity-0 motion-reduce:transition-none`}
                  >
                    <div className="p-5">
                      <div className="flex items-center justify-between gap-3">
                        <span className={lpLabel}>Station to villa</span>
                        <span aria-hidden="true" className={lpIndex}>
                          {String(index + 1).padStart(2, "0")}/{String(count).padStart(2, "0")}
                        </span>
                      </div>
                      <h3 className={`mt-2 ${lpH3}`}>{villa.name}</h3>

                      {/* Screen readers get one plain sentence; the diagram below is the same data, drawn. */}
                      <p className="sr-only">
                        {station.name} station to {villa.name}, {villa.area}: {leg.duration} by road, {leg.distance}.
                      </p>
                      <div aria-hidden="true" className="mt-5 grid grid-cols-[auto_1fr_auto] items-center gap-3">
                        <div>
                          <p className={`${lpDisplay} text-[28px] leading-7 text-[var(--lp-ink)]`}>{station.code}</p>
                          <p className="mt-1 text-xs leading-4 text-[var(--lp-muted)]">{station.name} stn</p>
                        </div>
                        <div className="min-w-0 text-center">
                          <p className="text-lg font-semibold leading-6 tabular-nums text-[var(--lp-ink)]">{leg.duration}</p>
                          <div className="relative my-1 h-5">
                            <span
                              style={delay(step + 300)}
                              className="absolute inset-x-0 top-1/2 border-t border-dotted border-[var(--lp-line-strong)] transition-[clip-path] duration-1000 ease-out [clip-path:inset(0)] group-data-[sj=pre]/sj:[clip-path:inset(0_100%_0_0)] motion-reduce:transition-none"
                            />
                            <span className="absolute left-0 top-1/2 size-1.5 -translate-y-1/2 bg-[var(--lp-ink)]" />
                            <span className="absolute right-0 top-1/2 size-1.5 -translate-y-1/2 bg-[var(--lp-primary)]" />
                            <span
                              style={delay(step + 300)}
                              className="absolute inset-0 grid place-items-center transition-transform duration-1000 ease-out group-data-[sj=pre]/sj:-translate-x-[38%] motion-reduce:transition-none"
                            >
                              <span className="grid h-5 place-items-center bg-[var(--lp-surface)] px-1.5 text-[var(--lp-accent)]">
                                <Car size={16} strokeWidth={1.25} />
                              </span>
                            </span>
                          </div>
                          <p className="text-xs leading-4 text-[var(--lp-muted)]">{leg.distance} by road</p>
                        </div>
                        <div className="flex flex-col items-end">
                          <MapPin size={16} strokeWidth={1.25} className="text-[var(--lp-accent)]" />
                          <p className="mt-1.5 text-xs leading-4 text-[var(--lp-muted)]">{villa.area}</p>
                        </div>
                      </div>
                    </div>

                    {/* Perforation with punched notches. */}
                    <div aria-hidden="true" className="relative mx-5 border-t border-dashed border-[var(--lp-line-strong)]">
                      <span className="absolute -left-[21px] -top-[8.5px] h-4 w-2 rounded-r-full border border-l-0 border-[var(--lp-line-strong)] bg-[var(--lp-paper)]" />
                      <span className="absolute -right-[21px] -top-[8.5px] h-4 w-2 rounded-l-full border border-r-0 border-[var(--lp-line-strong)] bg-[var(--lp-paper)]" />
                    </div>

                    <div className="flex items-center justify-between gap-3 py-1 pl-5 pr-4">
                      <p className={lpSmall}>{data.modeNote}</p>
                      <a href={`#${villa.villaId}`} aria-label={`See ${villa.name}`} className={`${lpLink} min-h-12! shrink-0`}>
                        See this villa
                        <ArrowUp size={15} strokeWidth={1.5} aria-hidden="true" />
                      </a>
                    </div>
                  </article>
                </li>
              );
            })}
          </ul>

          <p className={`mt-6 ${lpSmall}`}>Road times are approximate and change with traffic and season.</p>
        </div>

        {/* Conversion: help with the last stretch over WhatsApp (no pickup promised; not offered on the website). */}
        <div className="mt-10 flex flex-col gap-5 border-y border-[var(--lp-ink)] py-6 sm:flex-row sm:items-center sm:justify-between sm:gap-8">
          <div>
            <p className={lpH3}>{data.pickup.title}</p>
            <p className="mt-2 text-[15px] leading-6 text-[var(--lp-ink-2)]">{data.pickup.text}</p>
          </div>
          <WhatsAppLink
            slug={slug}
            surface="station_journey"
            message={`Hi, I'm coming by train to ${station.name} station and need help getting to the villa. Can you help me plan the last stretch?`}
            className={`${lpBtnWhatsApp} w-full shrink-0 sm:w-auto`}
          >
            <WhatsAppGlyph />
            {data.pickup.cta}
          </WhatsAppLink>
        </div>
      </div>
    </section>
  );
}
