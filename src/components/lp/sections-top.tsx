"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { useLenis } from "lenis/react";
import { ArrowDown, ChevronLeft, ChevronRight, Phone, Star, Users } from "lucide-react";
import Image from "./lp-image";
import { LP_CONTACT } from "@/data/lp/shared";
import type { LpPageConfig, LpPhoto, LpSection, LpVilla } from "@/data/lp/types";
import LeadForm from "./lead-form";
import { CallLink, WhatsAppLink } from "./lp-links";
import {
  WhatsAppGlyph, lpBtnIcon, lpBtnIconWa, lpBtnPrimary, lpContainer, lpDisplay, lpEyebrowNight, lpFocus, lpFocusNight,
  lpH1, lpH2, lpH3, lpIndex, lpLabel, lpLink, lpPhoto, lpSection,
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
/** Mobile photo height, shared by the hero photo block and its heading overlay. */
const heroPhotoH = "h-[min(300px,36svh)]";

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
function useSnapIndex() {
  const ref = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);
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
  const goTo = (i: number) => {
    const el = ref.current;
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollTo({ left: i * el.clientWidth, behavior: reduce ? "auto" : "smooth" });
  };
  return { ref, index, goTo };
}


/** Mouse only: hidden on touch screens, fades in when the photo is hovered or the arrow has keyboard focus. */
const galleryArrow = `absolute top-1/2 z-10 hidden size-10 -translate-y-1/2 place-items-center rounded-xs bg-[var(--lp-surface)]/90 text-[var(--lp-ink)] opacity-0 hover:bg-[var(--lp-surface)] focus-visible:opacity-100 group-hover/gallery:opacity-100 [@media(hover:hover)_and_(pointer:fine)]:grid ${lpFocus}`;

/**
 * Swipeable photo strip. Used by the villa cards and the villa popup.
 * Shows a "1/3" counter; tapping a photo calls onPhotoClick. Photos zoom on
 * hover (desktop) when an ancestor carries `group/card`. With a mouse, hovering
 * also shows previous/next arrows; touch screens swipe and never see them.
 */
