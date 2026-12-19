"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import type { LpPhoto } from "@/data/lp/types";
import Image from "./lp-image";
import { lpFocusNight } from "./lp-ui";
import { useSnapIndex } from "./sections-top";

const control = `grid size-12 place-items-center rounded-xs text-[var(--lp-on-night)] hover:bg-[var(--lp-on-night)]/10 aria-disabled:cursor-default aria-disabled:opacity-30 aria-disabled:hover:bg-transparent ${lpFocusNight}`;
const arrow = `${control} absolute bottom-3 z-10 landscape:bottom-auto landscape:top-1/2 landscape:-translate-y-1/2`;

/** One photo, whole. The box takes the photo's own shape, so the Canopy Crest label and logo sit on the photo, not on the dark area. */
function Slide({ photo, near }: { photo: LpPhoto; near: boolean }) {
  const [wanted, setWanted] = useState(near);
  if (near && !wanted) setWanted(true);
  const [ratio, setRatio] = useState<number | null>(null);
  const shape = ratio ?? 1.5;
  return (
    <div className="grid h-full w-full shrink-0 snap-center snap-always place-items-center [container-type:size]">
      {wanted && (
        <div
          className={`relative transition-opacity duration-300 ease-out motion-reduce:transition-none ${ratio ? "" : "opacity-0"}`}
          style={{ width: `min(100cqw, ${shape * 100}cqh)`, aspectRatio: shape }}
        >
          <Image
            src={photo.src}
            alt={photo.alt}
            fill
            loading="eager"
            sizes="100vw"
            draggable={false}
            onLoad={({ currentTarget: img }) => setRatio(img.naturalWidth / img.naturalHeight || 1.5)}
            onError={() => setRatio(1.5)}
            className="object-contain"
          />
        </div>
      )}
    </div>
  );
}

/**
 * Full-screen photos, opened from the villa popup. A second native <dialog>, so it stacks above the
 * popup and Esc closes only this one. Mount it to open; `onClose` gets the photo last shown.
 */
export default function PhotoViewer({ photos, start, onClose }: { photos: LpPhoto[]; start: number; onClose: (index: number) => void }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const { ref: trackRef, index: snapped, goTo } = useSnapIndex(start);
  const index = Math.min(snapped, photos.length - 1);
  const target = useRef({ index: start, at: 0 });

  useLayoutEffect(() => {
    const dialog = dialogRef.current;
    if (dialog && !dialog.open) dialog.showModal();
    goTo(start, true);
  }, [goTo, start]);

  const step = (by: number) => {
    // Quick presses count from where the last one is heading, not from the photo passing by.
    const now = performance.now();
    const from = now - target.current.at < 500 ? target.current.index : index;
    const next = Math.max(0, Math.min(photos.length - 1, from + by));
    target.current = { index: next, at: now };
    goTo(next);
  };

  // On window: after a click on the photo the focus is on the page body, outside the dialog.
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
      event.preventDefault();
      step(event.key === "ArrowRight" ? 1 : -1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  return (
    <dialog
      ref={dialogRef}
      aria-label="Photos, full screen"
      onClose={() => onClose(index)}
      className="fixed inset-0 m-0 h-dvh max-h-none w-full max-w-none overflow-hidden bg-[var(--lp-night)] p-0 text-[var(--lp-on-night)] backdrop:bg-[var(--lp-night)] motion-safe:transition-opacity motion-safe:duration-200 motion-safe:starting:opacity-0"
    >
      <div className="absolute inset-x-0 top-0 z-10 flex h-16 items-center justify-between pl-5 pr-2 lg:px-6">
        <p className="text-[13px] leading-5 tabular-nums" aria-live="polite">
          <span className="sr-only">Photo </span>
          {index + 1} / {photos.length}
        </p>
        <button type="button" autoFocus onClick={() => dialogRef.current?.close()} aria-label="Close full screen" className={control}>
          <X size={24} strokeWidth={1.5} aria-hidden="true" />
        </button>
      </div>

      <div
        ref={trackRef}
        tabIndex={-1}
        className="absolute inset-x-0 bottom-16 top-16 flex snap-x snap-mandatory overflow-x-auto overflow-y-hidden overscroll-contain outline-none [scrollbar-width:none] landscape:inset-x-20 landscape:bottom-8 [@media(max-height:500px)]:bottom-3! [@media(max-height:500px)]:top-3! [&::-webkit-scrollbar]:hidden"
      >
        {photos.map((photo, i) => (
          <Slide key={photo.src} photo={photo} near={Math.abs(i - index) <= 1} />
        ))}
      </div>

      {photos.length > 1 && (
        <>
          <button type="button" onClick={() => step(-1)} aria-disabled={index === 0} aria-label="Previous photo" className={`${arrow} left-[calc(50%-56px)] landscape:left-4`}>
            <ChevronLeft size={28} strokeWidth={1.5} aria-hidden="true" />
          </button>
          <button type="button" onClick={() => step(1)} aria-disabled={index === photos.length - 1} aria-label="Next photo" className={`${arrow} right-[calc(50%-56px)] landscape:right-4`}>
            <ChevronRight size={28} strokeWidth={1.5} aria-hidden="true" />
          </button>
        </>
      )}
    </dialog>
  );
}
