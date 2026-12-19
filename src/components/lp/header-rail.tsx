"use client";

import { useEffect, useState } from "react";
import { Phone } from "lucide-react";
import { LP_CONTACT } from "@/data/lp/shared";
import type { LpPageConfig } from "@/data/lp/types";
import Image from "./lp-image";
import { CallLink, WhatsAppLink } from "./lp-links";
import { WhatsAppGlyph, lpBtnIcon, lpBtnIconWa, lpBtnPrimary, lpContainer, lpDisplay, lpFocus, lpFocusNight } from "./lp-ui";
import { LpHeader } from "./sections-top";

type HeaderProps = { page: LpPageConfig; onGetPrice: () => void };

const logoLink = "flex min-h-11 shrink-0 items-center gap-2.5 rounded-xs";
const wordmark = `${lpDisplay} text-[17px] leading-none tracking-[0.02em] whitespace-nowrap`;

/** True once the element has left through the top of the screen, less `inset` px for the bar that sits there. */
function useScrolledPast(id: string, inset = 0) {
  const [past, setPast] = useState(false);
  useEffect(() => {
    const target = document.getElementById(id);
    if (!target || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(
      (entries) => setPast(!entries[entries.length - 1].isIntersecting),
      { rootMargin: `-${inset}px 0px 0px 0px` },
    );
    observer.observe(target);
    return () => observer.disconnect();
  }, [id, inset]);
  return past;
}

/** Those of the given element ids that cross a band of the screen (default: its middle), in the order given. */
function useOnScreen(ids: string[], band = "-45% 0px -45% 0px"): string[] {
  const key = ids.join(" ");
  const [onScreen, setOnScreen] = useState<string[]>([]);
  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") return;
    const order = key.split(" ");
    const visible = new Set<string>();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) visible.add(entry.target.id);
          else visible.delete(entry.target.id);
        }
        setOnScreen(order.filter((id) => visible.has(id)));
      },
      { rootMargin: band },
    );
    for (const id of order) {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    }
    return () => observer.disconnect();
  }, [key, band]);
  return onScreen;
}

/** A thin band in the upper part of the screen, so a short section is marked as soon as its link lands on it. */
const READING_BAND = "-25% 0px -70% 0px";

/** Links for the sections this page has. */
function chapters(page: LpPageConfig) {
  const why = page.sections.find((section) => section.type === "features" && section.id.startsWith("why-"));
  const has = (type: "villas" | "reviews" | "faq") => page.sections.some((section) => section.type === type);
  return [
    has("villas") && { id: "villas", label: "Villas" },
    why?.type === "features" && { id: why.id, label: "Why us" },
    has("reviews") && { id: "reviews", label: "Reviews" },
    has("faq") && { id: "faq", label: "FAQ" },
  ].filter((link) => !!link);
}

function Emblem({ className = "h-8" }: { className?: string }) {
  return <Image src="/images/stay-willas-emblem.webp" alt="" width={64} height={64} loading="eager" className={`w-auto ${className}`} />;
}

/** For the light bar. Below 1280px WhatsApp is only an icon, to leave room for the section links. */
function HeaderActions({ page, onGetPrice }: HeaderProps) {
  return (
    <div className="flex shrink-0 items-center gap-2">
      <CallLink
        slug={page.slug}
        surface="header"
        ariaLabel={`Call ${LP_CONTACT.phoneDisplay}`}
        className={`${lpBtnIcon} h-10! w-auto! text-[12px]! tracking-[0.04em]! whitespace-nowrap px-3`}
      >
        <Phone size={15} strokeWidth={1.5} aria-hidden="true" />
        {LP_CONTACT.phoneDisplay}
      </CallLink>
      <WhatsAppLink
        slug={page.slug}
        surface="header"
        message={page.whatsappTemplate({})}
        ariaLabel="WhatsApp Us"
        className={`${lpBtnIconWa} h-10! text-[12px]! w-10! xl:w-auto! xl:px-4`}
      >
        <WhatsAppGlyph size={16} />
        <span className="hidden xl:inline">WhatsApp</span>
      </WhatsAppLink>
      <button type="button" onClick={onGetPrice} className={`${lpBtnPrimary} h-10! px-5! text-[12px]!`}>
        Get Price
      </button>
    </div>
  );
}

