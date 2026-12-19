import {
  Baby, Briefcase, Cake, Car, Flame, Leaf, Mountain, Music, PartyPopper, Bath, Soup, ChefHat, Zap, Heart,
  Users, Home, CloudRain, Beer, UtensilsCrossed, Binoculars, Check, Dices, FlameKindling, PawPrint, Trees, WavesLadder,
  type LucideIcon,
} from "lucide-react";

/** Shared tokens for the /lp pages ("Sumi & Washi" spec, section 3). Every hex lives here and nowhere else. */
const LP_BASE_VARS = [
  "[--lp-paper:#F6F2EA]", "[--lp-surface:#FCFAF5]", "[--lp-sunk:#ECE6D9]",
  "[--lp-ink:#1F1B18]", "[--lp-ink-2:#4A433C]", "[--lp-muted:#6B645B]",
  "[--lp-line:#DDD5C7]", "[--lp-line-strong:#8C8272]",
  "[--lp-primary:#8E2F20]", "[--lp-primary-hover:#7A2719]", "[--lp-primary-press:#6A2015]",
  "[--lp-gold:#A8782E]", "[--lp-gold-night:#C9A15B]",
  "[--lp-night:#1F1B18]", "[--lp-night-2:#2B2622]", "[--lp-on-night:#F1EBDD]", "[--lp-on-night-muted:#ADA493]",
  "[--lp-line-night:#4A433C]", "[--lp-wa:#25D366]", "[--lp-wa-deep:#1A7F4B]",
  "[--lp-danger:#A4262C]", "[--lp-danger-bg:#F8ECE8]",
].join(" ");

/** Root class per page: all base variables plus the page's accent and tint (spec 3.2). */
export const LP_THEME: Record<string, string> = {
  "villas-in-lonavala": `${LP_BASE_VARS} [--lp-accent:#374231] [--lp-tint:#E7E9DD]`,
  "villas-near-karjat": `${LP_BASE_VARS} [--lp-accent:#264348] [--lp-tint:#E0E8E7]`,
  "villas-in-igatpuri": `${LP_BASE_VARS} [--lp-accent:#2F4157] [--lp-tint:#E2E7EC]`,
};

export const lpRoot = "lp-root min-h-screen bg-[var(--lp-paper)] font-[family-name:var(--font-lp-sans)] text-[15px] leading-6 text-[var(--lp-ink)] antialiased";

export const lpContainer = "mx-auto w-full max-w-[1200px] px-5 sm:px-8";
export const lpNarrow = "mx-auto w-full max-w-[760px] px-5 sm:px-8";
export const lpSection = "py-16 lg:py-28";
export const lpSplit = "lg:grid lg:grid-cols-12 lg:gap-x-10";
export const lpSplitHead = "lg:col-span-4 lg:sticky lg:top-28 lg:self-start";
export const lpSplitBody = "mt-8 lg:col-span-8 lg:mt-0";

export const lpDisplay = "font-[family-name:var(--font-lp-display)] font-medium";
export const lpH1 = `${lpDisplay} text-[30px] leading-[34px] tracking-[-0.01em] text-balance lg:text-[56px] lg:leading-[60px]`;
export const lpH2 = `${lpDisplay} text-[26px] leading-8 tracking-[-0.005em] text-balance text-[var(--lp-ink)] lg:text-[40px] lg:leading-[46px]`;
export const lpH3 = `${lpDisplay} text-[22px] leading-7 text-[var(--lp-ink)] lg:text-[26px] lg:leading-8`;
export const lpIndex = `${lpDisplay} text-[13px] leading-4 tracking-[0.08em] tabular-nums text-[var(--lp-muted)]`;
export const lpNumeral = `${lpDisplay} text-[40px] leading-none text-[var(--lp-gold)] lg:text-[56px]`;
export const lpLead = "text-base leading-[26px] text-[var(--lp-ink-2)] lg:text-lg lg:leading-[30px]";
export const lpSmall = "text-[13px] leading-5 text-[var(--lp-muted)]";
export const lpRuled = "border-t border-[var(--lp-ink)] divide-y divide-[var(--lp-line)]";
export const lpPhoto = "object-cover saturate-[0.9]";

export const lpFocus = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--lp-ink)]";
export const lpFocusNight = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--lp-on-night)]";

const btnBase = "inline-flex h-12 items-center justify-center gap-2.5 rounded-xs px-6 text-[13px] font-semibold uppercase leading-none tracking-[0.12em] whitespace-nowrap transition-colors duration-200 ease-out motion-reduce:transition-none disabled:cursor-not-allowed disabled:opacity-60";

