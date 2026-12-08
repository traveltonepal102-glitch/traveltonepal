"use client";

import { ALL_ALLOWED, ONLY_NECESSARY } from "@ttn/site-data/consent";
import type { ConsentChoices } from "@ttn/site-data/consent";
import { saveConsent } from "@ttn/site-data/consentStore";
import { useState } from "react";

import { outlineOnDarkButton, primaryButton } from "@/components/ui/buttonStyles";
import { TrailIcon } from "@/components/ui/TrailIcon";
import { useWords } from "@/lib/i18n/useWords";

import { CONSENT_WORDS } from "../consentWords";
import { useConsent } from "../useConsent";
import { ConsentRow } from "./ConsentRow";

/**
 * "Your choices" on the Cookie settings page, a charcoal panel above the text (design: Cookies): the stored choice,
 * editable with a switch per kind, saved on the buttons.
 */
export const CookieSettingsPanel = () => {
  const consent = useConsent();
  const words = useWords(CONSENT_WORDS).panel;
  // The visitor's edit; until they touch a switch, the panel shows what is stored.
  const [draft, setDraft] = useState<ConsentChoices | null>(null);
  const [status, setStatus] = useState<string | null>(null);
  const shown = draft ?? (consent ? { analytics: consent.analytics, externalMedia: consent.externalMedia } : ONLY_NECESSARY);

  const save = (choices: ConsentChoices) => {
    const isStored = saveConsent(choices);
    setDraft(null);
    setStatus(isStored ? words.saved : words.notSaved);
  };

  const toggle = (kind: keyof ConsentChoices) => {
    setDraft({ ...shown, [kind]: !shown[kind] });
    setStatus(null);
  };

  return (
    <section aria-labelledby="cookie-choices-h" className="rounded-lg bg-charcoal p-5 text-white sm:p-9 print:hidden">
      <h2 id="cookie-choices-h" className="flex items-center gap-2.5 text-2xl leading-7.5 text-white">
        <TrailIcon name="tag" size={24} />
        {words.heading}
      </h2>
      <p className="mt-1.5 text-[15px] leading-5.5 text-on-charcoal-label">{consent === null ? words.notChosen : words.appliesNow}</p>
      <ul className="mt-4.5">
        <ConsentRow icon="lock" name={words.necessary.name} text={words.necessary.text} isOn />
        <ConsentRow icon="trend" name={words.analytics.name} text={words.analytics.text} isOn={shown.analytics} onToggle={() => toggle("analytics")} />
        <ConsentRow icon="map" name={words.externalMedia.name} text={words.externalMedia.text} isOn={shown.externalMedia} onToggle={() => toggle("externalMedia")} />
      </ul>
      <div className="actions mt-1 border-0 border-t border-solid border-white/15 pt-5.5">
        <button type="button" onClick={() => save(shown)} className={`${primaryButton} cursor-pointer border-0 focus-visible:outline-white`}>
          {words.save}
        </button>
        <button type="button" onClick={() => save(ALL_ALLOWED)} className={`${outlineOnDarkButton} cursor-pointer bg-transparent focus-visible:outline-white`}>
          {words.acceptAll}
        </button>
        <button type="button" onClick={() => save(ONLY_NECESSARY)} className={`${outlineOnDarkButton} cursor-pointer bg-transparent focus-visible:outline-white`}>
          {words.rejectAll}
        </button>
      </div>
      <p role="status" className="mt-4 flex items-center gap-2 font-semibold text-white">
        {status && (
          <>
            <TrailIcon name="check" size={20} />
            {status}
          </>
        )}
      </p>
    </section>
  );
};