/** For the dark bar: the number as plain text, WhatsApp as an icon and a small Get Price. */
function HeaderActionsNight({ page, onGetPrice }: HeaderProps) {
  return (
    <div className="flex shrink-0 items-center gap-2">
      <CallLink
        slug={page.slug}
        surface="header"
        ariaLabel={`Call ${LP_CONTACT.phoneDisplay}`}
        className={`inline-flex h-11 items-center rounded-xs px-2 text-[13px] font-medium leading-none whitespace-nowrap tabular-nums text-[var(--lp-on-night)] underline-offset-4 hover:underline ${lpFocusNight}`}
      >
        {LP_CONTACT.phoneDisplay}
      </CallLink>
      <WhatsAppLink
        slug={page.slug}
        surface="header"
        message={page.whatsappTemplate({})}
        ariaLabel="WhatsApp Us"
        className={`grid size-11 place-items-center rounded-xs text-[var(--lp-wa)] hover:bg-[var(--lp-on-night)]/10 ${lpFocusNight}`}
      >
        <WhatsAppGlyph size={19} />
      </WhatsAppLink>
      <button
        type="button"
        onClick={onGetPrice}
        // 36px to look at, 44px to click.
        className={`${lpBtnPrimary} relative h-9! px-4! text-[12px]! focus-visible:outline-[var(--lp-on-night)]! after:absolute after:inset-x-0 after:-inset-y-1 after:content-['']`}
      >
        Get Price
      </button>
    </div>
  );
}

/** Desktop: a light bar with section links, then a slim dark bar once the hero has gone. Phones get LpHeader. */
export default function LpHeaderRail({ page, onGetPrice }: HeaderProps) {
  const past = useScrolledPast("top", 44);
  const links = chapters(page);
  const current = useOnScreen(links.map((link) => link.id), READING_BAND).at(-1);

  return (
    <>
      <LpHeader page={page} />
      <header
        className={`relative z-40 hidden h-16 border-b border-[var(--lp-line)] bg-[var(--lp-surface)] lg:block ${past ? "invisible" : ""}`}
        data-lp-section="header"
        data-header-bar="top"
      >
        <div className={`${lpContainer} flex h-full items-center justify-between gap-4`}>
          <a href="#top" aria-label="Stay Willas, back to top" className={`${logoLink} ${lpFocus}`}>
            <Emblem />
            <span className={`${wordmark} text-[var(--lp-ink)]`}>Stay Willas</span>
          </a>
          <nav aria-label="Sections">
            <ul className="flex gap-1 xl:gap-4">
              {links.map((link) => (
                <li key={link.id}>
                  <a
                    href={`#${link.id}`}
                    className={`inline-flex h-11 items-center rounded-xs px-2.5 text-sm font-medium whitespace-nowrap text-[var(--lp-ink-2)] hover:text-[var(--lp-primary)] ${lpFocus}`}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <HeaderActions page={page} onGetPrice={onGetPrice} />
        </div>
      </header>

      <div
        data-header-bar="rail"
        data-lp-section="header"
        className={`fixed inset-x-0 top-0 z-40 hidden h-11 bg-[var(--lp-night)] transition-[translate,visibility] duration-[250ms] ease-out motion-reduce:transition-none lg:block ${
          past ? "visible translate-y-0" : "invisible -translate-y-full"
        }`}
      >
        <div className={`${lpContainer} flex h-full items-center justify-between gap-4`}>
          <a href="#top" aria-label="Stay Willas, back to top" className={`${logoLink} ${lpFocusNight}`}>
            <Emblem className="h-7" />
            <span className={`${wordmark} text-[var(--lp-on-night)]`}>Stay Willas</span>
          </a>
          <nav aria-label="Sections">
            <ul className="flex gap-2 xl:gap-5">
              {links.map((link) => {
                const active = link.id === current;
                return (
                  <li key={link.id}>
                    <a
                      href={`#${link.id}`}
                      aria-current={active ? "true" : undefined}
                      className={`inline-flex h-11 items-center gap-2 rounded-xs px-3 text-[13px] font-medium whitespace-nowrap hover:text-[var(--lp-on-night)] ${
                        active ? "text-[var(--lp-on-night)]" : "text-[var(--lp-on-night-muted)]"
                      } ${lpFocusNight} focus-visible:-outline-offset-4`}
                    >
                      <span
                        aria-hidden="true"
                        className={`size-1.5 rounded-full bg-[var(--lp-gold-night)] transition-opacity duration-200 ease-out motion-reduce:transition-none ${active ? "opacity-100" : "opacity-0"}`}
                      />
                      {link.label}
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>
          <HeaderActionsNight page={page} onGetPrice={onGetPrice} />
        </div>
        <span aria-hidden="true" className="lp-header-progress pointer-events-none absolute inset-x-0 bottom-0 h-0.5 bg-[var(--lp-gold-night)]" />
      </div>
      {/* No JS: only the dark bar, holding its own space at the top instead of covering the hero. */}
      <noscript>
        <style>{"@media (min-width:1024px){[data-header-bar=top]{display:none!important}[data-header-bar=rail]{position:sticky!important;visibility:visible!important;translate:none!important}}"}</style>
      </noscript>
    </>
  );
}
