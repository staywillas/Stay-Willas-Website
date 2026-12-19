"use client";

import { useEffect, useState } from "react";
import { format, isValid, parseISO } from "date-fns";
import { Check, Phone } from "lucide-react";
import Image from "./lp-image";
import { getLpPage, LP_CONTACT, LP_PAGES } from "@/data/lp";
import { CallLink, WhatsAppLink } from "./lp-links";
import {
  WhatsAppGlyph,
  LP_THEME,
  lpBtnIconWa,
  lpBtnWhatsApp,
  lpContainer,
  lpDisplay,
  lpFocus,
  lpH2,
  lpLabel,
  lpLead,
  lpLink,
  lpNarrow,
  lpPhoto,
  lpRoot,
} from "./lp-ui";
import { LpFooter, RulesList, StepsList } from "./sections-bottom";

/** Shape the lead form writes to sessionStorage["lp:lead"] just before redirecting here. */
type StoredLead = {
  slug?: string;
  checkIn?: string;
  checkOut?: string;
  guests?: string;
  occasion?: string;
  villa?: string;
  phoneMasked?: string;
};

const LEAD_KEY = "lp:lead";

function formatDate(value?: string) {
  if (!value) return undefined;
  const date = parseISO(value);
  return isValid(date) ? format(date, "d MMM yyyy") : undefined;
}

function readLead(): StoredLead | null {
  try {
    const raw = window.sessionStorage.getItem(LEAD_KEY);
    if (!raw) return null;
    const value: unknown = JSON.parse(raw);
    if (!value || typeof value !== "object") return null;
    const lead: StoredLead = {};
    for (const key of ["slug", "checkIn", "checkOut", "guests", "occasion", "villa", "phoneMasked"] as const) {
      const field = (value as Record<string, unknown>)[key];
      if (typeof field === "string" && field) lead[key] = field.slice(0, 80);
    }
    return lead;
  } catch {
    return null;
  }
}

/**
 * Thank-you page after an /lp form submit. The lead conversion fires on submit,
 * so nothing is tracked as a conversion here. The URL carries only the page slug;
 * the echoed details come from sessionStorage (never the query string).
 */
