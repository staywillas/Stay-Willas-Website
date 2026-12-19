"use client";

import dynamic from "next/dynamic";
import { Fragment, useCallback, useEffect, useState } from "react";
import { getLpPage } from "@/data/lp";
import { STATION_ROUTES } from "@/data/lp/station-routes";
import type { LpSection, LpSlug } from "@/data/lp/types";
import { trackLpScrollDepth } from "@/lib/lp-tracking";
import { LP_THEME, lpRoot } from "./lp-ui";
import ChatBubble from "./chat-bubble";
import LpHeaderRail from "./header-rail";
import { LpHero, LpSelector, LpStickyBar, LpVillas, type LpOpenVilla } from "./sections-top";
import {
  LpExplore, LpFaq, LpFeatures, LpFinalCta, LpFooter, LpOffer, LpPromo, LpReviews, LpRules, LpSteps,
} from "./sections-bottom";
import StationSection from "./station-journey";
import type { LpPopupState } from "./villa-popup";

// Closed on load, so its code can wait until the page is ready.
const VillaPopup = dynamic(() => import("./villa-popup"), { ssr: false });

/** Renders an /lp ad landing page from its config, section by section in doc order. */
export default function LpPage({ slug }: { slug: LpSlug }) {
  const page = getLpPage(slug)!;
  // Popup: a villa (details or form step), or the plain form from the sticky bar's "Get Price".
  const [popup, setPopup] = useState<LpPopupState>(null);
  const openVilla = useCallback<LpOpenVilla>((villa, step) => setPopup({ villa, step }), []);
  const openForm = useCallback(() => setPopup({ villa: null, step: "form" }), []);
  const closePopup = useCallback(() => setPopup(null), []);

  // Scroll depth 50% / 75% for remarketing audiences.
  useEffect(() => {
    const sent = new Set<number>();
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      if (max <= 0) return;
      const percent = (window.scrollY / max) * 100;
      for (const mark of [50, 75] as const) {
        if (percent >= mark && !sent.has(mark)) {
          sent.add(mark);
          trackLpScrollDepth(slug, mark);
        }
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [slug]);

  const renderSection = (section: LpSection, index: number) => {
    switch (section.type) {
      case "hero": return <LpHero key={index} page={page} />;
      case "selector": return <LpSelector key={index} page={page} section={section} />;
      case "villas": return <LpVillas key={index} page={page} section={section} onOpen={openVilla} />;
      case "offer": return <LpOffer key={index} page={page} section={section} />;
      case "features": return <LpFeatures key={index} page={page} section={section} />;
      case "reviews": return <LpReviews key={index} page={page} section={section} />;
      case "promo": return <LpPromo key={index} page={page} section={section} />;
      case "steps": return <LpSteps key={index} page={page} section={section} />;
      case "explore":
        // The train section sits right after "Explore", below the villa cards it links back to.
        return (
          <Fragment key={index}>
            <LpExplore page={page} section={section} />
            {STATION_ROUTES[slug] && <StationSection slug={slug} />}
          </Fragment>
        );
      case "rules": return <LpRules key={index} page={page} section={section} />;
      case "faq": return <LpFaq key={index} page={page} section={section} />;
      case "finalCta": return <LpFinalCta key={index} page={page} section={section} />;
    }
  };

  return (
    // No bottom padding here: the footer itself clears the sticky mobile bar.
    <div className={`${lpRoot} ${LP_THEME[slug] ?? ""}`} data-lp={slug}>
      <LpHeaderRail page={page} onGetPrice={openForm} />
      <main>{page.sections.map(renderSection)}</main>
      <LpFooter slug={slug} />
      <LpStickyBar page={page} onGetPrice={openForm} hidden={popup !== null} />
      <ChatBubble />
      <VillaPopup
        page={page}
        state={popup}
        onClose={closePopup}
        onStepChange={(step) => setPopup((current) => (current ? { ...current, step } : current))}
      />
    </div>
  );
}
