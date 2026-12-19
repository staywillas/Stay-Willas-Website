"use client";

import { Car, Check, MapPin, Phone, Plus, Star, TrainFront } from "lucide-react";
import Image from "./lp-image";
import { LP_CONTACT } from "@/data/lp/shared";
import type { LpPageConfig, LpSection, LpSlug } from "@/data/lp/types";
import LeadForm from "./lead-form";
import { CallLink, WhatsAppLink } from "./lp-links";
import {
  LpIcon, WhatsAppGlyph, lpBtnOutlineNight, lpBtnWhatsApp, lpBtnWhatsAppLight, lpChip, lpContainer, lpDisplay,
  lpEyebrow, lpEyebrowNight, lpFocus, lpFocusNight, lpH2, lpLabel, lpLinkNight, lpNumeral, lpPhoto, lpRuled,
  lpSection, lpSmall, lpSplit, lpSplitBody, lpSplitHead,
} from "./lp-ui";

/*
 * Lower-half sections of the /lp ad landing pages (offer strip down to the
 * footer). Structure and copy come from the page data; visuals follow the
 * "Sumi & Washi" UI spec (ui-spec-v2-sumi-washi.md, section 4).
 */

type SectionProps<T extends LpSection["type"]> = {
  page: LpPageConfig;
  section: Extract<LpSection, { type: T }>;
};

/** Data CTAs carry a leading "💬"; the button renders the WhatsApp glyph instead. */
const ctaLabel = (cta: string) => cta.replace(/^💬\s*/u, "");
/** Headings like "⭐ [4.x] from [X] Google reviews": the stars are drawn separately. */
const stripStar = (text: string) => text.replace(/^⭐\s*/u, "");

function WhatsAppCta({
  page,
  surface,
  label,
  light = false,
  className = "",
}: {
  page: LpPageConfig;
  surface: string;
  label: string;
  /** Paper-filled variant for night and accent bands. */
  light?: boolean;
  className?: string;
}) {
  return (
    <WhatsAppLink
      slug={page.slug}
      surface={surface}
      message={page.whatsappTemplate({})}
      className={`${light ? lpBtnWhatsAppLight : lpBtnWhatsApp} ${className}`}
    >
      <WhatsAppGlyph />
      {ctaLabel(label)}
    </WhatsAppLink>
  );
}

/** Five stars, filled to match `rating` (e.g. 4.3 fills the fifth star 30%). */
function Stars({ className = "", size = 14, rating = 5 }: { className?: string; size?: number; rating?: number }) {
  return (
    <span aria-hidden="true" className={`flex gap-0.5 ${className}`}>
      {Array.from({ length: 5 }, (_, i) => (
        <span key={i} className="relative shrink-0" style={{ width: size, height: size }}>
          <Star size={size} fill="currentColor" strokeWidth={0} className="absolute inset-0 text-[var(--lp-line)]" />
          <span className="absolute inset-y-0 left-0 overflow-hidden" style={{ width: size * Math.min(1, Math.max(0, rating - i)) }}>
            <Star size={size} fill="currentColor" strokeWidth={0} className="max-w-none text-[var(--lp-gold)]" />
          </span>
        </span>
      ))}
    </span>
  );
}

/* ------------------------------------------------------------------ Offer */

export function LpOffer({ page, section }: SectionProps<"offer">) {
  return (
    <section className="bg-[var(--lp-accent)] py-12 text-[var(--lp-on-night)] lg:py-16" data-lp-section="offer">
      <div className={`${lpContainer} lg:grid lg:grid-cols-[1fr_auto] lg:items-end lg:gap-x-16`}>
        <div>
          <p className={`${lpEyebrowNight} text-[var(--lp-on-night)]/85!`}>Offer</p>
          <p className={`${lpDisplay} mt-4 max-w-[18ch] text-2xl leading-[30px] text-balance lg:max-w-[28ch] lg:text-[32px] lg:leading-10`}>
            {section.title}
          </p>
          <div className="mt-4 lg:mt-6 lg:border-t lg:border-[var(--lp-on-night)]/20 lg:pt-4">
            {section.lines.map((line) => (
              <p key={line} className="max-w-[70ch] text-sm leading-[22px] text-[var(--lp-on-night)]/75">{line}</p>
            ))}
          </div>
        </div>
        <WhatsAppCta page={page} surface="offer" label={section.cta} light className="mt-8 w-full lg:mt-0 lg:w-auto" />
      </div>
    </section>
  );
}

