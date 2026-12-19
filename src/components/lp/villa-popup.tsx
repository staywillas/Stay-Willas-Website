"use client";

import { useEffect, useRef, useState } from "react";
import { ExternalLink, Images, Phone, Users, X } from "lucide-react";
import Image from "./lp-image";
import { LP_CONTACT } from "@/data/lp/shared";
import type { LpPageConfig, LpVilla } from "@/data/lp/types";
import LeadForm from "./lead-form";
import { CallLink, WhatsAppLink } from "./lp-links";
import { WhatsAppGlyph, lpBtnOutline, lpBtnWhatsApp, lpEyebrow, lpFocus, lpH3, lpLink, lpPhoto } from "./lp-ui";
import { LpPrice, LpSnapGallery, type LpPopupStep } from "./sections-top";

/** What the popup shows: a villa (details or form step), or the plain form (sticky bar "Get Price"). */
export type LpPopupState = { villa: LpVilla | null; step: LpPopupStep } | null;

/**
 * Villa details and enquiry open in a popup on the same page, never a new page
 * (wireframe rule). Bottom sheet on mobile, centred two-column card on desktop.
 * Native <dialog> gives the focus trap, inert background and Esc to close; this
 * adds backdrop close, body scroll lock and focus return.
 */
export default function VillaPopup({
  page,
  state,
  onClose,
  onStepChange,
}: {
  page: LpPageConfig;
  state: LpPopupState;
  onClose: () => void;
  onStepChange: (step: LpPopupStep) => void;
}) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const returnFocus = useRef<HTMLElement | null>(null);
  const [footer, setFooter] = useState<HTMLDivElement | null>(null);
  const open = state !== null;

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) {
      returnFocus.current = document.activeElement as HTMLElement | null;
      dialog.showModal();
    }
    if (!open && dialog.open) dialog.close();
  }, [open]);

  // Lock page scroll while open, then hand focus back to the trigger.
  useEffect(() => {
    if (!open) return;
    const root = document.documentElement;
    const previous = root.style.overflow;
    root.style.overflow = "hidden";
    return () => {
      root.style.overflow = previous;
      const target = returnFocus.current;
      returnFocus.current = null;
      if (target && document.contains(target)) target.focus({ preventScroll: true });
    };
  }, [open]);

  // New villa or step: start at the top of the sheet.
  useEffect(() => {
    scrollRef.current?.scrollTo({ top: 0 });
  }, [state?.villa, state?.step]);

  const villa = state?.villa ?? null;
  const step = state?.step ?? "form";
  const showDetails = villa !== null && step === "details";
  const title = villa ? villa.name : "Check price for your dates";

  return (
    <dialog
      ref={dialogRef}
      onClose={onClose}
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onClick={(event) => event.target === dialogRef.current && onClose()}
      aria-labelledby="lp-popup-title"
      className={[
        // Mobile: bottom sheet.
        "fixed inset-x-0 bottom-0 top-auto m-0 h-fit max-h-[92svh] w-full max-w-none overflow-hidden rounded-t-md bg-[var(--lp-surface)] p-0 text-[var(--lp-ink)]",
        "shadow-[0_32px_64px_-24px_rgb(31_27_24/0.4)] backdrop:bg-[var(--lp-night)]/70",
        "open:flex open:flex-col",
        "motion-safe:transition-[translate,opacity] motion-safe:duration-500 motion-safe:ease-[cubic-bezier(0.22,1,0.36,1)] motion-safe:starting:translate-y-8 motion-safe:starting:opacity-0",
        // Desktop: centred card.
        "lg:inset-0 lg:m-auto lg:max-h-[88vh] lg:w-[calc(100%-3rem)] lg:rounded-xs",
        showDetails ? "lg:max-w-[880px]" : "lg:max-w-[480px]",
      ].join(" ")}
    >
      {state && (
        <>
          <div className="flex h-13 shrink-0 items-center justify-between gap-3 border-b border-[var(--lp-line)] pl-5 pr-1 lg:pl-6">
            <div className="flex min-w-0 items-center gap-1">
              {villa && step === "form" && (
                <button
                  type="button"
                  onClick={() => onStepChange("details")}
                  className={`${lpLink} shrink-0`}
                >
                  <Images size={16} strokeWidth={1.5} aria-hidden="true" /> Photos &amp; details
                </button>
              )}
              {villa && step === "details" && (
                <span className={`${lpEyebrow} min-w-0`}><span className="truncate">{villa.tags[0]}</span></span>
              )}
              {!villa && (
                <span className={lpEyebrow}>{page.leadLabel} {page.villas.length === 1 ? "villa" : "villas"}</span>
              )}
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close"
              className={`grid size-11 shrink-0 place-items-center rounded-xs text-[var(--lp-ink)] transition-colors duration-200 hover:bg-[var(--lp-sunk)] motion-reduce:transition-none ${lpFocus}`}
            >
              <X size={20} strokeWidth={1.5} aria-hidden="true" />
            </button>
          </div>

          <div ref={scrollRef} className="min-h-0 flex-1 overflow-y-auto overscroll-contain">
            <div className={showDetails ? "lg:grid lg:grid-cols-[1.1fr_1fr]" : ""}>
              {showDetails && villa && (
                <div className="lg:border-r lg:border-[var(--lp-line)] lg:p-6">
                  <LpSnapGallery
                    photos={villa.photos}
                    sizes="(min-width:1024px) 460px, 100vw"
                    className="aspect-[3/2]"
                  />
                  <div className="px-5 pb-6 pt-5 lg:px-0 lg:pb-0">
                    <h2 id="lp-popup-title" className={lpH3}>
                      {villa.name}
                    </h2>
                    <p className="mt-2 text-sm leading-[22px] text-[var(--lp-ink-2)]">{villa.summary}</p>
                    <p className="mt-3 flex items-center gap-1.5 text-[13px] leading-5 text-[var(--lp-muted)]">
                      <Users size={14} strokeWidth={1.5} className="text-[var(--lp-accent)]" aria-hidden="true" />
                      {villa.sleeps}
                    </p>
                    <LpPrice villa={villa} className="mt-4 border-t border-[var(--lp-line)] pt-4" />
                    <ul className="mt-5 grid grid-cols-2 gap-x-6" aria-label={`${villa.name} details`}>
                      {villa.details.map((detail) => (
                        <li key={detail} className="border-t border-[var(--lp-line)] py-2.5 text-[13px] leading-5 text-[var(--lp-ink)]">
                          {detail}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              )}

              <div className="px-5 pb-6 lg:p-6">
                {villa && !showDetails && (
                  <div className="mt-5 flex items-center gap-4 lg:mt-0">
                    <div className="relative size-16 shrink-0 overflow-hidden">
                      <Image src={villa.photos[0].src} alt="" fill sizes="64px" loading="lazy" className={lpPhoto} />
                    </div>
                    <LpPrice villa={villa} />
                  </div>
                )}
                {showDetails ? (
                  <h3 className={`${lpH3} border-t border-[var(--lp-ink)] pt-5 lg:border-0 lg:pt-0`}>
                    Check price for your dates
                  </h3>
                ) : (
                  <>
                    <h2 id="lp-popup-title" className={`${lpH3} mt-5`}>
                      {title}
                    </h2>
                    <p className="mt-2 text-sm leading-[22px] text-[var(--lp-ink-2)]">{villa ? villa.summary : LP_CONTACT.replyPromise}</p>
                  </>
                )}

                <div className="mt-5">
                  <LeadForm
                    key={villa?.id ?? "any"}
                    slug={page.slug}
                    surface="popup"
                    villaName={villa?.name}
                    submitSlot={footer}
                  />
                </div>

                <div className="mt-3 grid grid-cols-2 gap-2">
                  <WhatsAppLink
                    slug={page.slug}
                    surface={villa ? `popup_${villa.id}` : "popup"}
                    message={page.whatsappTemplate({ villa: villa?.name })}
                    className={`${lpBtnWhatsApp} w-full px-3!`}
                  >
                    <WhatsAppGlyph /> WhatsApp
                  </WhatsAppLink>
                  <CallLink slug={page.slug} surface="popup" className={`${lpBtnOutline} w-full px-3!`}>
                    <Phone size={16} strokeWidth={1.5} aria-hidden="true" /> Call
                  </CallLink>
                </div>

                {villa && (
                  <p className="mt-3 text-center">
                    <a
                      href={`/villa/${villa.slug}`}
                      target="_blank"
                      rel="noopener"
                      className={`inline-flex min-h-11 items-center gap-1 text-xs text-[var(--lp-muted)] underline decoration-1 underline-offset-4 transition-colors duration-200 hover:text-[var(--lp-ink)] motion-reduce:transition-none ${lpFocus}`}
                    >
                      Full villa page <ExternalLink size={12} aria-hidden="true" />
                      <span className="sr-only">(opens in a new tab)</span>
                    </a>
                  </p>
                )}
              </div>
            </div>
          </div>
        </>
      )}
      {/* Sticky footer: the form's submit button is portalled in here. */}
      <div
        ref={setFooter}
        hidden={!state}
        className={`shrink-0 border-t border-[var(--lp-line)] bg-[var(--lp-surface)] px-5 pb-[max(12px,env(safe-area-inset-bottom))] pt-3 lg:px-6 lg:pb-4 ${
          showDetails ? "lg:grid lg:grid-cols-[1.1fr_1fr] lg:gap-6 lg:[&>*]:col-start-2" : ""
        }`}
      />
    </dialog>
  );
}
