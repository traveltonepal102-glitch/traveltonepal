"use client";

import { ALL_ALLOWED, ONLY_NECESSARY } from "@ttn/site-data/consent";
import type { ConsentChoices } from "@ttn/site-data/consent";
import { saveConsent } from "@ttn/site-data/consentStore";
import Link from "next/link";
import { useEffect, useState } from "react";

import { buttonClass } from "@/components/ui/buttonStyles";
import { useRoutes } from "@/lib/i18n/useLanguage";
import { useWords } from "@/lib/i18n/useWords";

import { CONSENT_WORDS } from "../consentWords";
import { useConsent } from "../useConsent";

type BannerWords = (typeof CONSENT_WORDS)["en"]["banner"];

const NOTE_MS = 6000;

/** What we tell the visitor after they choose (announced to screen readers too). */
const savedNote = (choices: ConsentChoices, isStored: boolean, words: BannerWords) => {
  const what = choices.analytics ? words.allAllowed : words.necessaryOnly;
  return isStored ? words.stored(what) : words.notStored(what);
};

/**
 * The first-visit cookie banner. Not modal: the page stays usable, and nothing optional loads until the visitor allows
 * it. Hidden until the browser's stored choice is read, so it never flashes for visitors who already decided. Single
 * choices are made on the Cookie settings page.
 */
export const CookieBanner = () => {
  const routes = useRoutes();
  const words = useWords(CONSENT_WORDS).banner;
  const consent = useConsent();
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
          note ? "card fixed bottom-4 left-1/2 z-50 w-max max-w-[calc(100%-2rem)] -translate-x-1/2 px-4 py-3 text-small text-text shadow-raised" : "sr-only"
        }
      >
        {note}
      </p>

      {consent === null && (
        <section aria-labelledby="cookie-banner-h" className="card fixed inset-x-4 bottom-4 z-50 mx-auto max-w-292 p-5 shadow-raised md:px-6">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:gap-8">
            <div className="flex flex-1 flex-col gap-1">
              <h2 id="cookie-banner-h" className="text-h3">
                {words.heading}
              </h2>
              <p className="text-small text-muted [--text-measure:none]">
                {words.text}
                <Link href={routes.cookies} className="font-semibold underline underline-offset-2">
                  {words.settingsLink}
                </Link>
                {words.beforePrivacy}
                <Link href={routes.privacy} className="underline underline-offset-2">
                  {words.privacyLink}
                </Link>
                {words.end}
              </p>
            </div>
            <div className="flex flex-none flex-col gap-2 sm:flex-row">
              {/* Both choices look the same (design: Cookie settings), so neither is the easier one to press. */}
              <button type="button" onClick={() => choose(ONLY_NECESSARY)} className={buttonClass("outline")}>
                {words.rejectAll}
              </button>
              <button type="button" onClick={() => choose(ALL_ALLOWED)} className={buttonClass("outline")}>
                {words.acceptAll}
              </button>
            </div>
          </div>
        </section>
      )}
    </div>
  );
};
