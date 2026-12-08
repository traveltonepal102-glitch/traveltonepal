"use client";

import { useState } from "react";

import { primaryButton } from "@/components/ui/buttonStyles";
import { TrailIcon } from "@/components/ui/TrailIcon";
import { useConsent } from "@/features/consent/useConsent";
import { useWords } from "@/lib/i18n/useWords";

import { SHARED_COMPONENT_WORDS } from "./sharedWords";

type OfficeMapProps = {
  /** Google's "Embed a map" address from Site settings; "" for none. */
  embedUrl: string;
  label: string;
};

const FRAME = "relative h-full min-h-90 overflow-hidden rounded-lg bg-line md:min-h-105";

/**
 * The office on a Google map, loaded only after a click or with "External media" allowed in Cookie settings (Google sees the
 * visitor's IP address); until then a panel that offers it (design: Contact). Nothing shows without the map's address in
 * Site settings (the page's "Directions in Google Maps" link still opens Google Maps).
 */
export const OfficeMap = ({ embedUrl, label }: OfficeMapProps) => {
  const [isShown, setIsShown] = useState(false);
  const consent = useConsent();
  const words = useWords(SHARED_COMPONENT_WORDS).map;
  if (!embedUrl) return null;

  if (isShown || consent?.externalMedia) {
    return (
      <div className={FRAME}>
        <iframe src={embedUrl} title={words.title(label)} loading="lazy" allowFullScreen referrerPolicy="strict-origin-when-cross-origin" className="absolute inset-0 size-full border-0" />
      </div>
    );
  }

  return (
    <div className={`${FRAME} flex flex-col items-center justify-center gap-3 p-6 text-center`}>
      <span aria-hidden="true" className="inline-flex size-16 items-center justify-center rounded-full bg-rhodo text-white">
        <TrailIcon name="map" size={30} />
      </span>
      <p className="text-xl leading-6.5 font-bold text-charcoal">{label}</p>
      <p className="max-w-95 text-[15px] leading-5.5 text-muted">{words.note}</p>
      <button type="button" onClick={() => setIsShown(true)} className={`${primaryButton} mt-1 cursor-pointer border-0`}>
        {words.show}
      </button>
    </div>
  );
};
