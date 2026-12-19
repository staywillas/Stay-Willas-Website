"use client";

import type { ReactNode } from "react";
import { LP_CONTACT } from "@/data/lp/shared";
import type { LpSlug } from "@/data/lp/types";
import { encodeWhatsAppMessage } from "@/lib/whatsapp";
import { trackLpCall, trackLpWhatsApp } from "@/lib/lp-tracking";

export function whatsappHref(message: string) {
  return `https://wa.me/${LP_CONTACT.whatsappNumber}?text=${encodeWhatsAppMessage(message)}`;
}

export function WhatsAppLink({
  slug,
  surface,
  message,
  className,
  children,
  ariaLabel,
}: {
  slug: LpSlug;
  surface: string;
  message: string;
  className?: string;
  children: ReactNode;
  /** Accessible name for icon-only buttons. */
  ariaLabel?: string;
}) {
  return (
    <a
      href={whatsappHref(message)}
      aria-label={ariaLabel}
      target="_blank"
      rel="noopener noreferrer"
      className={className}
      data-lp-surface={surface}
      onClick={() => trackLpWhatsApp(slug, surface)}
    >
      {children}
    </a>
  );
}

export function CallLink({
  slug,
  surface,
  className,
  children,
  ariaLabel,
}: {
  slug: LpSlug;
  surface: string;
  className?: string;
  children: ReactNode;
  /** Accessible name for icon-only buttons. */
  ariaLabel?: string;
}) {
  return (
    <a href={LP_CONTACT.phoneHref} aria-label={ariaLabel} className={className} onClick={() => trackLpCall(slug, surface)}>
      {children}
    </a>
  );
}
