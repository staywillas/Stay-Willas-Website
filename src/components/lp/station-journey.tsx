"use client";

import { useRef, useState, type CSSProperties, type ReactNode } from "react";
import { ArrowUp, Car, TrainFront } from "lucide-react";
import { STATION_ROUTES, type StationRoutes, type StationVillaRoute } from "@/data/lp/station-routes";
import Image from "./lp-image";
import { lpContainer, lpDisplay, lpEyebrowNight, lpFocusNight, lpH2, lpIndex, lpLabel, lpLinkNight, lpPhoto } from "./lp-ui";
import { STATION_FOOTNOTE, StationHelp, nearestStation, stationVillaPhoto, useStationReveal, type StationProps } from "./station-shared";

/*
 * "Door to pool": pick a villa and read its trip as three steps: train, road, pool.
 * The line draws itself once when the steps come on screen, and again for each villa picked (".lp-st-*" in lp.css).
 */

/** What travels along the line after step 1 and step 2. */
const RIDES = [TrainFront, Car];
const title = `${lpDisplay} mt-1 text-xl leading-7 text-[var(--lp-on-night)]`;
const detail = "mt-1 text-[13px] leading-5 text-[var(--lp-on-night-muted)]";

const STEPS = ["Train", "Road", "Pool"];

/** What goes under each of STEPS for one villa. */
function stepBodies(data: StationRoutes, villa: StationVillaRoute, hrefBase: string): ReactNode[] {
  const nearest = nearestStation(data, villa);
  const leg = villa.legs[nearest.id];
  return [
    <>
      <p className={title}>Get off at {nearest.name}</p>
      {nearest.trains.map((train) => (
        <p key={train.from} className={`${detail} tabular-nums`}>{train.from} {train.duration}</p>
      ))}
    </>,
    <>
      <p className="mt-1 text-xl font-semibold leading-7 tabular-nums text-[var(--lp-on-night)]">{leg.duration} · {leg.distance}</p>
      <p className={detail}>{data.modeNote}</p>
    </>,
    <>
      <p className={title}>{villa.name}</p>
      <p className={detail}>{villa.area}</p>
      <a href={`${hrefBase}#${villa.villaId}`} className={lpLinkNight}>
        <span>See this villa<span className="sr-only">: {villa.name}</span></span>
        <ArrowUp size={15} strokeWidth={1.5} aria-hidden="true" />
      </a>
    </>,
  ];
}