export function LpSnapGallery({
  photos,
  sizes,
  className = "",
  onPhotoClick,
  children,
}: {
  photos: LpPhoto[];
  sizes: string;
  className?: string;
  onPhotoClick?: () => void;
  children?: ReactNode;
}) {
  const { ref, index, goTo } = useSnapIndex();
  const showHidden = useHiddenSlides();
  return (
    <div className={`group/gallery relative overflow-hidden ${className}`}>
      <div
        ref={ref}
        onClick={onPhotoClick}
        className={`flex h-full snap-x snap-mandatory overflow-x-auto overscroll-x-contain ${noScrollbar} ${onPhotoClick ? "cursor-pointer" : ""}`}
      >
        {photos.map((photo, i) => (
          <div key={photo.src} className="relative h-full w-full shrink-0 snap-center overflow-hidden">
            {(i === 0 || showHidden) && <Image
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
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Header                                                              */
/* ------------------------------------------------------------------ */

export function LpHeader({ page }: { page: LpPageConfig }) {
  return (
    <header
      className="sticky top-0 z-40 h-13 border-b border-[var(--lp-line)] bg-[var(--lp-surface)]/90 backdrop-blur lg:h-16"
      data-lp-section="header"
    >
      <div className={`${lpContainer} flex h-full items-center justify-between gap-3`}>
        <a href="#top" className={`flex min-h-11 shrink-0 items-center gap-2.5 rounded-xs ${lpFocus}`} aria-label="Stay Willas, back to top">
          <Image src="/images/stay-willas-emblem.webp" alt="Stay Willas" width={64} height={64} loading="eager" className="h-7 w-auto lg:h-8" />
          <span className={`${lpDisplay} text-[17px] leading-none tracking-[0.02em] text-[var(--lp-ink)]`}>Stay Willas</span>
        </a>
        {page.googleRating && (
          <p className={`${lpLabel} hidden items-center gap-1.5 md:flex`}>
            <Star size={12} className="fill-[var(--lp-gold)] text-[var(--lp-gold)]" aria-hidden="true" />
            {page.googleRating.villa && `${page.googleRating.villa} `}{page.googleRating.value} on Google · {page.googleRating.count} reviews
          </p>
        )}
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

  return (
    <section id="top" className="relative isolate scroll-mt-20 lg:flex lg:min-h-[680px] lg:items-center" data-lp-section="hero">
      {/* Photo slider: a square-cornered block on mobile, full-bleed background on desktop. */}
      <div className={`relative ${heroPhotoH} lg:absolute lg:inset-0 lg:h-auto`}>
        <div
          ref={ref}
          className={`flex h-full snap-x snap-mandatory overflow-x-auto overscroll-x-contain ${noScrollbar}`}
          aria-roledescription="carousel"
          aria-label="Villa photos"
        >
          {photos.map((photo, i) => (
            <div key={photo.src} className="relative h-full w-full shrink-0 snap-center" aria-roledescription="slide" aria-label={`${i + 1} of ${photos.length}`}>
              {(i === 0 || showHidden) && <Image
                src={photo.src}
                alt={photo.alt}
                fill
                sizes="100vw"
                className={lpPhoto}
                {...(i === 0 ? { priority: true, fetchPriority: "high" as const } : { loading: "lazy" as const })}
              />}
            </div>
          ))}
        </div>
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-linear-to-t from-[var(--lp-night)]/85 via-[var(--lp-night)]/25 to-transparent lg:bg-linear-to-r lg:from-[var(--lp-night)]/75 lg:via-[var(--lp-night)]/30 lg:to-transparent"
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

      <div className={`${lpContainer} lg:relative lg:z-10 lg:grid lg:grid-cols-[1fr_420px] lg:grid-rows-[auto_auto] lg:gap-x-16 lg:py-20`}>
        {/* On mobile the heading sits on the photo's scrim; on desktop it is the left column. */}
        <div
          className={`pointer-events-none absolute inset-x-5 top-0 flex ${heroPhotoH} flex-col justify-end pb-12 sm:inset-x-8 lg:pointer-events-auto lg:static lg:col-start-1 lg:row-start-1 lg:h-auto lg:max-w-[620px] lg:self-end lg:pb-0`}
        >
          <p className={`${lpEyebrowNight} mb-5 hidden lg:flex`}>{page.leadLabel} {page.villas.length === 1 ? "villa" : "villas"}</p>
          <HeroHeading text={page.hero.h1} />
          <p className="mt-2 line-clamp-3 text-[13px] leading-5 text-[var(--lp-on-night)]/90 lg:mt-5 lg:line-clamp-none lg:max-w-[540px] lg:text-lg lg:leading-[30px]">
            {page.hero.subheading}
          </p>
        </div>

        <div
          id="lead-form"
          className="relative z-10 -mt-6 scroll-mt-20 rounded-xs bg-[var(--lp-surface)] p-3.5 shadow-[0_24px_48px_-24px_rgb(31_27_24/0.35)] lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:mt-0 lg:self-center lg:p-7"
        >
          <h2 className={`${lpDisplay} mb-5 hidden text-2xl leading-8 text-[var(--lp-ink)] lg:block`}>Check price for your dates</h2>
          <LeadForm slug={page.slug} surface="hero" stackOnDesktop />
        </div>

        <ul
          className={`mt-5 flex gap-0 overflow-x-auto border-b border-[var(--lp-line)] pb-5 ${noScrollbar} lg:col-start-1 lg:row-start-2 lg:mt-8 lg:flex-wrap lg:gap-y-2 lg:self-start lg:overflow-visible lg:border-b-0 lg:pb-0`}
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

export function LpVillaCard({ page, villa, onOpen }: { page: LpPageConfig; villa: LpVilla; onOpen: LpOpenVilla }) {
  const [ribbon, ...restTags] = villa.tags;
  const position = page.villas.indexOf(villa) + 1;
  // The WhatsApp label only fits in the wide two-up desktop layout; elsewhere the button is the 48px glyph.
  const tight = page.villas.length > 2;
  // A page with one villa: photo and details side by side from sm up, and no "01 / 01" index.
  const solo = page.villas.length === 1;
  return (
    <article id={villa.id} className={`group/card flex scroll-mt-20 flex-col ${solo ? "sm:grid sm:grid-cols-2 sm:gap-x-8 lg:grid-cols-[1.2fr_1fr] lg:gap-x-12" : ""}`} data-lp-villa={villa.id}>
      <LpSnapGallery
        photos={villa.photos}
        sizes={solo ? "(min-width:640px) 55vw, 100vw" : "(min-width:1024px) 33vw, 100vw"}
        className="-mx-5 aspect-[4/3] sm:mx-0"
        onPhotoClick={() => onOpen(villa, "details")}
      >
        {ribbon && (
          <span className={`${lpLabel} pointer-events-none absolute bottom-0 left-0 bg-[var(--lp-paper)] px-3 py-1.5 text-[var(--lp-ink)]`}>
            {ribbon}
          </span>
        )}
      </LpSnapGallery>

      <div className={`flex flex-1 flex-col pt-5 ${solo ? "sm:pt-0" : ""}`}>
        <div className="flex items-center justify-between gap-3">
          {position > 0 && !solo && (
            <span className={lpIndex}>
              {pad(position)} / {pad(page.villas.length)}
            </span>
          )}
          <span className="flex items-center gap-1.5 text-[13px] leading-5 text-[var(--lp-muted)]">
            <Users size={14} strokeWidth={1.5} className="text-[var(--lp-accent)]" aria-hidden="true" />
            {villa.sleeps}
          </span>
        </div>
        <h3 className={`${lpH3} mt-2`}>{villa.name}</h3>
        <p className="mt-2 text-sm leading-[22px] text-[var(--lp-ink-2)]">{villa.summary}</p>
        {restTags.length > 0 && (
          <ul className="mt-2 flex flex-wrap text-[13px] leading-5 text-[var(--lp-muted)]" aria-label="Highlights">
            {restTags.map((tag, i) => (
              <li key={tag}>
                {i > 0 && <span aria-hidden="true" className="px-1.5">·</span>}
                {tag}
              </li>
            ))}
          </ul>
        )}

        <div className="mt-auto">
          <LpPrice villa={villa} className="mt-5 border-t border-[var(--lp-line)] pt-4" />
          <div className="mt-4 grid grid-cols-[1fr_auto] gap-2">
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
          <button type="button" onClick={() => onOpen(villa, "details")} className={`${lpLink} mt-2`}>
            See photos &amp; details
          </button>
        </div>
      </div>
    </article>
  );
}

export function LpVillas({ page, section, onOpen }: SectionProps<"villas"> & { onOpen: LpOpenVilla }) {
  const few = page.villas.length <= 2;
  return (
    <section id="villas" className={`scroll-mt-20 bg-[var(--lp-paper)] ${lpSection} pt-12 lg:pt-16`} data-lp-section="villas">
      <div className={lpContainer}>
        <h2 className={lpH2}>{section.heading}</h2>
        <div
          className={`mt-8 grid gap-y-14 sm:gap-x-8 lg:mt-12 lg:gap-x-10 ${page.villas.length === 1 ? "" : few ? "sm:grid-cols-2 lg:max-w-[860px]" : "sm:grid-cols-2 lg:grid-cols-3"}`}
        >
          {page.villas.map((villa) => (
            <LpVillaCard key={villa.id} page={page} villa={villa} onOpen={onOpen} />
          ))}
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
