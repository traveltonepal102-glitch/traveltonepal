import Image from "next/image";

import { SITE_NAME } from "@/lib/site";

type BrandLogoProps = {
  /** Red on white (the header), white on charcoal or red (the footer). */
  tone?: "red" | "white";
  /** The guidelines' tagline under the wordmark (the primary logo); the header's compact logo has none. */
  tagline?: string;
  /** Sets the width; the height follows the wordmark. */
  className?: string;
};

/**
 * The logo (Trek Kanchenjunga logo guidelines v1.0): "TREK" in spaced capitals over the KANCHENJUNGA wordmark, whose K is
 * the peak. The wordmark is a cached SVG file (public/brand), never redrawn or recoloured here; TREK and the tagline are
 * set in the page's Josefin Sans, as in the guidelines. The image carries the name, so readers hear it once.
 */
export const BrandLogo = ({ tone = "red", tagline, className = "" }: BrandLogoProps) => (
  <span className={`flex flex-col ${className}`}>
    <span aria-hidden="true" className={`text-[11px] leading-none font-bold tracking-[0.55em] ${tone === "red" ? "text-charcoal" : "text-white"}`}>
      TREK
    </span>
    {/* Not "eager": React preloads every eager image, and the logo would compete with the hero photo, the page's LCP image. */}
    <Image src={`/brand/wordmark-${tone}.svg`} alt={SITE_NAME} width={9845} height={1040} unoptimized className="mt-1.5 block h-auto w-full" />
    {tagline && (
      <span className="mt-2.5 text-[11px] leading-4 font-semibold tracking-[0.36em] text-white">
        {tagline}
      </span>
    )}
  </span>
);
