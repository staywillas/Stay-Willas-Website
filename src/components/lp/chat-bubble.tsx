"use client";

import { useEffect } from "react";

/*
 * Typebot chat bubble for the ad landing pages. The script loads once the page is ready, so it doesn't slow the first
 * view. The chat opens by itself one time; once it has been open, only the visitor can open it again.
 */

const SCRIPT = "https://cdn.jsdelivr.net/npm/@typebot.io/js@0/dist/web.js";
const FILES = "https://s3.typebotstorage.com/public/workspaces/cmxu9p0sf000008jpx6b7afay/typebots/xw87tko09co8r0trzjplflaf";
const OPENED_KEY = "lp:chat-opened";
const LOAD_AFTER_MS = 2500;
const AUTO_OPEN_AFTER_MS = 5000;
const TRY_AGAIN_MS = 4000;

type Typebot = { initBubble: (props: Record<string, unknown>) => void; open: () => void };

function wasOpened() {
  try {
    return window.localStorage.getItem(OPENED_KEY) === "1";
  } catch {
    // Storage blocked: we couldn't remember a close, so never open by itself.
    return true;
  }
}

function rememberOpened() {
  try {
    window.localStorage.setItem(OPENED_KEY, "1");
  } catch {}
}

/** Looking at a villa popup, using a lead form or having started one: not a moment to cover the page. */
const isBusy = () =>
  Boolean(document.querySelector("dialog[open]") || document.activeElement?.closest(".lp-form")) ||
  [...document.querySelectorAll<HTMLInputElement | HTMLSelectElement>(".lp-form input, .lp-form select")].some((field) => field.value) ||
  Boolean(document.querySelector('.lp-form [aria-pressed="true"]'));

export default function ChatBubble() {
  useEffect(() => {
    let timer = 0;
    let readyAt = 0;
    let gone = false;

    const autoOpen = (typebot: Typebot) => {
      if (gone || wasOpened()) return;
      if (isBusy()) timer = window.setTimeout(() => autoOpen(typebot), TRY_AGAIN_MS);
      else typebot.open();
    };

    const load = async () => {
      try {
        const { default: typebot } = (await import(/* webpackIgnore: true */ /* turbopackIgnore: true */ SCRIPT)) as { default: Typebot };
        if (gone) return;
        typebot.initBubble({
          typebot: "stay-willas-lead-generation-jplflaf",
          previewMessage: {
            message: "Hi! Welcome to Stay Willas!",
            avatarUrl: `${FILES}/hostAvatar?v=1797676594471`,
          },
          theme: {
            button: { backgroundColor: "#8E2F1F", customIconSrc: `${FILES}/bubble-icon?v=1797677244051` },
            chatWindow: { backgroundColor: "#F8F8F8" },
          },
          // Phones: sit above the Call / WhatsApp / Get Price bar.
          ...(window.matchMedia("(max-width: 1023px)").matches && {
            inlineStyle: { "--container-bottom": "calc(80px + env(safe-area-inset-bottom))" },
          }),
          onOpen: rememberOpened,
        });
        timer = window.setTimeout(() => autoOpen(typebot), Math.max(0, readyAt + AUTO_OPEN_AFTER_MS - performance.now()));
      } catch {
        // Chat blocked or offline: the page works without it.
      }
    };

    const start = () => {
      readyAt = performance.now();
      timer = window.setTimeout(load, LOAD_AFTER_MS);
    };
    if (document.readyState === "complete") start();
    else window.addEventListener("load", start, { once: true });

    return () => {
      gone = true;
      window.clearTimeout(timer);
      window.removeEventListener("load", start);
      document.querySelectorAll("typebot-bubble").forEach((bubble) => bubble.remove());
    };
  }, []);

  return null;
}