/* --------------------------------------------------------------- Features */

export function LpFeatures({ page, section }: SectionProps<"features">) {
  return (
    // Two feature lists in a row (Karjat) share one band: the second drops its top padding.
    <section
      id={section.id}
      className={`scroll-mt-20 ${lpSection} [[data-lp-features]+&]:pt-0!`}
      data-lp-section={section.id}
      data-lp-features=""
    >
      <div className={`${lpContainer} ${lpSplit}`}>
        <div className={lpSplitHead}>
          <h2 className={lpH2}>{section.heading}</h2>
        </div>
        <div className={lpSplitBody}>
          <ul className="border-t border-[var(--lp-ink)] lg:grid lg:grid-cols-2 lg:gap-x-10">
            {section.items.map((item) => (
              <li
                key={item.text}
                className="flex items-center gap-4 border-b border-[var(--lp-line)] py-4 last:border-b-0 lg:last:border-b"
              >
                <LpIcon emoji={item.icon} />
                <span className="text-[15px] leading-6 text-[var(--lp-ink)] lg:text-base lg:leading-[26px]">{item.text}</span>
              </li>
            ))}
          </ul>
          {section.cta && (
            <WhatsAppCta page={page} surface={section.id} label={section.cta} className="mt-8 w-full sm:w-auto" />
          )}
        </div>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------- Reviews */

export function LpReviews({ section }: SectionProps<"reviews">) {
  // "[4.x] from [X] Google reviews" → big numeral "[4.x]" + label "from [X] Google reviews".
  const heading = stripStar(section.heading);
  const split = heading.match(/^(\S+)\s+(.+)$/);
  const rating = split?.[1] ?? heading;
  const rest = split?.[2] ?? "";
  return (
    <section className={`bg-[var(--lp-sunk)] ${lpSection}`} data-lp-section="reviews">
      <div className={lpContainer}>
        <h2 className="flex items-end gap-4 lg:gap-5">
          <span className={lpNumeral}>{rating}</span>
          {rest && (
            <span className="flex flex-col gap-2 pb-0.5 lg:pb-1.5">
              <Stars rating={parseFloat(rating) || 5} />
              <span className={lpLabel}>{rest}</span>
            </span>
          )}
        </h2>
      </div>
      <ul
        className="mx-auto mt-8 flex w-full max-w-[1200px] snap-x snap-mandatory scroll-px-5 gap-3 overflow-x-auto px-5 pb-2 sm:scroll-px-8 sm:px-8 lg:mt-12 lg:grid lg:grid-cols-3 lg:gap-6 lg:overflow-visible lg:pb-0"
        aria-label="Guest reviews"
      >
        {section.reviews.map((review, index) => (
          <li key={index} className="flex w-[84%] shrink-0 snap-start rounded-xs bg-[var(--lp-surface)] p-6 sm:w-[360px] lg:w-auto">
            <figure className="flex w-full flex-col">
              <blockquote className={`${lpDisplay} line-clamp-6 flex-1 text-[17px] leading-[26px] text-[var(--lp-ink)] lg:text-lg lg:leading-7`}>
                {review.text}
              </blockquote>
              <figcaption className="mt-6 flex items-start justify-between gap-3 border-t border-[var(--lp-line)] pt-4">
                <span className="min-w-0">
                  <span className="block text-sm font-medium leading-5 text-[var(--lp-ink)]">
                    {review.city ? `${review.name}, ${review.city}` : review.name}
                  </span>
                  <span className="block text-[13px] leading-5 text-[var(--lp-muted)]">Stayed at {review.villa}</span>
                </span>
                {review.segment && <span className={`${lpLabel} shrink-0 pt-0.5`}>{review.segment}</span>}
              </figcaption>
            </figure>
          </li>
        ))}
      </ul>
    </section>
  );
}

/* ------------------------------------------------------------------ Promo */

export function LpPromo({ page, section }: SectionProps<"promo">) {
  // Lonavala runs the dark (night) variant; Karjat the light tint variant.
  const dark = page.slug === "villas-in-lonavala";
  const photo = section.photo;
  return (
    <section
      id={section.id}
      className={`scroll-mt-20 lg:py-24 ${photo ? "" : "py-14"} ${
        dark ? "bg-[var(--lp-night)] text-[var(--lp-on-night)]" : "bg-[var(--lp-tint)] text-[var(--lp-ink)]"
      }`}
      data-lp-section={section.id}
    >
      <div className={`${lpContainer} lg:grid lg:grid-cols-12 lg:items-center lg:gap-x-10`}>
        {photo && (
          <div className="relative -mx-5 aspect-[4/3] overflow-hidden sm:mx-0 lg:col-span-7">
            <Image src={photo.src} alt={photo.alt} fill loading="lazy" sizes="(min-width: 1024px) 680px, 100vw" className={lpPhoto} />
          </div>
        )}
        <div className={`${photo ? "py-12 lg:col-span-5 lg:py-0" : "lg:col-span-8"}`}>
          <p className={dark ? lpEyebrowNight : lpEyebrow}>{section.eyebrow ?? (dark ? "Couples' special" : "Office offsites & big groups")}</p>
          <h2 className={`mt-4 ${lpH2} ${dark ? "text-[var(--lp-on-night)]!" : ""}`}>{section.heading}</h2>
          {dark ? (
            <div className="mt-4 grid gap-2">
              {section.lines.map((line) => (
                <p key={line} className="text-[15px] leading-6 text-[var(--lp-on-night-muted)]">{line}</p>
              ))}
            </div>
          ) : (
            <ul className="mt-6 divide-y divide-[var(--lp-line-strong)]/40 border-t border-[var(--lp-ink)]">
              {section.lines.map((line) => (
                <li key={line} className="py-3 text-[15px] leading-6 text-[var(--lp-ink)]">{line}</li>
              ))}
            </ul>
          )}
          <WhatsAppCta page={page} surface={section.id} label={section.cta} light={dark} className="mt-8 w-full sm:w-auto" />
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ Steps */

/**
 * Numbered steps as a ruled list with big Mincho numerals. Also used on the
 * thank-you page with `doneCount` to mark completed steps (accent check).
 */
export function StepsList({ steps, doneCount = 0 }: { steps: string[]; doneCount?: number }) {
  return (
    <ol className="border-t border-[var(--lp-ink)] text-left">
      {steps.map((step, index) => {
        const done = index < doneCount;
        return (
          <li key={step} className="grid grid-cols-[3.5rem_1fr] items-baseline border-b border-[var(--lp-line)] py-5">
            {done ? (
              <span className="self-center text-[var(--lp-accent)]">
                <Check size={20} strokeWidth={1.75} aria-hidden="true" />
                <span className="sr-only">{`Step ${index + 1}, done`}</span>
              </span>
            ) : (
              <span className={`${lpDisplay} text-[32px] leading-8 tabular-nums text-[var(--lp-gold)] lg:text-[40px] lg:leading-10`}>
                <span aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
                <span className="sr-only">{`Step ${index + 1}`}</span>
              </span>
            )}
            <span className={`text-base leading-[26px] ${done ? "text-[var(--lp-ink-2)]" : "text-[var(--lp-ink)]"}`}>{step}</span>
          </li>
        );
      })}
    </ol>
  );
}

export function LpSteps({ section }: SectionProps<"steps">) {
  return (
    <section className={lpSection} data-lp-section="steps">
      <div className={`${lpContainer} ${lpSplit}`}>
        <div className={lpSplitHead}>
          <h2 className={lpH2}>{section.heading}</h2>
        </div>
        <div className={lpSplitBody}>
          <StepsList steps={section.steps} />
          <p className={`mt-5 ${lpSmall}`}>No payment needed to get a price.</p>
        </div>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------- Explore */

export function LpExplore({ section }: SectionProps<"explore">) {
  return (
    <section className={`bg-[var(--lp-sunk)] ${lpSection}`} data-lp-section="explore">
      <div className={`${lpContainer} ${lpSplit}`}>
        <div className={lpSplitHead}>
          <h2 className={lpH2}>{section.heading}</h2>
        </div>
        <div className={`${lpSplitBody} grid gap-10 md:grid-cols-2 md:gap-x-10`}>
          <div className="grid content-start gap-10">
            <div>
              <h3 className={lpLabel}>Drive times</h3>
              <ul className={`mt-3 ${lpRuled}`}>
                {section.driveTimes.map((item) => {
                  const Icon = /station/i.test(item) ? TrainFront : Car;
                  return (
                    <li key={item} className="flex items-center gap-3 py-3 text-[15px] leading-6 text-[var(--lp-ink)]">
                      <Icon size={18} strokeWidth={1.25} aria-hidden="true" className="shrink-0 text-[var(--lp-accent)]" />
                      {item}
                    </li>
                  );
                })}
              </ul>
              {section.driveNote && <p className={`mt-3 ${lpSmall}`}>{section.driveNote}</p>}
            </div>
            <div>
              <h3 className={lpLabel}>Nearby</h3>
              <ul className="mt-3 flex flex-wrap gap-2">
                {section.nearby.map((place) => (
                  <li key={place} className={`${lpChip} border-[var(--lp-line-strong)]/50! bg-[var(--lp-paper)]`}>{place}</li>
                ))}
              </ul>
            </div>
          </div>
          {/* Pins open Google Maps in a new tab. No embed, so nothing heavy loads on an ad page. */}
          <div>
            <h3 className={lpLabel}>{section.mapPins.length === 1 ? "Find the villa" : "Find each villa"}</h3>
            <ul className={`mt-3 ${lpRuled}`}>
              {section.mapPins.map((pin) => (
                <li key={pin.name}>
                  <a
                    href={pin.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex min-h-12 items-center gap-3 py-3 text-[15px] leading-6 text-[var(--lp-ink)] underline-offset-4 hover:underline"
                  >
                    <MapPin size={18} strokeWidth={1.25} aria-hidden="true" className="shrink-0 text-[var(--lp-accent)]" />
                    <span className="flex-1">
                      {pin.name}
                      <span className="block text-[13px] text-[var(--lp-muted)]">{pin.area}</span>
                    </span>
                    <span className="text-[13px] text-[var(--lp-accent)]">
                      Open in Maps<span className="sr-only"> (opens in a new tab)</span>
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ Rules */

/** Ledger-style term/detail list. Also used on the thank-you page ("Your request"). */
export function RulesList({ rows }: { rows: { rule: string; detail: string }[] }) {
  return (
    <dl className="border-t border-[var(--lp-ink)] text-left">
      {rows.map((row) => (
        <div key={row.rule} className="grid grid-cols-[38%_1fr] items-baseline gap-x-4 border-b border-[var(--lp-line)] py-4">
          <dt className={lpLabel}>{row.rule}</dt>
          <dd className="text-[15px] leading-6 text-[var(--lp-ink)]">{row.detail}</dd>
        </div>
      ))}
    </dl>
  );
}

export function LpRules({ section }: SectionProps<"rules">) {
  return (
    <section className={`bg-[var(--lp-surface)] ${lpSection}`} data-lp-section="rules">
      <div className={`${lpContainer} ${lpSplit}`}>
        <div className={lpSplitHead}>
          <h2 className={lpH2}>{section.heading}</h2>
        </div>
        <div className={lpSplitBody}>
          <RulesList rows={section.rows} />
        </div>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------- FAQ */

export function LpFaq({ section }: SectionProps<"faq">) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: section.items.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a },
    })),
  };
  return (
    <section className={lpSection} data-lp-section="faq">
      <div className={`${lpContainer} ${lpSplit}`}>
        <div className={lpSplitHead}>
          <h2 className={lpH2}>{section.heading}</h2>
        </div>
        <div className={lpSplitBody}>
          {section.items.map((item, index) => (
            <details
              key={item.q}
              open={index === 0}
              className="group border-t border-[var(--lp-line)] first:border-[var(--lp-ink)] last:border-b"
            >
              <summary
                className={`flex w-full cursor-pointer list-none items-start justify-between gap-6 py-5 text-left [&::-webkit-details-marker]:hidden ${lpFocus}`}
              >
                <span className={`${lpDisplay} text-lg leading-[26px] text-[var(--lp-ink)] lg:text-xl lg:leading-7`}>{item.q}</span>
                <Plus
                  size={18}
                  strokeWidth={1.25}
                  aria-hidden="true"
                  className="mt-1 shrink-0 text-[var(--lp-ink)] transition-transform duration-200 ease-out group-open:rotate-45 motion-reduce:transition-none"
                />
              </summary>
              <p className="max-w-[62ch] pb-6 text-[15px] leading-6 text-[var(--lp-ink-2)]">{item.a}</p>
            </details>
          ))}
        </div>
      </div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
    </section>
  );
}

/* -------------------------------------------------------------- Final CTA */

export function LpFinalCta({ page, section }: SectionProps<"finalCta">) {
  return (
    <section
      id="get-price"
      className="scroll-mt-20 bg-[var(--lp-night)] py-14 text-[var(--lp-on-night)] lg:py-24"
      data-lp-section="final-cta"
    >
      <div className={`${lpContainer} grid gap-8 lg:grid-cols-[1fr_440px] lg:grid-rows-[auto_1fr] lg:items-start lg:gap-x-20`}>
        <div>
          <p className={lpEyebrowNight}>{`${page.leadLabel} ${page.villas.length === 1 ? "villa" : "villas"}`}</p>
          <h2 className={`mt-4 ${lpH2} text-[var(--lp-on-night)]!`}>{section.heading}</h2>
          <p className="mt-4 text-[15px] leading-6 text-[var(--lp-on-night-muted)] lg:text-base lg:leading-[26px]">{LP_CONTACT.replyPromise}</p>
        </div>
        <div className="rounded-xs bg-[var(--lp-surface)] p-3.5 text-[var(--lp-ink)] lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:p-7">
          <LeadForm slug={page.slug} surface="final" />
        </div>
        <div className="grid grid-cols-2 gap-2 lg:col-start-1 lg:max-w-[420px] lg:gap-3">
          <WhatsAppLink slug={page.slug} surface="final_cta" message={page.whatsappTemplate({})} className={`${lpBtnWhatsAppLight} px-3!`}>
            <WhatsAppGlyph />
            WhatsApp
          </WhatsAppLink>
          <CallLink slug={page.slug} surface="final_cta" className={`${lpBtnOutlineNight} px-3!`}>
            <Phone size={18} strokeWidth={1.5} aria-hidden="true" />
            Call
          </CallLink>
        </div>
      </div>
    </section>
  );
}

/* ----------------------------------------------------------------- Footer */

export function LpFooter({ slug }: { slug: LpSlug }) {
  const footerLabel = "block text-[11px] font-medium uppercase leading-4 tracking-[0.18em] text-[var(--lp-on-night-muted)]";
  const small = `inline-flex min-h-12 items-center underline decoration-[var(--lp-on-night-muted)]/50 decoration-1 underline-offset-4 transition-colors duration-200 hover:text-[var(--lp-on-night)] hover:decoration-[var(--lp-on-night)] motion-reduce:transition-none ${lpFocusNight}`;
  return (
    <footer
      className="border-t border-[var(--lp-line-night)] bg-[var(--lp-night)] pb-28 pt-12 text-[13px] leading-5 text-[var(--lp-on-night-muted)] lg:pb-12"
      data-lp-section="footer"
    >
      <div className={lpContainer}>
        <div className="grid gap-8 lg:grid-cols-12 lg:gap-x-10">
          <div className="lg:col-span-4">
            <div className="flex items-center gap-3">
              <Image src="/images/stay-willas-emblem.webp" alt="" width={32} height={32} loading="lazy" />
              <span className={`${lpDisplay} text-xl leading-7 text-[var(--lp-on-night)]`}>Stay Willas</span>
            </div>
            <p className="mt-4">A real person replies within minutes.</p>
          </div>
          <address className="not-italic lg:col-span-5">
            <span className={footerLabel}>Office</span>
            <span className="mt-2 block max-w-[38ch]">{LP_CONTACT.address}</span>
          </address>
          <div className="lg:col-span-3">
            <span className={footerLabel}>Contact</span>
            <div className="mt-1 flex flex-col items-start">
              <CallLink slug={slug} surface="footer" className={lpLinkNight}>{LP_CONTACT.phoneDisplay}</CallLink>
              <a href={`mailto:${LP_CONTACT.email}`} className={small}>{LP_CONTACT.email}</a>
            </div>
          </div>
        </div>
        <nav aria-label="Policies" className="mt-8 flex flex-wrap items-center gap-x-3 border-t border-[var(--lp-line-night)] pt-2 text-xs">
          <a href="/privacy" className={small}>Privacy</a>
          <span aria-hidden="true">·</span>
          <a href="/terms" className={small}>Terms</a>
          <span aria-hidden="true">·</span>
          <a href="/cancellation-policy" className={small}>Cancellation policy</a>
        </nav>
      </div>
    </footer>
  );
}
