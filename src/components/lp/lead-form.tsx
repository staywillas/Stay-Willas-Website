"use client";

import { useEffect, useId, useRef, useState, type FormEvent, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { useRouter } from "next/router";
import { AlertCircle, ChevronDown, Loader2 } from "lucide-react";
import { sendLpLead } from "./send-lead";
import { LP_CONTACT } from "@/data/lp/shared";
import { getLpPage } from "@/data/lp";
import type { LpSlug } from "@/data/lp/types";
import { getLpAttribution, lpLeadSent, trackLpLead } from "@/lib/lp-tracking";
import { WhatsAppLink } from "./lp-links";
import {
  WhatsAppGlyph,
  lpBtnPrimary,
  lpBtnWhatsApp,
  lpChip,
  lpChipBtn,
  lpFieldError,
  lpFieldLabel,
  lpFocus,
  lpInput,
  lpLabel,
  lpLedger,
  lpLedgerRow,
  lpSelect,
} from "./lp-ui";

/** sessionStorage key read by the thank-you page to echo the visitor's details. */
export const LP_LEAD_STORAGE_KEY = "lp:lead";

export type LpStoredLead = {
  slug: LpSlug;
  checkIn: string;
  checkOut: string;
  guests: string;
  occasion?: string;
  villa?: string;
  /** e.g. "+91 98••• ••310"; the full number never leaves the form. */
  phoneMasked: string;
};

type Field = "checkIn" | "checkOut" | "guests" | "name" | "phone";
type Errors = Partial<Record<Field, string>>;

/** Today's date in the visitor's time zone, as yyyy-mm-dd (toISOString would give the UTC date). */
function localDate(offsetDays = 0, from?: string) {
  const d = from ? new Date(`${from}T00:00:00`) : new Date();
  d.setDate(d.getDate() + offsetDays);
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}

function cleanPhone(value: string) {
  return value.replace(/\D/g, "").replace(/^(?:91|0)(?=\d{10}$)/, "");
}

/** The server drops < and > too, because the lead email is HTML. */
function cleanName(value: string) {
  return value.replace(/[<>]/g, "").replace(/\s+/g, " ").trim();
}

function maskPhone(digits: string) {
  return `+91 ${digits.slice(0, 2)}••• ••${digits.slice(7)}`;
}

function validate(values: { checkIn: string; checkOut: string; guests: string; name: string; phone: string }): Errors {
  const errors: Errors = {};
  if (!values.checkIn) errors.checkIn = "Pick your check-in date";
  // The picker's min doesn't stop typed dates.
  else if (values.checkIn < localDate()) errors.checkIn = "Pick a date from today onwards";
  if (!values.checkOut) errors.checkOut = "Pick your check-out date";
  else if (values.checkIn && values.checkOut <= values.checkIn) errors.checkOut = "Check-out must be after check-in";
  if (!values.guests) errors.guests = "Choose the number of guests";
  // One letter in any script is enough; digits or symbols alone are not a name.
  if (!/\p{L}/u.test(cleanName(values.name))) errors.name = "Enter your name";
  const digits = cleanPhone(values.phone);
  if (digits.length !== 10) errors.phone = "Enter a 10-digit mobile number";
  else if (!/^[6-9]/.test(digits)) errors.phone = "Enter a valid Indian mobile number";
  return errors;
}

/** One ledger cell: the control fills it, the label sits in its top-left corner, the error stays inside. */
function FieldShell({ id, label, error, children }: { id: string; label: string; error?: string; children: ReactNode }) {
  return (
    <div className={`relative min-w-0 ${error ? "bg-[var(--lp-danger-bg)]" : ""}`}>
      {children}
      <label htmlFor={id} className={lpFieldLabel}>{label}</label>
      {error && (
        <p id={`${id}-err`} role="alert" className={lpFieldError}>{error}</p>
      )}
    </div>
  );
}

/**
 * The lead form (dates, guests, name, mobile) used in the hero, the final CTA
 * and the villa popup. Karjat adds optional occasion chips. On success it fires
 * the lead conversion, stores the details for the thank-you page in
 * sessionStorage ("lp:lead") and navigates to /lp/thank-you?from={slug}.
 */
export default function LeadForm({
  slug,
  surface,
  villaName,
  stackOnDesktop = false,
  submitSlot,
}: {
  slug: LpSlug;
  surface: "hero" | "final" | "popup";
  villaName?: string;
  /** Hero card on desktop: one field per row. */
  stackOnDesktop?: boolean;
  /** Renders the buttons into this element instead (the popup's sticky footer). */
  submitSlot?: HTMLElement | null;
}) {
  const page = getLpPage(slug)!;
  const router = useRouter();
  const formId = useId();
  const formRef = useRef<HTMLFormElement>(null);
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [guests, setGuests] = useState("");
  const [occasion, setOccasion] = useState("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [errors, setErrors] = useState<Errors>({});
  const [attempted, setAttempted] = useState(false);
  const [failed, setFailed] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  // Spam signals checked by the server: a field only bots fill, and how long the form was open.
  const [honeypot, setHoneypot] = useState("");
  const mountedAt = useRef(0);
  useEffect(() => {
    mountedAt.current = Date.now();
    // Coming back from the thank-you page can restore this page as it was left, with the button still busy.
    const onShow = (event: PageTransitionEvent) => event.persisted && setSubmitting(false);
    window.addEventListener("pageshow", onShow);
    return () => window.removeEventListener("pageshow", onShow);
  }, []);

  const today = localDate();
  const idPrefix = `lp-${surface}-${formId.replace(/[^a-zA-Z0-9]/g, "")}`;
  const ids = {
    checkIn: `${idPrefix}-in`,
    checkOut: `${idPrefix}-out`,
    guests: `${idPrefix}-guests`,
    name: `${idPrefix}-name`,
    phone: `${idPrefix}-phone`,
  } satisfies Record<Field, string>;

  // After the first submit, re-validate as the visitor fixes things.
  const update = (next: Partial<Record<Field, string>>) => {
    const values = { checkIn, checkOut, guests, name, phone, ...next };
    if (attempted) setErrors(validate(values));
  };

  const datesText = checkIn && checkOut ? `${checkIn} to ${checkOut}` : undefined;
  const whatsappMessage = page.whatsappTemplate({
    dates: datesText,
    guests: guests || undefined,
    villa: villaName,
    occasion: occasion || undefined,
  });

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (submitting) return;
    setAttempted(true);
    setFailed(false);
    const found = validate({ checkIn, checkOut, guests, name, phone });
    setErrors(found);
    const firstBad = (Object.keys(ids) as Field[]).find((key) => found[key]);
    if (firstBad) {
      document.getElementById(ids[firstBad])?.focus();
      return;
    }

    const digits = cleanPhone(phone);
    setSubmitting(true);
    try {
      const result = await sendLpLead({
        name: cleanName(name),
        phone: `+91 ${digits}`,
        villaName: villaName || `${page.leadLabel} ${page.villas.length === 1 ? "villa" : "villas"} (landing page)`,
        checkIn,
        checkOut,
        guests,
        message: [`Landing page: ${page.path}`, `Form: ${surface}`, occasion && `Occasion: ${occasion}`]
          .filter(Boolean)
          .join(" | "),
        attribution: getLpAttribution(),
        spam: { honeypot, elapsedMs: mountedAt.current ? Date.now() - mountedAt.current : 0 },
      });

      if (!result.success) {
        // The server rejected the number: show it on the field; anything else gets the WhatsApp fallback.
        if (/mobile/i.test(result.error)) {
          setErrors({ phone: result.error });
          document.getElementById(ids.phone)?.focus();
        } else {
          setFailed(true);
        }
        setSubmitting(false);
        return;
      }

      // Our own lead events fire here, on submit; the thank-you page does not fire them again.
      // Ignored (spam) and duplicate submissions still reach thank-you but don't count again.
      const isNewLead = Boolean(result.leadId && !result.ignored && !result.duplicate);
      if (result.leadId && isNewLead) trackLpLead(slug, result.leadId);
      const stored: LpStoredLead = {
        slug,
        checkIn,
        checkOut,
        guests,
        ...(occasion ? { occasion } : {}),
        ...(villaName ? { villa: villaName } : {}),
        phoneMasked: maskPhone(digits),
      };
      try {
        sessionStorage.setItem(LP_LEAD_STORAGE_KEY, JSON.stringify(stored));
      } catch {
        // Storage blocked (private mode): the thank-you page shows its generic version.
      }
      const thankYou = `/lp/thank-you?from=${slug}`;
      if (isNewLead) {
        // Full page load: the Google tag's own settings count a lead only when the thank-you page really loads.
        await lpLeadSent();
        window.location.assign(thankYou);
      } else {
        router.push(thankYou);
      }
    } catch {
      setFailed(true);
      setSubmitting(false);
    }
  }

  const describedBy = (field: Field) => (errors[field] ? `${ids[field]}-err` : undefined);
  // Empty date / select values read as placeholders.
  const empty = (value: string) => (value ? "" : "text-[var(--lp-muted)]!");
  // Hero card on desktop: one field per row.
  const stack = stackOnDesktop ? "lg:grid-cols-1 lg:divide-x-0 lg:divide-y" : "";
  const row2 = `${lpLedgerRow} grid-cols-2 ${stack}`;
  const row3 = `${lpLedgerRow} grid-cols-[2fr_3fr] ${stack}`;

  const submitButton = (
    <button
      type="submit"
      form={submitSlot ? formId : undefined}
      disabled={submitting}
      aria-busy={submitting}
      className={`${lpBtnPrimary} h-13! w-full ${surface === "popup" ? "px-2! max-[429px]:tracking-[0.06em]!" : ""}`}
    >
      {submitting ? (
        <>
          <Loader2 size={16} className="motion-safe:animate-spin" aria-hidden="true" />
          Checking…
        </>
      ) : (
        surface === "popup" ? "Submit & Get Price" : page.form.button
      )}
    </button>
  );
  // The popup pairs the submit button with WhatsApp; elsewhere WhatsApp is the text link below.
  const actions = surface === "popup" ? (
    <div className="grid grid-cols-[1.6fr_1fr] gap-2">
      {submitButton}
      <WhatsAppLink slug={slug} surface="popup_form" message={whatsappMessage} className={`${lpBtnWhatsApp} h-13! w-full gap-1.5! px-2! tracking-[0.06em]!`}>
        <WhatsAppGlyph /> WhatsApp
      </WhatsAppLink>
    </div>
  ) : submitButton;

  return (
    <form
      id={formId}
      ref={formRef}
      onSubmit={onSubmit}
      noValidate
      className="lp-form grid"
      aria-label="Get price and availability"
    >
      {/* Honeypot: off-screen (not display:none, which some bots skip), hidden from people and screen readers. */}
      <div aria-hidden="true" className="pointer-events-none absolute -left-[9999px] top-auto h-px w-px overflow-hidden">
        <label htmlFor={`${idPrefix}-company`}>Company</label>
        <input
          id={`${idPrefix}-company`}
          name="company"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={honeypot}
          onChange={(e) => setHoneypot(e.target.value)}
        />
      </div>

      {villaName && (
        <p className={`${lpChip} mb-2.5 w-fit max-w-full bg-[var(--lp-tint)]`}>
          <span className="text-[var(--lp-muted)]">Villa:</span>
          <span className="truncate font-medium text-[var(--lp-ink)]">{villaName}</span>
        </p>
      )}

      <div className={lpLedger}>
      <div className={row2}>
        <FieldShell id={ids.checkIn} label="Check-in" error={errors.checkIn}>
          <input
            id={ids.checkIn}
            type="date"
            min={today}
            value={checkIn}
            suppressHydrationWarning
            onChange={(e) => {
              const value = e.target.value;
              setCheckIn(value);
              // Keep check-out valid: at least one night after check-in.
              const nextOut = checkOut && value && checkOut <= value ? "" : checkOut;
              if (nextOut !== checkOut) setCheckOut(nextOut);
              update({ checkIn: value, checkOut: nextOut });
            }}
            aria-invalid={!!errors.checkIn}
            aria-describedby={describedBy("checkIn")}
            className={`${lpInput} ${empty(checkIn)}`}
            required
          />
        </FieldShell>
        <FieldShell id={ids.checkOut} label="Check-out" error={errors.checkOut}>
          <input
            id={ids.checkOut}
            type="date"
            min={checkIn ? localDate(1, checkIn) : localDate(1)}
            value={checkOut}
            suppressHydrationWarning
            onChange={(e) => {
              setCheckOut(e.target.value);
              update({ checkOut: e.target.value });
            }}
            aria-invalid={!!errors.checkOut}
            aria-describedby={describedBy("checkOut")}
            className={`${lpInput} ${empty(checkOut)}`}
            required
          />
        </FieldShell>
      </div>

      <div className={row3}>
        <FieldShell id={ids.guests} label="Guests" error={errors.guests}>
          <select
            id={ids.guests}
            value={guests}
            onChange={(e) => {
              setGuests(e.target.value);
              update({ guests: e.target.value });
            }}
            aria-invalid={!!errors.guests}
            aria-describedby={describedBy("guests")}
            className={`${lpSelect} ${empty(guests)}`}
            required
          >
            <option value="">Select</option>
            {page.form.guestOptions.map((option) => (
              <option key={option} value={option}>{option}</option>
            ))}
          </select>
          <ChevronDown size={16} strokeWidth={1.5} aria-hidden="true" className="pointer-events-none absolute right-3 top-[34px] -translate-y-1/2 text-[var(--lp-muted)]" />
        </FieldShell>
        <FieldShell id={ids.name} label="Name" error={errors.name}>
          <input
            id={ids.name}
            type="text"
            autoComplete="name"
            autoCapitalize="words"
            maxLength={60}
            value={name}
            onChange={(e) => {
              setName(e.target.value);
              update({ name: e.target.value });
            }}
            aria-invalid={!!errors.name}
            aria-describedby={describedBy("name")}
            className={lpInput}
            required
          />
        </FieldShell>
      </div>

      <div className={lpLedgerRow}>
        <FieldShell id={ids.phone} label="Mobile number" error={errors.phone}>
          <span aria-hidden="true" className="pointer-events-none absolute left-3 top-6 text-base leading-[26px] text-[var(--lp-muted)]">+91</span>
          <input
            id={ids.phone}
            type="tel"
            inputMode="numeric"
            autoComplete="tel-national"
            maxLength={10}
            value={phone}
            onChange={(e) => {
              const value = e.target.value.replace(/[^\d]/g, "").slice(0, 10);
              setPhone(value);
              update({ phone: value });
            }}
            aria-invalid={!!errors.phone}
            aria-describedby={describedBy("phone")}
            className={`${lpInput} pl-[46px]!`}
            required
          />
        </FieldShell>
      </div>
      </div>

      {page.form.occasions && (
        <fieldset className="mt-2.5 min-w-0">
          <legend className={lpLabel}>Occasion (optional)</legend>
          {/* p-1 leaves room for the chips' 48px hit areas inside the scroller. */}
          <div className="-mx-1 flex gap-2 overflow-x-auto p-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {page.form.occasions.map((item) => {
              const selected = occasion === item;
              return (
                <button
                  key={item}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => setOccasion(selected ? "" : item)}
                  className={`${lpChipBtn} relative after:absolute after:inset-x-0 after:-inset-y-1 after:content-['']`}
                >
                  {item}
                </button>
              );
            })}
          </div>
        </fieldset>
      )}

      {failed && (
        <div role="alert" className="mt-2.5 grid gap-2.5 rounded-xs border border-[var(--lp-danger)]/30 bg-[var(--lp-danger-bg)] p-3">
          <p className="flex items-start gap-2 text-[13px] leading-5 text-[var(--lp-danger)]">
            <AlertCircle size={16} strokeWidth={1.75} className="mt-0.5 shrink-0" aria-hidden="true" />
            Couldn&apos;t send. Message us on WhatsApp instead
          </p>
          <WhatsAppLink slug={slug} surface={`${surface}_form_error`} message={whatsappMessage} className={`${lpBtnWhatsApp} w-full`}>
            <WhatsAppGlyph /> Send on WhatsApp
          </WhatsAppLink>
        </div>
      )}

      {submitSlot ? createPortal(actions, submitSlot) : <div className={page.form.occasions ? "mt-1.5" : "mt-2.5"}>{actions}</div>}

      <div className="mt-2 grid justify-items-center text-center">
        <p className={`${lpLabel} text-[10px] tracking-[0.12em] max-[389px]:tracking-[0.05em]`}>{LP_CONTACT.replyPromise}</p>
        {surface !== "popup" && <p className="text-[13px]">
          <WhatsAppLink
            slug={slug}
            surface={`${surface}_form`}
            message={whatsappMessage}
            className={`inline-flex min-h-12 items-center gap-1.5 text-[13px] text-[var(--lp-wa-deep)] underline decoration-1 underline-offset-4 transition-colors duration-200 hover:text-[var(--lp-ink)] motion-reduce:transition-none ${lpFocus}`}
          >
            <WhatsAppGlyph size={15} /> or Chat on WhatsApp
          </WhatsAppLink>
        </p>}
      </div>
    </form>
  );
}
