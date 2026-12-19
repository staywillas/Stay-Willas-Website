"use client";

import { useCallback, useEffect, useRef, useState, useSyncExternalStore, type KeyboardEvent, type PointerEvent } from "react";
import { Pause, Play, Star } from "lucide-react";
import type { LpPageConfig, LpReview, LpSection } from "@/data/lp/types";
import { lpContainer, lpDisplay, lpFocus, lpH2, lpLabel } from "./lp-ui";

/** One loop = one set of reviews moving past. */
const LOOP_MS = 80_000;
/** Three sets cover the 1600px row (see .lp-reviews-row) at every point of the loop. */
const COPIES = 3;
/** How quickly a swipe settles after release. */
const GLIDE_MS = 320;
const DRAG_THRESHOLD = 6;

const REDUCED = "(prefers-reduced-motion: reduce)";
const subscribeMotion = (onChange: () => void) => {
  const query = window.matchMedia(REDUCED);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
};
const canMove = () => !window.matchMedia(REDUCED).matches && typeof Element.prototype.animate === "function";

/** Five stars, filled to match `rating` (e.g. 4.3 fills the fifth star 30%). */
function Stars({ className = "", size = 14, rating = 5 }: { className?: string; size?: number; rating?: number }) {
  return (
    <span aria-hidden="true" className={`flex gap-0.5 ${className}`}>
      {Array.from({ length: 5 }, (_, i) => (
        <span key={i} className="relative shrink-0" style={{ width: size, height: size }}>
          <Star size={size} fill="currentColor" strokeWidth={0} className="absolute inset-0 text-[var(--lp-line-strong)]/40" />
          <span className="absolute inset-y-0 left-0 overflow-hidden" style={{ width: size * Math.min(1, Math.max(0, rating - i)) }}>
            <Star size={size} fill="currentColor" strokeWidth={0} className="max-w-none text-[var(--lp-gold)]" />
          </span>
        </span>
      ))}
    </span>
  );
}

/** Reviews with a headline get a full-height column; the ones between them stack in pairs. */
function toColumns(reviews: LpReview[]) {
  const columns: LpReview[][] = [];
  for (const review of reviews) {
    const last = columns[columns.length - 1];
    if (!review.headline && last?.length === 1 && !last[0].headline) last.push(review);
    else columns.push([review]);
  }
  return columns;
}

function ReviewCard({ review }: { review: LpReview }) {
  const full = Boolean(review.headline);
  return (
    <li className={`flex flex-auto rounded-3xl bg-[var(--lp-surface)] ${full ? "p-7 lg:p-8" : "p-6"}`}>
      <figure className="flex w-full flex-col">
        <div className="flex items-center justify-between gap-3">
          <Stars size={full ? 16 : 14} />
          <span className="sr-only">5 out of 5 stars</span>
          {review.segment && <span className={lpLabel}>{review.segment}</span>}
        </div>
        {review.headline && (
          <p className={`${lpDisplay} mt-5 text-[22px] leading-7 text-balance text-[var(--lp-ink)]`}>{review.headline}</p>
        )}
        <blockquote className={`text-[var(--lp-ink-2)] ${full ? "mt-3 text-base leading-[26px]" : "mt-3 text-sm leading-[21px]"}`}>
          {review.text}
        </blockquote>
        <figcaption className={`mt-auto ${full ? "pt-6" : "pt-4"}`}>
          <span className="block text-sm font-medium leading-5 text-[var(--lp-ink)]">
            {review.city ? `${review.name}, ${review.city}` : review.name}
          </span>
          <span className="block text-[13px] leading-5 text-[var(--lp-muted)]">Google review · {review.villa}</span>
        </figcaption>
      </figure>
    </li>
  );
}

type Props = { page: LpPageConfig; section: Extract<LpSection, { type: "reviews" }> };

