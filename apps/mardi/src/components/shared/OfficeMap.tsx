"use client";

import { useState } from "react";

import { buttonClass } from "@/components/ui/buttonStyles";
import { TrailIcon } from "@/components/ui/TrailIcon";
import { useConsent } from "@/features/consent/useConsent";
import { useWords } from "@/lib/i18n/useWords";

import { SHARED_COMPONENT_WORDS } from "./sharedWords";

type OfficeMapProps = {
  /** Google's "Embed a map" address from Site settings; "" for none. */
  embedUrl: string;
  label: string;
};

/** Design: a 320px panel with 12px corners on tint. */
const FRAME = "relative h-80 overflow-hidden rounded-xl border border-solid border-tint-line bg-tint";

/**
 * The office on a Google map, loaded only after a click or with "External media" allowed in Cookie settings (Google sees the
 * visitor's IP address); until then the panel says so, with "Show the map". Nothing shows without an embed address.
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
    <div className={`${FRAME} flex flex-col items-center justify-center gap-2 p-6 text-center`}>
      <TrailIcon name="map" size={28} className="text-forest" />
      <p className="font-bold text-night">{words.heading}</p>
      <p className="max-w-[40ch] text-small text-muted">{words.note}</p>
      <button type="button" onClick={() => setIsShown(true)} className={buttonClass("primary", "small")}>
        {words.show}
      </button>
    </div>
  );
};