export default function StationJourney({ slug, id = "from-the-station", hrefBase = "" }: StationProps) {
  const data = STATION_ROUTES[slug]!;
  const [villaId, setVillaId] = useState(data.villas[0].villaId);
  const villa = data.villas.find((item) => item.villaId === villaId) ?? data.villas[0];
  const sectionRef = useRef<HTMLElement>(null);
  const stepsRef = useRef<HTMLOListElement>(null);
  useStationReveal(sectionRef, stepsRef);

  const [picked, setPicked] = useState(false);
  const pick = (next: string) => {
    if (next === villa.villaId) return;
    // A pick made before the entrance has played replaces it.
    if (sectionRef.current?.dataset.st) sectionRef.current.dataset.st = "in";
    setPicked(true);
    setVillaId(next);
  };

  const nearest = nearestStation(data, villa);
  const others = data.stations.filter((stop) => stop.id !== nearest.id);
  const trips = data.villas.map((item) => ({ id: item.villaId, bodies: stepBodies(data, item, hrefBase) }));

  return (
    <section
      ref={sectionRef}
      id={id}
      aria-labelledby={`${id}-heading`}
      className="group/st scroll-mt-20 bg-[var(--lp-night)] py-12 text-[var(--lp-on-night)] lg:py-20"
    >
      <div className={`${lpContainer} lg:grid lg:grid-cols-12 lg:gap-x-12`}>
        <div className="lg:order-2 lg:col-span-7">
          <p className={lpEyebrowNight}>{data.eyebrow}</p>
          <h2 id={`${id}-heading`} className={`mt-4 ${lpH2} text-[var(--lp-on-night)]!`}>Door to pool, in three steps</h2>

          <div
            id={`${id}-villas`}
            role="group"
            aria-label="Choose your villa"
            className="mt-6 grid auto-cols-fr grid-flow-col lg:mt-8 lg:w-fit"
          >
            {data.villas.map((item) => (
              <button
                key={item.villaId}
                type="button"
                aria-pressed={item.villaId === villa.villaId}
                onClick={() => pick(item.villaId)}
                className={`-ml-px min-h-12 border border-[var(--lp-line-night)] px-2 py-1.5 text-[13px] leading-[17px] text-[var(--lp-on-night)] transition-colors duration-200 first:ml-0 first:rounded-l-xs last:rounded-r-xs hover:bg-[var(--lp-night-2)] focus-visible:z-10 aria-pressed:border-[var(--lp-on-night)] aria-pressed:bg-[var(--lp-on-night)] aria-pressed:text-[var(--lp-ink)] motion-reduce:transition-none lg:px-5 ${lpFocusNight}`}
              >
                {item.name}
              </button>
            ))}
          </div>
        </div>

        <div className="relative mt-3 aspect-[16/9] overflow-hidden rounded-xs lg:order-1 lg:col-span-5 lg:row-span-2 lg:mt-0 lg:aspect-auto lg:min-h-[520px]">
          {data.villas.map((item) => {
            const photo = stationVillaPhoto(item.villaId);
            const active = item.villaId === villa.villaId;
            return (
              <div
                key={item.villaId}
                aria-hidden={!active}
                className={`absolute inset-0 transition-opacity duration-[250ms] motion-reduce:transition-none ${active ? "opacity-100" : "opacity-0"}`}
              >
                {/* Desktop crops a wide photo to a tall frame, so it needs more pixels than the frame is wide. */}
                <Image src={photo.src} alt={photo.alt} fill sizes="(min-width: 1024px) 828px, 100vw" className={lpPhoto} />
              </div>
            );
          })}
        </div>

        <div className="mt-7 lg:order-3 lg:col-span-7 lg:col-start-6 lg:mt-10">
          <ol ref={stepsRef} aria-live="polite" data-picked={picked || undefined} className="md:grid md:grid-cols-3">
            {STEPS.map((label, index) => {
              const last = index === STEPS.length - 1;
              const Ride = RIDES[index];
              return (
                <li key={label} style={{ "--st-step": index } as CSSProperties} className={`relative pl-7 md:pb-0 md:pl-0 md:pr-5 md:pt-7 ${last ? "" : "pb-5"}`}>
                  {/* Both keys below remount their part, so it plays again for the new villa. */}
                  <span key={`line-${villa.villaId}`} aria-hidden="true">
                    {!last && (
                      <span className="lp-st-rail absolute bottom-0 left-[3.5px] top-1 w-px translate-y-1 bg-[var(--lp-line-night)] md:bottom-auto md:left-0 md:top-[3.5px] md:h-px md:w-full md:translate-y-0" />
                    )}
                    {last && <span className="lp-st-ring absolute left-0 top-1 size-2 rounded-full border border-[var(--lp-gold-night)] opacity-0 md:top-0" />}
                    <span className="lp-st-dot absolute left-0 top-1 size-2 rounded-full bg-[var(--lp-gold-night)] md:top-0" />
                    {/* As big as the step, so moving it by 100% takes the icon from this dot to the next. */}
                    {!last && (
                      <span className="lp-st-ride pointer-events-none absolute inset-0 z-10 opacity-0">
                        <span className="absolute -left-3.5 -top-2.5 grid size-9 place-items-center rounded-full bg-[var(--lp-gold-night)] text-[var(--lp-night)] md:-top-3.5">
                          <Ride size={22} strokeWidth={2} />
                        </span>
                      </span>
                    )}
                  </span>
                  <p className={`lp-st-label ${lpLabel} flex gap-2.5 text-[var(--lp-on-night-muted)]!`}>
                    <span aria-hidden="true" className={`${lpIndex} text-[var(--lp-gold-night)]!`}>0{index + 1}</span>
                    {label}
                  </p>
                  {/* The other villas' text lies invisibly in the same cell, so the section keeps one height whichever is picked. */}
                  <div className="grid *:col-start-1 *:row-start-1">
                    <div key={`text-${villa.villaId}`} className="lp-st-text">
                      <div className="transition-[opacity,transform] duration-200 ease-out starting:translate-y-1 starting:opacity-0 motion-reduce:transition-none">
                        {trips.find((trip) => trip.id === villa.villaId)?.bodies[index]}
                      </div>
                    </div>
                    {trips.filter((trip) => trip.id !== villa.villaId).map((trip) => (
                      <div key={trip.id} aria-hidden="true" className="invisible">{trip.bodies[index]}</div>
                    ))}
                  </div>
                </li>
              );
            })}
          </ol>

          <div className="mt-4 text-[13px] leading-5 text-[var(--lp-on-night-muted)] lg:mt-6">
            {others.map((stop) => (
              <p key={stop.id} className="tabular-nums text-[var(--lp-on-night)]">
                Or get off at {stop.name}: {villa.legs[stop.id].duration} by road · {villa.legs[stop.id].distance}
              </p>
            ))}
            <noscript>
              {/* The villa buttons need a script: hide them and list the other villas instead. */}
              <style>{`#${id}-villas{display:none}`}</style>
              <ul className="my-4 border-y border-[var(--lp-line-night)] py-3">
                {data.villas.slice(1).map((item) => {
                  const stop = nearestStation(data, item);
                  return (
                    <li key={item.villaId}>
                      {item.name}, {item.area}: get off at {stop.name}, then {item.legs[stop.id].duration} by road · {item.legs[stop.id].distance}
                    </li>
                  );
                })}
              </ul>
            </noscript>
            <p className="mt-1">{STATION_FOOTNOTE}</p>
          </div>

          <StationHelp slug={slug} data={data} station={nearest} night className="mt-6 lg:mt-8" />
        </div>
      </div>
    </section>
  );
}
