import NextImage, { type ImageProps } from "next/image";
import { getPhotoFocus } from "@/lib/photo-framing";
import { resolvePropertyImage } from "@/lib/property-images";

/**
 * Photo for the /lp pages. Same crop, colour and Canopy Crest logo as components/ui/site-image,
 * but every photo is resized for the visitor's screen (site-image sends some originals, 500 KB+).
 */
export default function LpImage({ src, style, ...props }: ImageProps & { src: string }) {
  const focus = getPhotoFocus(src);
  const image = (
    <NextImage
      {...props}
      src={resolvePropertyImage(src)}
      style={{ ...(focus !== "50% 50%" ? { objectPosition: focus } : {}), ...style }}
    />
  );
  if (!src.includes("/assets/villas/canopy-crest/refresh/")) return image;
  return (
    <span className="lp-mark-photo">
      {image}
      <span className="lp-mark-label">REAL PROPERTY PHOTOS</span>
      <span className="lp-mark-logo">
        <NextImage src="/images/STAY WILLAS logo transparent.webp" alt="" width={108} height={31} loading="lazy" />
      </span>
    </span>
  );
}