export function LpReviews({ section }: Props) {
  const heading = section.heading.replace(/^⭐\s*/u, "");
  const columns = toColumns(section.reviews);

  // False on the server, so without JS (or with reduced motion) the row is a plain scroller.
  const moving = useSyncExternalStore(subscribeMotion, canMove, () => false);
  const [stopped, setStopped] = useState(false);
  const rowRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const animation = useRef<Animation | null>(null);
  const holds = useRef(new Set<string>());
  const drag = useRef<{ id: number; startX: number; x: number; time: number; speed: number; active: boolean } | null>(null);
  const glideFrame = useRef(0);

  /** The row drifts only while nothing holds it. */
  const hold = useCallback((reason: string, on: boolean) => {
    if (on) holds.current.add(reason);
    else holds.current.delete(reason);
    if (holds.current.size) animation.current?.pause();
    else animation.current?.play();
  }, []);

  useEffect(() => {
    const row = rowRef.current;
    const track = trackRef.current;
    if (!moving || !row || !track) return;
    const reasons = holds.current;
    const period = track.offsetWidth / COPIES;
    const drift = track.animate(
      { transform: ["translate3d(0,0,0)", `translate3d(${-100 / COPIES}%,0,0)`] },
      { duration: LOOP_MS, iterations: Infinity },
    );
    animation.current = drift;
    row.scrollLeft = 0;
    // Start where the plain scroller had the first card.
    drift.currentTime = LOOP_MS * (1 - Math.max(20, (row.clientWidth - period) / 2) / period);
    hold("offscreen", true);
    const observer = new IntersectionObserver(([entry]) => hold("offscreen", !entry.isIntersecting));
    observer.observe(row);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(glideFrame.current);
      drift.cancel();
      animation.current = null;
      drag.current = null;
      reasons.delete("drag");
      reasons.delete("offscreen");
    };
  }, [moving, hold]);

  /** Moves the row by `dx` pixels (positive = right), wrapping around the loop. */
  const shift = (dx: number) => {
    const drift = animation.current;
    const track = trackRef.current;
    if (!drift || !track) return;
    const time = Number(drift.currentTime ?? 0) - (dx / (track.offsetWidth / COPIES)) * LOOP_MS;
    drift.currentTime = ((time % LOOP_MS) + LOOP_MS) % LOOP_MS;
  };

  /** Coasts to a stop from `speed` (px per ms), then lets the drift resume. */
  const glide = (speed: number) => {
    cancelAnimationFrame(glideFrame.current);
    hold("drag", true);
    let previous = performance.now();
    const step = (now: number) => {
      const elapsed = Math.max(0, now - previous);
      previous = now;
      const next = speed * Math.exp(-elapsed / GLIDE_MS);
      shift((speed - next) * GLIDE_MS);
      speed = next;
      if (Math.abs(speed) > 0.015) glideFrame.current = requestAnimationFrame(step);
      else hold("drag", false);
    };
    glideFrame.current = requestAnimationFrame(step);
  };

  const onPointerDown = (event: PointerEvent<HTMLDivElement>) => {
    if (!moving || !event.isPrimary || event.button !== 0) return;
    cancelAnimationFrame(glideFrame.current);
    hold("drag", true);
    drag.current = { id: event.pointerId, startX: event.clientX, x: event.clientX, time: event.timeStamp, speed: 0, active: false };
  };

  const onPointerMove = (event: PointerEvent<HTMLDivElement>) => {
    const state = drag.current;
    if (!state || state.id !== event.pointerId) return;
    if (!state.active) {
      if (Math.abs(event.clientX - state.startX) < DRAG_THRESHOLD) return;
      state.active = true;
      event.currentTarget.setPointerCapture(event.pointerId);
    }
    const dx = event.clientX - state.x;
    const elapsed = Math.max(1, event.timeStamp - state.time);
    shift(dx);
    state.speed = state.speed * 0.4 + (dx / elapsed) * 0.6;
    state.x = event.clientX;
    state.time = event.timeStamp;
  };

  // Also runs on pointercancel, which is how the browser reports a vertical page scroll.
  const endDrag = (event: PointerEvent<HTMLDivElement>) => {
    const state = drag.current;
    if (!state || state.id !== event.pointerId) return;
    drag.current = null;
    const flicked = event.type === "pointerup" && state.active && event.timeStamp - state.time < 80;
    glide(flicked ? Math.max(-3, Math.min(3, state.speed)) : 0);
  };

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const direction = event.key === "ArrowRight" ? -1 : event.key === "ArrowLeft" ? 1 : 0;
    const column = trackRef.current?.querySelector("[data-col]");
    if (!moving || !direction || !column) return;
    event.preventDefault();
    hold("focus", true);
    glide((direction * (column.clientWidth + 16)) / GLIDE_MS);
  };

  const toggle = () => {
    hold("button", !stopped);
    setStopped(!stopped);
  };

  return (
    <section id="reviews" className="scroll-mt-11 bg-[var(--lp-sunk)] py-16 lg:py-24" data-lp-section="reviews">
      <div className={lpContainer}>
        <Stars size={20} rating={parseFloat(heading) || 5} className="justify-center" />
        <h2 className={`mt-4 text-center ${lpH2}`}>
          <span className="block">What our guests say</span>{" "}
          <span className="block text-balance text-[var(--lp-accent)]">{heading}</span>
        </h2>
      </div>
      <div className="relative mt-6 lg:mt-10">
        <div
          ref={rowRef}
          role="group"
          aria-label="Guest reviews"
          tabIndex={0}
          data-moving={moving || undefined}
          className="lp-reviews-row focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[var(--lp-ink)]"
          onPointerEnter={(event) => event.pointerType === "mouse" && hold("hover", true)}
          onPointerLeave={() => hold("hover", false)}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={endDrag}
          onPointerCancel={endDrag}
          onFocus={(event) => event.currentTarget.matches(":focus-visible") && hold("focus", true)}
          onBlur={() => hold("focus", false)}
          onKeyDown={onKeyDown}
        >
          <div ref={trackRef} className="lp-reviews-track">
            {Array.from({ length: moving ? COPIES : 1 }, (_, copy) => (
              <div key={copy} className="flex gap-4 pr-4" aria-hidden={copy > 0 || undefined} inert={copy > 0}>
                {columns.map((column, index) => (
                  <ul key={index} data-col="" className="flex w-[280px] shrink-0 flex-col gap-4 lg:w-[288px]">
                    {column.map((review) => <ReviewCard key={review.name} review={review} />)}
                  </ul>
                ))}
              </div>
            ))}
          </div>
        </div>
        {moving && (
          <button
            type="button"
            onClick={toggle}
            aria-label={stopped ? "Play moving reviews" : "Pause moving reviews"}
            className={`absolute left-1/2 top-full mt-1 grid size-11 -translate-x-1/2 cursor-pointer place-items-center rounded-full text-[var(--lp-muted)] hover:text-[var(--lp-ink)] ${lpFocus}`}
          >
            {stopped ? <Play size={16} strokeWidth={1.5} aria-hidden="true" /> : <Pause size={16} strokeWidth={1.5} aria-hidden="true" />}
          </button>
        )}
      </div>
    </section>
  );
}
