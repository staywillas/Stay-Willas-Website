"use client";

import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { useLenis } from "lenis/react";
import { ArrowDown, ChevronLeft, ChevronRight, Images, Maximize2, Phone, Star, Users } from "lucide-react";
import Image from "./lp-image";
import { LP_CONTACT } from "@/data/lp/shared";
import type { LpPageConfig, LpPhoto, LpSection, LpVilla } from "@/data/lp/types";
import LeadForm from "./lead-form";
import { CallLink, WhatsAppLink } from "./lp-links";
import type PhotoViewer from "./photo-viewer";
import {
  LpTagList, WhatsAppGlyph, lpBtnIcon, lpBtnIconWa, lpBtnPrimary, lpContainer, lpDisplay, lpEyebrowNight, lpFocus, lpFocusNight,
  lpBtnWhatsApp, lpH1, lpH2, lpH3, lpIndex, lpLabel, lpLink, lpPhoto, lpSection, lpSmall,
} from "./lp-ui";

/*
 * Top half of the /lp ad landing pages: header, hero + form, selector, villa
 * cards and the sticky mobile bar. Styling follows the "Sumi & Washi" spec (v2, sections 3–4).
 */

type SectionProps<T extends LpSection["type"]> = {
  page: LpPageConfig;
  section: Extract<LpSection, { type: T }>;
};

/** How a villa popup was opened: on the photos/details view or straight on the form. */
export type LpPopupStep = "details" | "form";
export type LpOpenVilla = (villa: LpVilla, step: LpPopupStep) => void;

const noScrollbar = "[scrollbar-width:none] [&::-webkit-scrollbar]:hidden";
/** Two-digit index numeral: 1 → "01". */
const pad = (n: number) => String(n).padStart(2, "0");

/* ------------------------------------------------------------------ */
/* Snap gallery (CSS scroll-snap, no autoplay)                          */
/* ------------------------------------------------------------------ */

const FIRST_INTERACTION = ["pointerdown", "touchstart", "scroll", "keydown", "pointermove"] as const;

/** True after the visitor's first touch, scroll or mouse move, or 3 s after load. Hidden carousel slides wait for it. */
function useHiddenSlides() {
  const [ready, setReady] = useState(false);
  useEffect(() => {
    if (ready) return;
    let timer = 0;
    const show = () => setReady(true);
    const onLoad = () => { timer = window.setTimeout(show, 3000); };
    if (document.readyState === "complete") onLoad();
    else window.addEventListener("load", onLoad, { once: true });
    // Capture: a swipe inside a carousel scrolls that element, and its scroll event doesn't bubble.
    const options = { capture: true, passive: true } as const;
    FIRST_INTERACTION.forEach((type) => window.addEventListener(type, show, options));
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("load", onLoad);
      FIRST_INTERACTION.forEach((type) => window.removeEventListener(type, show, options));
    };
  }, [ready]);
  return ready;
}

/** Index of the slide currently snapped in a horizontal scroll-snap track. */
export function useSnapIndex(start = 0) {
  const ref = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(start);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let frame = 0;
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        if (el.clientWidth > 0) setIndex(Math.round(el.scrollLeft / el.clientWidth));
      });
    };
    el.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      el.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);
  const goTo = useCallback((i: number, instant = false) => {
    const el = ref.current;
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollTo({ left: i * el.clientWidth, behavior: instant || reduce ? "instant" : "smooth" });
  }, []);
  return { ref, index, goTo };
}

/** Mouse only: hidden on touch screens, fades in when the photo is hovered or the arrow has keyboard focus. */
const galleryArrow = `absolute top-1/2 z-10 hidden size-10 -translate-y-1/2 place-items-center rounded-xs bg-[var(--lp-surface)]/90 text-[var(--lp-ink)] opacity-0 hover:bg-[var(--lp-surface)] focus-visible:opacity-100 group-hover/gallery:opacity-100 [@media(hover:hover)_and_(pointer:fine)]:grid ${lpFocus}`;

/**
 * Swipeable photo strip. Used by the villa cards and the villa popup.
 * Shows a "1/3" counter; tapping a photo calls onPhotoClick with its index. Photos zoom on
 * hover (desktop) when an ancestor carries `group/card`. With a mouse, hovering
 * also shows previous/next arrows; touch screens swipe and never see them.
 * Passing `viewer` adds a "Full screen" button (and opens it on photo tap).
 */
