"use client";

import { ALL_ALLOWED, ONLY_NECESSARY } from "@ttn/site-data/consent";
import type { ConsentChoices } from "@ttn/site-data/consent";
import { saveConsent } from "@ttn/site-data/consentStore";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";

import { outlineButton, primaryButton } from "@/components/ui/buttonStyles";
import { useRoutes } from "@/lib/i18n/useLanguage";
import { useWords } from "@/lib/i18n/useWords";

import { CONSENT_WORDS } from "../consentWords";
import { useConsent } from "../useConsent";

const NOTE_MS = 6000;

type BannerWords = (typeof CONSENT_WORDS)["en"]["banner"];

/** What we tell the visitor after they choose (announced to screen readers too). */
const savedNote = (choices: ConsentChoices, isStored: boolean, words: BannerWords) => {
  const what = choices.analytics ? words.allAllowed : words.necessaryOnly;
  return isStored ? words.stored(what) : words.notStored(what);
};

/**
 * The first-visit cookie banner (design: Home, "Cookies, briefly": a card at the bottom left). Not modal: the page stays usable, and nothing optional loads until the visitor allows
 * it. It is in the server HTML, so it paints with the page (drawn only after the JavaScript, it was a phone's Largest
 * Contentful Paint at 6 s); until React reads the stored choice it carries `data-consent-pending`, which `globals.css`
 * hides when `CONSENT_CHECK_SCRIPT` (SiteDocument) found a choice, so it never flashes for visitors who already decided.
 * Single choices are made on the Cookie settings page.
 */
export const CookieBanner = () => {
  const consent = useConsent();
  const words = useWords(CONSENT_WORDS).banner;
  const routes = useRoutes();
  const [note, setNote] = useState<string | null>(null);

  // The confirmation fades after a few seconds.
  useEffect(() => {
    if (!note) return;
    const timer = setTimeout(() => setNote(null), NOTE_MS);
    return () => clearTimeout(timer);
  }, [note]);

  const choose = (choices: ConsentChoices) => setNote(savedNote(choices, saveConsent(choices), words));

  return (
    <div className="print:hidden">
      {/* Always in the page (visually hidden while empty), so screen readers announce the note when it appears. */}
      <p
        role="status"
        className={
          note ? "fixed bottom-4 left-1/2 z-50 w-max max-w-[calc(100%-2rem)] -translate-x-1/2 rounded-md border border-solid border-line bg-snow px-4 py-3 text-[15px] leading-5.5 text-ink shadow-card" : "sr-only"
        }
      >
        {note}
      </p>

      {!consent && (
        <section
          aria-labelledby="cookie-banner-h"
          data-consent-pending={consent === undefined || undefined}
          className="fixed bottom-4 left-4 z-50 flex w-[min(420px,calc(100%-2rem))] flex-col gap-3 rounded-lg border border-solid border-line bg-snow p-5 shadow-float"
        >
          <div className="flex items-center gap-3">
            <Image src="/brand/red-panda.png" alt="" width={116} height={128} sizes="40px" className="size-10 object-contain" />
            <h2 id="cookie-banner-h" className="text-[19px]! leading-6!">
              {words.heading}
            </h2>
          </div>
          <p className="text-sm leading-normal text-muted">
            {words.text}{" "}
            <Link href={routes.cookies} className="text-glacier-deep">
              {words.link}
            </Link>
          </p>
          <div className="flex flex-wrap gap-2">
            <button type="button" onClick={() => choose(ALL_ALLOWED)} className={`${primaryButton} min-h-11! cursor-pointer border-0 text-[15px]`}>
              {words.acceptAll}
            </button>
            <button type="button" onClick={() => choose(ONLY_NECESSARY)} className={`${outlineButton} min-h-11! cursor-pointer text-[15px]`}>
              {words.onlyNecessary}
            </button>
          </div>
        </section>
      )}
    </div>
  );
};