export default function ThankYou({ from }: { from?: string }) {
  const [lead, setLead] = useState<StoredLead | null>(null);

  useEffect(() => {
    // Read after mount: sessionStorage is client-only and the server render must stay generic.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setLead(readLead());
  }, []);

  const page = getLpPage(from) ?? getLpPage(lead?.slug) ?? LP_PAGES["villas-in-lonavala"];
  // Only echo details that belong to this page's form.
  const details = lead && (!lead.slug || lead.slug === page.slug) ? lead : null;

  const checkIn = formatDate(details?.checkIn);
  const checkOut = formatDate(details?.checkOut);
  const dates = checkIn && checkOut ? `${checkIn} to ${checkOut}` : undefined;
  const message = page.whatsappTemplate({ dates, guests: details?.guests, villa: details?.villa, occasion: details?.occasion });

  const rows = details
    ? [
        { rule: "Dates", detail: dates },
        { rule: "Guests", detail: details.guests },
        { rule: "Occasion", detail: details.occasion },
        { rule: "Villa", detail: details.villa },
        { rule: "Mobile", detail: details.phoneMasked },
      ].filter((row): row is { rule: string; detail: string } => Boolean(row.detail))
    : [];

  const stepsSection = page.sections.find((s) => s.type === "steps");
  const steps = stepsSection?.type === "steps" ? stepsSection.steps : [];

  return (
    <div className={`${lpRoot} ${LP_THEME[page.slug] ?? ""}`} data-lp={page.slug} data-lp-thank-you={page.slug}>
      <header className="sticky top-0 z-40 h-13 border-b border-[var(--lp-line)] bg-[var(--lp-surface)]/90 backdrop-blur lg:h-16">
        <div className={`${lpContainer} flex h-full items-center justify-between gap-3`}>
          <span className="flex items-center gap-2.5">
            <Image src="/images/stay-willas-emblem.webp" alt="" width={32} height={32} priority className="h-7 w-auto lg:h-8" />
            <span className={`${lpDisplay} text-[17px] tracking-[0.02em] text-[var(--lp-ink)]`}>Stay Willas</span>
          </span>
          <WhatsAppLink
            slug={page.slug}
            surface="thank_you_header"
            message={message}
            className={`${lpBtnIconWa} h-9 w-auto px-3 text-[11px]`}
          >
            <WhatsAppGlyph size={16} />
            <span className="max-[359px]:sr-only">WhatsApp</span>
          </WhatsAppLink>
        </div>
      </header>

      <main className={`${lpNarrow} pb-16 pt-10 lg:pb-24 lg:pt-16`}>
        <span aria-hidden="true" className="grid size-11 place-items-center rounded-xs bg-[var(--lp-primary)] text-[var(--lp-surface)]">
          <Check size={22} strokeWidth={1.75} />
        </span>
        <h1 className={`${lpDisplay} mt-6 text-[30px] leading-[34px] tracking-[-0.01em] text-balance text-[var(--lp-ink)] lg:text-[44px] lg:leading-[50px]`}>
          Thanks, we&apos;ve got your dates.
        </h1>
        <p className={`${lpLead} mt-3`}>We&apos;ll send the exact price on WhatsApp within 10 minutes.</p>

        <WhatsAppLink slug={page.slug} surface="thank_you" message={message} className={`${lpBtnWhatsApp} mt-8 h-13! w-full px-3! max-[389px]:tracking-[0.08em] [&_svg]:shrink-0`}>
          <WhatsAppGlyph />
          Get my price on WhatsApp now
        </WhatsAppLink>
        <CallLink slug={page.slug} surface="thank_you" className={`${lpLink} mt-2 min-h-12`}>
          <Phone size={15} strokeWidth={1.5} aria-hidden="true" />
          or call {LP_CONTACT.phoneDisplay}
        </CallLink>

        {rows.length > 0 && (
          <section aria-labelledby="ty-details" className="mt-14">
            <h2 id="ty-details" className={`${lpLabel} mb-3`}>Your request</h2>
            <RulesList rows={rows} />
            {details?.phoneMasked && (
              <p className="mt-3 text-[13px] leading-5 text-[var(--lp-muted)]">
                Wrong number?{" "}
                <a
                  href={`${page.path}#get-price`}
                  className={`inline-flex min-h-11 items-center font-medium text-[var(--lp-ink)] underline decoration-[var(--lp-line-strong)] decoration-1 underline-offset-4 transition-colors duration-200 hover:text-[var(--lp-primary)] hover:decoration-[var(--lp-primary)] motion-reduce:transition-none ${lpFocus}`}
                >
                  Edit
                </a>
              </p>
            )}
          </section>
        )}

        {steps.length > 0 && (
          <section aria-labelledby="ty-next" className="mt-14">
            <h2 id="ty-next" className={lpH2}>What happens next</h2>
            <div className="mt-8">
              <StepsList steps={steps} doneCount={1} />
            </div>
          </section>
        )}

        <section aria-labelledby="ty-wait" className="mt-14">
          <h2 id="ty-wait" className={lpH2}>While you wait</h2>
          <ul className="mt-8 border-t border-[var(--lp-ink)]">
            {page.villas.slice(0, 3).map((villa) => (
              <li key={villa.id} className="border-b border-[var(--lp-line)]">
                <WhatsAppLink
                  slug={page.slug}
                  surface="thank_you_villa"
                  message={page.whatsappTemplate({ dates, guests: details?.guests, villa: villa.name, occasion: details?.occasion })}
                  className={`group grid grid-cols-[72px_1fr] items-center gap-4 py-4 ${lpFocus}`}
                >
                  <span className="relative block size-[72px] overflow-hidden">
                    <Image src={villa.photos[0].src} alt={villa.photos[0].alt} fill loading="lazy" sizes="72px" className={lpPhoto} />
                  </span>
                  <span className="min-w-0">
                    <span className={`${lpDisplay} block text-lg leading-6 text-[var(--lp-ink)] transition-colors duration-200 group-hover:text-[var(--lp-primary)] motion-reduce:transition-none`}>
                      {villa.name}
                    </span>
                    <span className="block text-[13px] leading-5 tabular-nums text-[var(--lp-muted)]">{villa.priceFrom}</span>
                    <span className={`${lpLink} min-h-8 text-[var(--lp-wa-deep)] decoration-[var(--lp-wa-deep)]/40 group-hover:decoration-[var(--lp-primary)]`}>
                      <WhatsAppGlyph size={14} /> Ask on WhatsApp
                    </span>
                  </span>
                </WhatsAppLink>
              </li>
            ))}
          </ul>
        </section>
      </main>

      <LpFooter slug={page.slug} />
    </div>
  );
}
