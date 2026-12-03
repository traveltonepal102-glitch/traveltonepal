"use client";

import { useState } from "react";

import { TrailIcon } from "@/components/ui/TrailIcon";
import { useConsent } from "@/features/consent/useConsent";
import { useWords } from "@/lib/i18n/useWords";

import { SHARED_COMPONENT_WORDS } from "./sharedWords";

type OfficeMapProps = {
  /** Opens the office in Google Maps; "" for none. */
  mapsUrl: string;
  /** Google's "Embed a map" address from Site settings; "" for none. */
  embedUrl: string;
  label: string;
};

const FRAME = "relative min-h-90 overflow-hidden rounded-2xl border border-solid border-line bg-tint";
const BUTTON = "inline-flex min-h-11 cursor-pointer items-center gap-1.5 rounded-full border-0 px-4 text-[15px] font-semibold no-underline shadow-card";

/**
 * The office on a Google map, loaded with the page like the trek route maps. A visitor who turned "External media" off in
 * Cookie settings gets a panel instead (Google would see their IP address) with a button to load it and the Google Maps
 * link. Nothing shows while neither address is saved.
 */
export const OfficeMap = ({ mapsUrl, embedUrl, label }: OfficeMapProps) => {
  const [isShown, setIsShown] = useState(false);
  const consent = useConsent();
  const words = useWords(SHARED_COMPONENT_WORDS).map;
  if (!mapsUrl && !embedUrl) return null;

  if (embedUrl && (isShown || consent?.externalMedia !== false)) {
    return (
      <div className={FRAME}>
        <iframe src={embedUrl} title={words.title(label)} loading="lazy" allowFullScreen referrerPolicy="strict-origin-when-cross-origin" className="absolute inset-0 size-full border-0" />
      </div>
    );
  }

  return (
    <div className={`${FRAME} flex flex-col items-center justify-center gap-3 p-6 text-center`}>
      <TrailIcon name="pin" size={36} className="text-rust" />
      <p className="font-semibold text-ink">{label}</p>
      <div className="flex flex-wrap justify-center gap-2">
        {embedUrl && (
          <button type="button" onClick={() => setIsShown(true)} className={`${BUTTON} bg-snow text-ink hover:bg-sand`}>
            <TrailIcon name="map" />
            {words.show}
          </button>
        )}
        {mapsUrl && (
          <a href={mapsUrl} target="_blank" rel="noopener noreferrer" className={`${BUTTON} bg-rust text-snow hover:bg-rust-deep hover:text-snow`}>
            <TrailIcon name="pin" />
            {words.open}
          </a>
        )}
      </div>
      {embedUrl && <p className="max-w-100 text-sm leading-5 text-muted">{words.note}</p>}
    </div>
  );
};