// Primary: bengara fill. The only filled colour button on paper.
export const lpBtnPrimary = `${btnBase} ${lpFocus} bg-[var(--lp-primary)] text-[var(--lp-surface)] hover:bg-[var(--lp-primary-hover)] active:bg-[var(--lp-primary-press)]`;
// WhatsApp on paper/surface: ink fill, bright green glyph.
export const lpBtnWhatsApp = `${btnBase} ${lpFocus} bg-[var(--lp-ink)] text-[var(--lp-surface)] hover:bg-[var(--lp-ink-2)] [&_svg]:text-[var(--lp-wa)]`;
// WhatsApp on night/accent bands: paper fill, deep green glyph.
export const lpBtnWhatsAppLight = `${btnBase} ${lpFocusNight} bg-[var(--lp-surface)] text-[var(--lp-ink)] hover:bg-[var(--lp-sunk)] [&_svg]:text-[var(--lp-wa-deep)]`;
// Secondary / call.
export const lpBtnOutline = `${btnBase} ${lpFocus} border border-[var(--lp-ink)] bg-transparent text-[var(--lp-ink)] hover:bg-[var(--lp-ink)] hover:text-[var(--lp-surface)]`;
export const lpBtnOutlineNight = `${btnBase} ${lpFocusNight} border border-[var(--lp-on-night)]/40 bg-transparent text-[var(--lp-on-night)] hover:border-[var(--lp-on-night)] hover:bg-[var(--lp-on-night)]/10`;
// 48px square icon buttons (card WhatsApp, sticky bar Call/WhatsApp).
export const lpBtnIcon = `inline-flex size-12 shrink-0 items-center justify-center gap-2 rounded-xs border border-[var(--lp-line-strong)] bg-[var(--lp-surface)] text-[13px] font-semibold uppercase leading-none tracking-[0.12em] text-[var(--lp-ink)] transition-colors duration-200 hover:border-[var(--lp-ink)] motion-reduce:transition-none ${lpFocus}`;
export const lpBtnIconWa = `${lpBtnIcon} [&_svg]:text-[var(--lp-wa-deep)]`;

export const lpLink = `inline-flex min-h-11 items-center gap-1.5 text-[13px] font-medium uppercase tracking-[0.12em] text-[var(--lp-ink)] underline decoration-[var(--lp-line-strong)] decoration-1 underline-offset-[6px] transition-colors duration-200 hover:text-[var(--lp-primary)] hover:decoration-[var(--lp-primary)] motion-reduce:transition-none ${lpFocus}`;
export const lpLinkNight = `inline-flex min-h-11 items-center gap-1.5 text-[13px] font-medium uppercase tracking-[0.12em] text-[var(--lp-on-night)] underline decoration-[var(--lp-on-night)]/40 decoration-1 underline-offset-[6px] transition-colors duration-200 hover:decoration-[var(--lp-on-night)] motion-reduce:transition-none ${lpFocusNight}`;

// Form "ledger": one hairline frame, cells divided by hairlines, borderless inputs.
export const lpLedger = "overflow-hidden rounded-xs border border-[var(--lp-line-strong)] bg-[var(--lp-surface)] divide-y divide-[var(--lp-line)]";
export const lpLedgerRow = "grid divide-x divide-[var(--lp-line)]";
export const lpFieldLabel = "pointer-events-none absolute left-3 top-2.5 text-[10px] font-medium uppercase leading-none tracking-[0.16em] text-[var(--lp-muted)]";
export const lpInput = "block h-14 w-full min-w-0 appearance-none rounded-none border-0 bg-transparent px-3 pb-1.5 pt-6 text-base leading-6 text-[var(--lp-ink)] outline-none placeholder:text-[var(--lp-muted)] focus-visible:shadow-[inset_0_0_0_2px_var(--lp-ink)] aria-invalid:bg-[var(--lp-danger-bg)] aria-invalid:shadow-[inset_0_-2px_0_var(--lp-danger)]";
export const lpSelect = `${lpInput} cursor-pointer pr-9`; // keep the absolutely-placed ChevronDown, size 16, strokeWidth 1.5, muted
export const lpFieldError = "bg-[var(--lp-danger-bg)] px-3 pb-2 text-xs leading-4 text-[var(--lp-danger)]";

export const lpChip = "inline-flex h-8 shrink-0 items-center gap-1.5 rounded-xs border border-[var(--lp-line)] px-2.5 text-xs leading-none text-[var(--lp-ink-2)]";
export const lpChipBtn = `inline-flex h-10 shrink-0 items-center rounded-xs border border-[var(--lp-line-strong)] bg-transparent px-3.5 text-[13px] leading-none text-[var(--lp-ink)] transition-colors duration-200 hover:border-[var(--lp-ink)] aria-pressed:border-[var(--lp-ink)] aria-pressed:bg-[var(--lp-ink)] aria-pressed:text-[var(--lp-surface)] motion-reduce:transition-none ${lpFocus}`;