export function LpSnapGallery({
  photos,
  sizes,
  className = "",
  onPhotoClick,
  viewer: Viewer,
  children,
}: {
  photos: LpPhoto[];
  sizes: string;
  className?: string;
  onPhotoClick?: (index: number) => void;
  /** Passed in rather than imported, so its code stays in the popup's chunk. */
  viewer?: typeof PhotoViewer;
  children?: ReactNode;
}) {
  const { ref, index, goTo } = useSnapIndex();
  const showHidden = useHiddenSlides();
  // Photos load one ahead of the visitor, so long galleries cost nothing until they are swiped.
  const [reached, setReached] = useState(0);
  if (index > reached) setReached(index);
  const [viewing, setViewing] = useState(false);
  const viewButton = useRef<HTMLButtonElement>(null);
  const onTap = Viewer ? () => setViewing(true) : onPhotoClick && (() => onPhotoClick(Math.min(index, photos.length - 1)));
  return (
    <div className={`group/gallery relative overflow-hidden ${className}`}>
      <div
        ref={ref}
        onClick={onTap}
        className={`flex h-full snap-x snap-mandatory overflow-x-auto overscroll-x-contain ${noScrollbar} ${onTap ? "cursor-pointer" : ""}`}
      >
        {photos.map((photo, i) => (
          <div key={photo.src} className="relative h-full w-full shrink-0 snap-center overflow-hidden">
            {(i === 0 || (showHidden && i <= reached + 1)) && <Image
              src={photo.src}
              alt={photo.alt}
              fill
              loading="lazy"
              sizes={sizes}
              className={`${lpPhoto} transition-transform duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transform-none motion-reduce:transition-none lg:group-hover/card:scale-[1.03]`}
            />}
          </div>
        ))}
      </div>
      {children}
      {index > 0 && (
        <button type="button" onClick={() => goTo(index - 1)} aria-label="Previous photo" className={`${galleryArrow} left-3`}>
          <ChevronLeft size={20} strokeWidth={1.75} aria-hidden="true" />
        </button>
      )}
      {index < photos.length - 1 && (
        <button type="button" onClick={() => goTo(index + 1)} aria-label="Next photo" className={`${galleryArrow} right-3`}>
          <ChevronRight size={20} strokeWidth={1.75} aria-hidden="true" />
        </button>
      )}
      {photos.length > 1 && (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 right-0 bg-[var(--lp-night)]/70 px-2 py-1 text-[11px] leading-4 tabular-nums text-[var(--lp-on-night)]"
        >
          {Math.min(index, photos.length - 1) + 1} / {photos.length}
        </span>
      )}
      {Viewer && (
        <button
          ref={viewButton}
          type="button"
          onClick={() => setViewing(true)}
          className={`absolute bottom-3 left-3 z-10 inline-flex h-11 items-center gap-2 rounded-xs bg-[var(--lp-surface)]/95 px-3.5 text-[13px] font-medium leading-none text-[var(--lp-ink)] hover:bg-[var(--lp-surface)] ${lpFocus}`}
        >
          <Maximize2 size={16} strokeWidth={1.75} aria-hidden="true" />
          Full screen
        </button>
      )}
      {Viewer && viewing && (
        <Viewer
          photos={photos}
          start={Math.min(index, photos.length - 1)}
          onClose={(last) => {
            setViewing(false);
            goTo(last, true);
            viewButton.current?.focus({ preventScroll: true });
          }}
        />
      )}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Header                                                              */
/* ------------------------------------------------------------------ */

export function LpHeader({ page }: { page: LpPageConfig }) {
  return (
    <header
      className="relative z-40 h-13 border-b border-[var(--lp-line)] bg-[var(--lp-surface)]/90 backdrop-blur lg:hidden"
      data-lp-section="header"
    >
      <div className={`${lpContainer} flex h-full items-center justify-between gap-3`}>
        <a href="#top" className={`flex min-h-11 shrink-0 items-center gap-2.5 rounded-xs ${lpFocus}`} aria-label="Stay Willas, back to top">
          <Image src="/images/stay-willas-emblem.webp" alt="Stay Willas" width={64} height={64} loading="eager" className="h-7 w-auto" />
          <span className={`${lpDisplay} text-[17px] leading-none tracking-[0.02em] text-[var(--lp-ink)]`}>Stay Willas</span>
        </a>
        <WhatsAppLink
          slug={page.slug}
          surface="header"
          message={page.whatsappTemplate({})}
          ariaLabel="WhatsApp Us"
          // 36px visual, 48px hit area via the pseudo element.
          className={`${lpBtnIconWa} relative h-9! w-auto! px-3 text-[11px]! after:absolute after:inset-x-0 after:-inset-y-1.5 after:content-['']`}
        >
          <WhatsAppGlyph size={16} />
          <span className="max-[359px]:sr-only">WhatsApp</span>
        </WhatsAppLink>
      </div>
    </header>
  );
}

/* ------------------------------------------------------------------ */
/* Hero + form                                                         */
/* ------------------------------------------------------------------ */

/** One trust item: plain text divided by hairlines; the rating gets a gold star. */
function TrustItem({ text }: { text: string }) {
  const isRating = text.startsWith("⭐");
  const label = isRating ? text.replace(/^⭐\s*/, "") : text;
  return (
    <li className="flex shrink-0 items-center gap-1.5 border-l border-[var(--lp-line)] px-4 text-[13px] leading-5 text-[var(--lp-ink-2)] first:border-0 first:pl-0 lg:border-[var(--lp-on-night)]/25 lg:text-[var(--lp-on-night)]/90">
      {isRating && <Star size={13} className="fill-[var(--lp-gold)] text-[var(--lp-gold)] lg:fill-[var(--lp-gold-night)] lg:text-[var(--lp-gold-night)]" aria-hidden="true" />}
      {label}
    </li>
  );
}

function HeroHeading({ text }: { text: string }) {
  const comma = text.indexOf(",");
  const h1 = `${lpH1} text-[var(--lp-on-night)]`;
  if (comma === -1) return <h1 className={h1}>{text}</h1>;
  return (
    <h1 className={h1}>
      {text.slice(0, comma)}
      <span className="sr-only">,</span>
      <span className="mt-1.5 block text-[18px] leading-6 tracking-normal lg:mt-3 lg:text-[28px] lg:leading-[34px]">
        {text.slice(comma + 1).trim()}
      </span>
    </h1>
  );
}

export function LpHero({ page }: { page: LpPageConfig }) {
  const { ref, index, goTo } = useSnapIndex();
  const showHidden = useHiddenSlides();
  const photos = page.hero.photos;
  const photoRef = useRef<HTMLDivElement>(null);
  const [photoHeight, setPhotoHeight] = useState<number>();

  // The photo fills whatever the form leaves free. Once the form is in use, hold its height,
  // so error messages and the on-screen keyboard make the page longer instead of the photo smaller.
  const holdPhoto = () => {
    if (photoHeight === undefined && window.innerWidth < 1024) setPhotoHeight(photoRef.current?.getBoundingClientRect().height);
  };
  useEffect(() => {
    if (photoHeight === undefined) return;
    const width = window.innerWidth;
    const release = () => window.innerWidth !== width && setPhotoHeight(undefined);
    window.addEventListener("resize", release);
    return () => window.removeEventListener("resize", release);
  }, [photoHeight]);

  return (
    // Mobile: photo + form + trust row fill the first screen under the 52px header; the photo row takes the spare height.
    <section
      id="top"
      className="relative isolate grid min-h-[min(calc(100svh-52px),920px)] scroll-mt-20 grid-cols-[minmax(0,1fr)] grid-rows-[1fr_auto_auto] sm:min-h-[min(calc(100svh-52px),860px)] lg:flex lg:min-h-[680px] lg:items-center"
      data-lp-section="hero"
    >
      {/* Photo slider: a square-cornered block on mobile, full-bleed background on desktop. */}
      <div ref={photoRef} style={{ minHeight: photoHeight }} className="relative col-start-1 row-start-1 min-h-[220px] lg:absolute lg:inset-0 lg:min-h-0">
        <div
          ref={ref}
          className={`absolute inset-0 flex snap-x snap-mandatory overflow-x-auto overscroll-x-contain ${noScrollbar}`}
          aria-roledescription="carousel"
          aria-label="Villa photos"
        >
          {photos.map((photo, i) => (
            <div key={photo.src} className="relative h-full w-full shrink-0 snap-center" aria-roledescription="slide" aria-label={`${i + 1} of ${photos.length}`}>
              {(i === 0 || showHidden) && <Image
                src={photo.src}
                alt={photo.alt}
                fill
                // The phone photo is tall, so a landscape picture is drawn wider than the screen; 3x phones already get enough pixels.
                sizes="(max-width:639px) and (max-resolution:2.5dppx) 130vw, 100vw"
                className={lpPhoto}
                {...(i === 0 ? { priority: true, fetchPriority: "high" as const } : { loading: "lazy" as const })}
              />}
            </div>
          ))}
        </div>
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 hidden bg-linear-to-r from-[var(--lp-night)]/75 via-[var(--lp-night)]/30 to-transparent lg:block"
        />
        {/* Dots sit above the 24px form-card overlap on mobile, below the heading. */}
        {photos.length > 1 && (
          <div className="absolute bottom-6 right-3 z-20 flex sm:right-6 lg:right-8">
            {photos.map((photo, i) => (
              <button
                key={photo.src}
                type="button"
                onClick={() => goTo(i)}
                aria-label={`Show photo ${i + 1} of ${photos.length}`}
                aria-current={index === i}
                className={`grid h-6 w-5 place-items-center ${lpFocusNight}`}
              >
                <span
                  className={`block h-0.5 w-4 transition-colors duration-200 ease-out motion-reduce:transition-none ${
                    index === i ? "bg-[var(--lp-on-night)]" : "bg-[var(--lp-on-night)]/40"
                  }`}
                />
              </button>
            ))}
          </div>
        )}
      </div>

      <div className={`${lpContainer} contents lg:relative lg:z-10 lg:grid lg:grid-cols-[1fr_420px] lg:grid-rows-[auto_auto] lg:gap-x-16 lg:py-20`}>
        {/* On mobile the heading sits on the photo and carries its own scrim, as tall as the text; on desktop it is the left column. */}
        <div
          className="pointer-events-none relative isolate col-start-1 row-start-1 self-end px-5 pb-12 pt-6 before:absolute before:inset-x-0 before:-top-16 before:bottom-0 before:-z-10 before:bg-linear-to-t before:from-[var(--lp-night)]/85 before:via-[var(--lp-night)]/55 before:to-transparent before:content-[''] sm:px-8 lg:before:hidden lg:pointer-events-auto lg:max-w-[620px] lg:p-0"
        >
          <p className={`${lpEyebrowNight} mb-5 hidden lg:flex`}>{page.leadLabel} {page.villas.length === 1 ? "villa" : "villas"}</p>
          <HeroHeading text={page.hero.h1} />
          <p className="mt-2 line-clamp-3 text-[13px] leading-5 text-[var(--lp-on-night)]/90 lg:mt-5 lg:line-clamp-none lg:max-w-[540px] lg:text-lg lg:leading-[30px]">
            {page.hero.subheading}
          </p>
        </div>

        <div
          id="lead-form"
          onFocusCapture={holdPhoto}
          onSubmitCapture={holdPhoto}
          className="relative z-10 mx-5 -mt-6 scroll-mt-20 rounded-xs bg-[var(--lp-surface)] p-3.5 shadow-[0_24px_48px_-24px_rgb(31_27_24/0.35)] sm:mx-8 lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:mx-0 lg:mt-0 lg:self-center lg:p-7"
        >
          <h2 className={`${lpDisplay} mb-5 hidden text-2xl leading-8 text-[var(--lp-ink)] lg:block`}>Check price for your dates</h2>
          <LeadForm slug={page.slug} surface="hero" stackOnDesktop />
        </div>

        <ul
          className={`mx-5 mt-5 flex gap-0 overflow-x-auto border-b border-[var(--lp-line)] pb-5 sm:mx-8 ${noScrollbar} lg:col-start-1 lg:mx-0 lg:row-start-2 lg:mt-8 lg:flex-wrap lg:gap-y-2 lg:self-start lg:overflow-visible lg:border-b-0 lg:pb-0`}
          aria-label="Why book with us"
        >
          {page.hero.trustChips.map((chip) => (
            <TrustItem key={chip} text={chip} />
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Selector                                                            */
/* ------------------------------------------------------------------ */

// Listed in full so Tailwind generates them; applied to the target for 2s.
const HIGHLIGHT = ["ring-1", "ring-[var(--lp-primary)]", "ring-offset-8", "ring-offset-[var(--lp-paper)]"];

export function LpSelector({ section }: SectionProps<"selector">) {
  const lenis = useLenis();
  const timers = useRef(new Map<string, number>());

  useEffect(() => {
    const map = timers.current;
    return () => map.forEach((t) => window.clearTimeout(t));
  }, []);

  const go = (target: string) => {
    const el = document.getElementById(target);
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    // A villa card can sit off to the side in the villa slider.
    const track = el.closest<HTMLElement>("[data-lp-track]");
    if (track) track.scrollTo({ left: track.scrollLeft + el.getBoundingClientRect().left - track.getBoundingClientRect().left, behavior: reduce ? "instant" : "smooth" });
    if (lenis) lenis.scrollTo(el, { offset: -80, immediate: reduce });
    else el.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });

    el.classList.add(...HIGHLIGHT);
    window.clearTimeout(timers.current.get(target));
    timers.current.set(target, window.setTimeout(() => el.classList.remove(...HIGHLIGHT), 2000));
  };

  return (
    <section className={`bg-[var(--lp-paper)] ${lpSection} pb-4 lg:pb-8`} data-lp-section="selector">
      <div className={lpContainer}>
        <h2 className={lpH2}>{section.heading}</h2>
        <ul className="mt-8 divide-y divide-[var(--lp-line)] border-t border-[var(--lp-ink)] lg:mt-12 lg:grid lg:grid-cols-4 lg:divide-x lg:divide-y-0">
          {section.cards.map((card, i) => (
            <li key={card.label} className="lg:px-6 lg:first:pl-0">
              <button
                type="button"
                onClick={() => go(card.target)}
                className={`group grid min-h-12 w-full grid-cols-[2.25rem_1fr_auto] items-baseline gap-x-3 py-4 text-left lg:flex lg:h-full lg:flex-col lg:items-start lg:gap-0 lg:py-8 ${lpFocus}`}
              >
                <span className={`${lpIndex} row-span-2`}>{pad(i + 1)}</span>
                <span className="text-base font-medium leading-6 text-[var(--lp-ink)] transition-colors duration-200 ease-out group-hover:text-[var(--lp-primary)] group-focus-visible:text-[var(--lp-primary)] motion-reduce:transition-none lg:mt-4">
                  {card.label}
                </span>
                <ArrowDown
                  size={16}
                  strokeWidth={1.5}
                  aria-hidden="true"
                  className="col-start-3 row-start-1 self-center text-[var(--lp-ink)] lg:self-start transition-transform duration-200 ease-out group-hover:translate-y-0.5 group-focus-visible:translate-y-0.5 motion-reduce:transform-none motion-reduce:transition-none lg:order-last lg:mt-auto lg:pt-5 lg:box-content"
                />
                <span className="col-start-2 text-[13px] leading-5 text-[var(--lp-muted)] lg:mt-1">{card.result}</span>
              </button>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Villa card + list                                                   */
/* ------------------------------------------------------------------ */

/** "From ₹13,000/night" → small "From" label + tabular amount + note. Always Inter (₹ never in the display font). */
export function LpPrice({ villa, className = "" }: { villa: LpVilla; className?: string }) {
  const match = villa.priceFrom.match(/^From\s+(.*)$/i);
  return (
    <p className={`flex flex-wrap items-baseline gap-x-2 gap-y-0.5 ${className}`}>
      {match && <span className={lpLabel}>From</span>}
      <span className="text-xl font-semibold leading-6 tabular-nums text-[var(--lp-ink)] lg:text-[22px] lg:leading-7">
        {match ? match[1] : villa.priceFrom}
      </span>
      {villa.priceNote && <span className="text-[13px] leading-5 text-[var(--lp-muted)]">{villa.priceNote}</span>}
    </p>
  );
}

/** The villa with `photos` starting from photo `i`, so the popup opens on the photo that was tapped. */
const startingAt = (villa: LpVilla, i: number): LpVilla => ({ ...villa, photos: [...villa.photos.slice(i), ...villa.photos.slice(0, i)] });

export function LpVillaCard({ page, villa, onOpen }: { page: LpPageConfig; villa: LpVilla; onOpen: LpOpenVilla }) {
  const [ribbon, ...restTags] = villa.tags;
  const position = page.villas.indexOf(villa) + 1;
  // The WhatsApp label only fits in the wide two-up desktop layout; elsewhere the button is the 48px glyph.
  const tight = page.villas.length > 2;
  // Two villas: on desktop each card is half the page, with a strip of more photos and the price beside the name.
  const duo = page.villas.length === 2;
  return (
    <article id={villa.id} className="group/card flex scroll-mt-20 flex-col" data-lp-villa={villa.id}>
      <LpSnapGallery
        photos={villa.photos}
        sizes={duo ? "(min-width:1200px) 548px, (min-width:640px) 48vw, 100vw" : "(min-width:1024px) 33vw, 100vw"}
        className={`-mx-5 aspect-[4/3] sm:mx-0 ${duo ? "lg:aspect-[8/5]" : ""}`}
        onPhotoClick={() => onOpen(villa, "details")}
      >
        {ribbon && (
          <span className={`${lpLabel} pointer-events-none absolute bottom-0 left-0 bg-[var(--lp-paper)] px-3 py-1.5 text-[var(--lp-ink)]`}>
            {ribbon}
          </span>
        )}
      </LpSnapGallery>

      {duo && (
        // Lazy images inside a display:none box are never fetched, so phones don't download these.
        <div className="mt-2 hidden grid-cols-3 gap-2 lg:grid">
          {villa.photos.slice(1, 3).map((photo, i) => (
            <button
              key={photo.src}
              type="button"
              onClick={() => onOpen(startingAt(villa, i + 1), "details")}
              // Canopy Crest's photo label doesn't fit this size; the large photo above carries it.
              className={`relative aspect-[3/2] cursor-pointer overflow-hidden [&_.lp-mark-label]:hidden! [&_.lp-mark-logo]:right-1.5! [&_.lp-mark-logo]:top-1.5! [&_.lp-mark-logo]:w-16! ${lpFocus}`}
            >
              <Image
                src={photo.src}
                alt={photo.alt}
                fill
                loading="lazy"
                sizes="180px"
                className={`${lpPhoto} transition-transform duration-500 ease-out hover:scale-[1.04] motion-reduce:transform-none motion-reduce:transition-none`}
              />
            </button>
          ))}
          <button
            type="button"
            onClick={() => onOpen(villa, "details")}
            className={`group/more flex cursor-pointer flex-col justify-between bg-[var(--lp-tint)] p-3.5 text-left text-[13px] font-medium leading-5 text-[var(--lp-ink)] ${lpFocus}`}
          >
            <Images size={18} strokeWidth={1.5} className="text-[var(--lp-accent)]" aria-hidden="true" />
            <span className="underline decoration-[var(--lp-line-strong)] decoration-1 underline-offset-4 group-hover/more:decoration-[var(--lp-ink)]">
              See photos &amp; details
              <span className="sr-only"> of {villa.name}</span>
            </span>
          </button>
        </div>
      )}

      <div className={`flex flex-1 flex-col pt-5 ${duo ? "lg:grid lg:grid-cols-[1fr_auto] lg:grid-rows-[auto_1fr_auto] lg:gap-x-6" : ""}`}>
        <div className={`flex items-center justify-between gap-3 ${duo ? "lg:col-span-2" : ""}`}>
          {position > 0 && (
            <span className={`${lpIndex} shrink-0`}>
              {pad(position)} / {pad(page.villas.length)}
            </span>
          )}
          <span className="flex items-center gap-1.5 text-[13px] leading-5 text-[var(--lp-muted)]">
            <Users size={14} strokeWidth={1.5} className="text-[var(--lp-accent)]" aria-hidden="true" />
            {villa.sleeps}
          </span>
        </div>
        <div>
          <h3 className={`${lpH3} mt-2`}>{villa.name}</h3>
          <p className="mt-2 text-sm leading-[22px] text-[var(--lp-ink-2)]">{villa.summary}</p>
          {restTags.length > 0 && <LpTagList tags={restTags} className="mt-3" />}
        </div>

        <div className={`mt-auto ${duo ? "lg:contents" : ""}`}>
          <LpPrice
            villa={villa}
            className={`mt-5 border-t border-[var(--lp-line)] pt-4 ${duo ? "lg:col-start-2 lg:row-start-2 lg:mt-2 lg:flex-col lg:items-end lg:border-t-0 lg:pt-1.5" : ""}`}
          />
          <div className={`mt-4 grid grid-cols-[1fr_auto] gap-2 ${duo ? "lg:col-span-2 lg:mt-5 lg:border-t lg:border-[var(--lp-line)] lg:pt-5" : ""}`}>
            <button type="button" onClick={() => onOpen(villa, "form")} className={`${lpBtnPrimary} w-full px-3!`}>
              Get Price for My Dates
            </button>
            <WhatsAppLink
              slug={page.slug}
              surface={`card_${villa.id}`}
              message={page.whatsappTemplate({ villa: villa.name })}
              ariaLabel={`WhatsApp about ${villa.name}`}
              className={`${lpBtnIconWa} ${tight ? "" : "lg:w-auto lg:px-4"}`}
            >
              <WhatsAppGlyph size={20} />
              <span className={`hidden ${tight ? "" : "lg:inline"}`}>WhatsApp</span>
            </WhatsAppLink>
          </div>
          <button type="button" onClick={() => onOpen(villa, "details")} className={`${lpLink} mt-2 ${duo ? "lg:hidden" : ""}`}>
            See photos &amp; details
          </button>
        </div>
      </div>
    </article>
  );
}

/** Places and image sizes of the four photos in the PC grid: one wide, one tall, two stacked. */
const MOSAIC = [
  { place: "col-span-2 row-span-2", sizes: "540px" }, // a little under the real 564px, so 2x screens get the 1080px file, not the 1920px one
  { place: "row-span-2", sizes: "278px" },
  { place: "", sizes: "278px" },
  { place: "", sizes: "278px" },
];

/** A page with one villa: a photo grid over a three-column facts band on PC; swipe gallery and thumbnails on phones. */
function LpVillaSolo({ page, villa, onOpen }: { page: LpPageConfig; villa: LpVilla; onOpen: LpOpenVilla }) {
  const openAt = (i: number) => onOpen(startingAt(villa, i), "details");
  const whatsApp = { slug: page.slug, surface: `card_${villa.id}`, message: page.whatsappTemplate({ villa: villa.name }), ariaLabel: `WhatsApp about ${villa.name}` };
  const tile = `group/tile relative cursor-pointer overflow-hidden rounded-xs ${lpFocus}`;
  return (
    <article id={villa.id} className="scroll-mt-20" data-lp-villa={villa.id}>
      {/* Each size has its own photo layout. Lazy images inside a display:none box are never fetched. */}
      <div className="hidden h-[440px] grid-cols-4 grid-rows-2 gap-2 lg:grid">
        {MOSAIC.map(({ place, sizes }, i) => {
          const photo = villa.photos[i];
          return (
            <button key={photo.src} type="button" onClick={() => openAt(i)} className={`${tile} ${place}`}>
              <Image
                src={photo.src}
                alt={photo.alt}
                fill
                loading="lazy"
                sizes={sizes}
                className={`${lpPhoto} transition-transform duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/tile:scale-[1.03] motion-reduce:transform-none motion-reduce:transition-none`}
              />
              {i === MOSAIC.length - 1 && (
                <span className="absolute bottom-2 right-2 inline-flex h-9 items-center gap-2 rounded-xs bg-[var(--lp-surface)] px-3 text-[13px] font-medium leading-none text-[var(--lp-ink)]">
                  <Images size={16} strokeWidth={1.5} className="text-[var(--lp-accent)]" aria-hidden="true" />
                  See photos &amp; details
                </span>
              )}
            </button>
          );
        })}
      </div>

      <div className="lg:hidden">
        <LpSnapGallery
          photos={villa.photos}
          sizes="100vw"
          className="-mx-5 aspect-[4/3] sm:mx-0"
          onPhotoClick={openAt}
        />
        <div className="mt-2 grid grid-cols-3 gap-2">
          {villa.photos.slice(1, 4).map((photo, i) => (
            <button key={photo.src} type="button" onClick={() => openAt(i + 1)} className={`${tile} aspect-[4/3]`}>
              <Image src={photo.src} alt={photo.alt} fill loading="lazy" sizes="33vw" className={lpPhoto} />
            </button>
          ))}
        </div>
      </div>

      <div className="mt-6 lg:mt-8 lg:grid lg:grid-cols-12 lg:items-start lg:gap-x-10">
        <div className="lg:col-span-4">
          <div className="flex items-start justify-between gap-4">
            <h3 className={lpH3}>{villa.name}</h3>
            <LpPrice villa={villa} className="flex-col items-end pt-0.5 lg:hidden!" />
          </div>
          <p className={`${lpSmall} mt-2`}>{villa.summary}</p>
          <p className="mt-3 flex items-center gap-1.5 text-[13px] leading-5 text-[var(--lp-ink)]">
            <Users size={15} strokeWidth={1.5} className="text-[var(--lp-accent)]" aria-hidden="true" />
            {villa.sleeps}
          </p>
          <LpTagList tags={villa.tags} className="mt-4 grid! grid-cols-2" />
        </div>

        <ul
          className="mt-6 grid grid-cols-2 gap-x-6 border-t border-[var(--lp-ink)] text-[13px] leading-5 text-[var(--lp-ink)] lg:col-span-5 lg:mt-0"
          aria-label={`${villa.name} details`}
        >
          {villa.details.map((detail) => (
            <li key={detail} className="border-[var(--lp-line)] py-3 nth-[n+3]:border-t">{detail}</li>
          ))}
        </ul>

        <div className="mt-5 lg:col-span-3 lg:mt-0">
          <LpPrice villa={villa} className="mb-5 max-lg:hidden" />
          <div className="grid grid-cols-[1fr_auto] gap-2 lg:grid-cols-1">
            <button type="button" onClick={() => onOpen(villa, "form")} className={`${lpBtnPrimary} w-full px-3! lg:max-xl:tracking-[0.06em]`}>
              Get Price for My Dates
            </button>
            <WhatsAppLink {...whatsApp} className={`${lpBtnIconWa} lg:hidden`}>
              <WhatsAppGlyph size={20} />
            </WhatsAppLink>
            <WhatsAppLink {...whatsApp} className={`${lpBtnWhatsApp} max-lg:hidden`}>
              <WhatsAppGlyph />
              WhatsApp
            </WhatsAppLink>
          </div>
          <button type="button" onClick={() => onOpen(villa, "details")} className={`${lpLink} mt-2 lg:hidden`}>
            See photos &amp; details
          </button>
        </div>
      </div>
    </article>
  );
}

/** Four or more villas: the same cards in a side-scrolling row (2 in view on tablets, 3 on PC). Phones stack them. */
function useVillaSlider() {
  const ref = useRef<HTMLDivElement>(null);
  const [edge, setEdge] = useState({ start: true, end: false });
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const update = () => {
      const start = el.scrollLeft < 8;
      const end = el.scrollLeft > el.scrollWidth - el.clientWidth - 8;
      setEdge((now) => (now.start === start && now.end === end ? now : { start, end }));
    };
    update();
    el.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      el.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);
  const move = (direction: 1 | -1) => {
    const el = ref.current;
    const [first, second] = el?.children ?? [];
    if (!el || !second) return;
    const step = second.getBoundingClientRect().left - first.getBoundingClientRect().left;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollBy({ left: direction * step, behavior: reduce ? "instant" : "smooth" });
  };
  return { ref, edge, move };
}

const sliderArrow = `grid size-11 place-items-center rounded-xs border border-[var(--lp-line-strong)] text-[var(--lp-ink)] transition-colors duration-200 hover:border-[var(--lp-ink)] aria-disabled:cursor-default aria-disabled:border-[var(--lp-line)] aria-disabled:text-[var(--lp-ink)]/30 motion-reduce:transition-none ${lpFocus}`;

export function LpVillas({ page, section, onOpen }: SectionProps<"villas"> & { onOpen: LpOpenVilla }) {
  const { ref, edge, move } = useVillaSlider();
  const slider = page.villas.length > 3;
  const layout = slider
    // The padding (undone by the margin) leaves room for the highlight ring, which the scroll box would cut off.
    ? `grid gap-y-14 sm:-mx-3 sm:-mb-3 sm:flex sm:snap-x sm:snap-mandatory sm:scroll-px-3 sm:gap-x-8 sm:overflow-x-auto sm:overscroll-x-contain sm:px-3 sm:pb-3 sm:pt-3 lg:gap-x-10 sm:*:w-[calc((100%-2rem)/2)] sm:*:shrink-0 sm:*:snap-start lg:*:w-[calc((100%-5rem)/3)] mt-8 sm:mt-5 lg:mt-9 ${noScrollbar}`
    : `mt-8 grid gap-y-14 sm:gap-x-8 lg:mt-12 lg:gap-x-10 ${{ 1: "", 2: "sm:grid-cols-2" }[page.villas.length] ?? "sm:grid-cols-2 lg:grid-cols-3"}`;
  return (
    <section id="villas" className={`scroll-mt-20 bg-[var(--lp-paper)] ${lpSection} pt-12 lg:pt-16`} data-lp-section="villas">
      <div className={lpContainer}>
        <div className="flex items-end justify-between gap-6">
          <h2 className={lpH2}>{section.heading}</h2>
          {slider && (
            <div className="hidden shrink-0 gap-2 sm:flex">
              <button type="button" onClick={() => move(-1)} aria-disabled={edge.start} aria-label="Previous villas" className={sliderArrow}>
                <ChevronLeft size={20} strokeWidth={1.5} aria-hidden="true" />
              </button>
              <button type="button" onClick={() => move(1)} aria-disabled={edge.end} aria-label="Next villas" className={sliderArrow}>
                <ChevronRight size={20} strokeWidth={1.5} aria-hidden="true" />
              </button>
            </div>
          )}
        </div>
        <div ref={ref} data-lp-track={slider || undefined} className={layout}>
          {page.villas.length === 1 ? (
            <LpVillaSolo page={page} villa={page.villas[0]} onOpen={onOpen} />
          ) : (
            page.villas.map((villa) => <LpVillaCard key={villa.id} page={page} villa={villa} onOpen={onOpen} />)
          )}
        </div>
        <p className="mt-10 border-t border-[var(--lp-line)] pt-4 text-[13px] leading-5 text-[var(--lp-muted)]">{section.note}</p>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Sticky mobile bar                                                   */
/* ------------------------------------------------------------------ */

export function LpStickyBar({ page, onGetPrice, hidden }: { page: LpPageConfig; onGetPrice: () => void; hidden: boolean }) {
  const [pastHeroForm, setPastHeroForm] = useState(false);
  const [finalOnScreen, setFinalOnScreen] = useState(false);

  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") return;
    const heroForm = document.getElementById("lead-form");
    const finalCta = document.getElementById("get-price");
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.target === heroForm) {
          // Show only once the form has scrolled up and out, not before reaching it.
          setPastHeroForm(!entry.isIntersecting && entry.boundingClientRect.top < 0);
        } else if (entry.target === finalCta) {
          setFinalOnScreen(entry.isIntersecting);
        }
      }
    });
    if (heroForm) observer.observe(heroForm);
    if (finalCta) observer.observe(finalCta);
    return () => observer.disconnect();
  }, []);

  const visible = pastHeroForm && !finalOnScreen && !hidden;

  return (
    <nav
      aria-label="Quick contact"
      aria-hidden={!visible}
      inert={!visible}
      className={`fixed inset-x-0 bottom-0 z-40 grid grid-cols-[auto_auto_1fr] gap-2 bg-[var(--lp-surface)]/95 px-4 pb-[max(10px,env(safe-area-inset-bottom))] pt-2.5 shadow-[0_-1px_0_var(--lp-line)] backdrop-blur transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none lg:hidden ${
        visible ? "translate-y-0" : "translate-y-[110%]"
      }`}
      data-lp-section="sticky-bar"
    >
      <CallLink slug={page.slug} surface="sticky_bar" ariaLabel={`Call ${LP_CONTACT.phoneDisplay}`} className={lpBtnIcon}>
        <Phone size={18} strokeWidth={1.5} aria-hidden="true" />
      </CallLink>
      <WhatsAppLink slug={page.slug} surface="sticky_bar" message={page.whatsappTemplate({})} ariaLabel="WhatsApp us" className={lpBtnIconWa}>
        <WhatsAppGlyph size={20} />
      </WhatsAppLink>
      <button type="button" onClick={onGetPrice} className={`${lpBtnPrimary} w-full`}>
        Get Price
      </button>
    </nav>
  );
}