export const lpEyebrow = "flex items-center gap-2 text-[11px] font-medium uppercase leading-4 tracking-[0.18em] text-[var(--lp-accent)] before:size-1.5 before:shrink-0 before:bg-[var(--lp-primary)] before:content-[''] lg:text-xs";
export const lpEyebrowNight = "flex items-center gap-2 text-[11px] font-medium uppercase leading-4 tracking-[0.18em] text-[var(--lp-on-night-muted)] before:size-1.5 before:shrink-0 before:bg-[var(--lp-gold-night)] before:content-[''] lg:text-xs";
export const lpLabel = "text-[11px] font-medium uppercase leading-4 tracking-[0.18em] text-[var(--lp-muted)]"; // eyebrow without the dot

/** Maps the emoji used in the page data to lucide icons; unknown emoji render as-is. */
const EMOJI_ICONS: Record<string, LucideIcon> = {
  "💑": Heart, "👨‍👩‍👧": Baby, "🏡": Home, "🎉": PartyPopper, "🎂": Cake, "🍻": Beer, "💼": Briefcase,
  "🏞️": Mountain, "🛁": Bath, "🍲": Soup, "🔥": Flame, "👨‍🍳": ChefHat, "⚡": Zap, "🎈": PartyPopper,
  "🎶": Music, "🍖": UtensilsCrossed, "🚗": Car, "🌿": Leaf, "🌧️": CloudRain, "👥": Users,
};

export function LpIcon({ emoji, className = "" }: { emoji: string; className?: string }) {
  const Icon = EMOJI_ICONS[emoji];
  return (
    <span aria-hidden="true" className={`grid size-6 shrink-0 place-items-center text-[var(--lp-accent)] ${className}`}>
      {Icon ? <Icon size={22} strokeWidth={1.25} /> : <span className="text-lg">{emoji}</span>}
    </span>
  );
}

/** Icons for the villa tags in data/lp/shared.ts; a tag not listed here gets a tick. */
const TAG_ICONS: Record<string, LucideIcon> = {
  "Private pool": WavesLadder, "Covered pool": WavesLadder, "Jacuzzi in room": Bath,
  "Valley view": Binoculars, "Mountain view": Mountain, "Mountain views": Mountain,
  "Lawn": Trees, "Lawn & gazebo": Trees, "Gazebo": Trees, "1.5-acre estate": Trees, "BBQ": Flame, "Bonfire": FlameKindling,
  "Pet-friendly": PawPrint, "Games room": Dices,
  "Big groups": Users, "Couples": Heart, "Celebrations": PartyPopper,
};

/** Highlight tags on the villa cards, each with its icon. */
export function LpTagList({ tags, className = "" }: { tags: string[]; className?: string }) {
  return (
    <ul className={`flex flex-wrap gap-x-4 gap-y-1.5 text-[13px] leading-5 text-[var(--lp-muted)] ${className}`} aria-label="Highlights">
      {tags.map((tag) => {
        const Icon = TAG_ICONS[tag] ?? Check;
        return (
          <li key={tag} className="flex items-center gap-1.5">
            <Icon size={15} strokeWidth={1.5} className="shrink-0 text-[var(--lp-accent)]" aria-hidden="true" />
            {tag}
          </li>
        );
      })}
    </ul>
  );
}

/** WhatsApp glyph (lucide has no brand icons). */
export function WhatsAppGlyph({ size = 18 }: { size?: number }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} aria-hidden="true" fill="currentColor">
      <path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.64.07-.3-.15-1.26-.46-2.4-1.48-.88-.79-1.48-1.76-1.66-2.06-.17-.3-.02-.46.13-.6.13-.14.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.03-.52-.07-.15-.67-1.6-.92-2.2-.24-.58-.49-.5-.67-.5h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.21 3.08c.15.2 2.1 3.2 5.08 4.49.71.3 1.26.49 1.7.63.71.22 1.36.19 1.87.12.57-.09 1.76-.72 2-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35M12.05 21.5h-.01a9.4 9.4 0 0 1-4.8-1.31l-.34-.2-3.57.93.95-3.48-.22-.36a9.38 9.38 0 0 1-1.44-5.01c0-5.19 4.23-9.42 9.43-9.42 2.52 0 4.88.98 6.66 2.77a9.36 9.36 0 0 1 2.76 6.66c0 5.2-4.23 9.42-9.42 9.42M20.07 3.9A11.32 11.32 0 0 0 12.05.57C5.8.57.72 5.65.72 11.9c0 2 .52 3.95 1.51 5.67L.63 23.43l6-1.57a11.3 11.3 0 0 0 5.42 1.38h.01c6.24 0 11.33-5.08 11.33-11.33 0-3.03-1.18-5.87-3.32-8.01" />
    </svg>
  );
}
