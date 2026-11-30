"use client";

import { ALL_ALLOWED, ONLY_NECESSARY } from "@ttn/site-data/consent";
import type { ConsentChoices } from "@ttn/site-data/consent";
import { saveConsent } from "@ttn/site-data/consentStore";
import { useId, useState } from "react";

import { outlineButton, primaryButton } from "@/components/ui/buttonStyles";
import { useWords } from "@/lib/i18n/useWords";

import { CONSENT_WORDS } from "../consentWords";
import { useConsent } from "../useConsent";

type ConsentRowProps = { name: string; text: string; isOn: boolean; onToggle?: () => void };

/** One kind of cookie with its switch (design: `.switch`, forest when on); without `onToggle` it is always on. */
const ConsentRow = ({ name, text, isOn, onToggle }: ConsentRowProps) => {
  const nameId = useId();
  const textId = useId();
  const track = onToggle ? (isOn ? "bg-forest" : "bg-stone") : "cursor-not-allowed bg-forest/50";
  return (
    <li className="flex items-center gap-4 border-0 border-b border-solid border-rule-soft py-4 last:border-b-0">
      <div className="flex-1">
        <p id={nameId} className="font-bold text-night">
          {name}
        </p>
        <p id={textId} className="text-small text-muted">
          {text}
        </p>
      </div>
      <button
        type="button"
        role="switch"
        aria-checked={isOn}
        aria-labelledby={nameId}
        aria-describedby={textId}
        aria-disabled={onToggle ? undefined : true}
        onClick={onToggle}
        className={`relative h-7 w-12.5 flex-none cursor-pointer rounded-full border-0 transition-colors focus-visible:outline-offset-3 motion-reduce:transition-none ${track}`}
      >
        <span aria-hidden="true" className={`absolute top-0.75 left-0.75 size-5.5 rounded-full bg-snow shadow-[0_1px_3px_rgb(0_0_0/0.25)] transition-transform motion-reduce:transition-none ${isOn ? "translate-x-5.5" : ""}`} />
      </button>
    </li>
  );
};

/** "Your choices" on the Cookie settings page (design: V2Cookies): the stored choice, editable with the switches, saved with the buttons. */
export const CookieSettingsPanel = () => {
  const words = useWords(CONSENT_WORDS).panel;
  const consent = useConsent();
  // The visitor's edit; until they touch a switch, the panel shows what is stored.
  const [draft, setDraft] = useState<ConsentChoices | null>(null);
  const [status, setStatus] = useState("");
  const shown = draft ?? (consent ? { analytics: consent.analytics, externalMedia: consent.externalMedia } : ONLY_NECESSARY);

  const save = (choices: ConsentChoices, done: string) => {
    const isStored = saveConsent(choices);
    setDraft(null);
    setStatus(isStored ? done : words.notSaved);
  };
  const toggle = (next: ConsentChoices) => {
    setDraft(next);
    setStatus("");
  };

  return (
    <section aria-labelledby="cookie-choices-h" className="card px-6 pt-2 pb-5.5 print:hidden">
      <h2 id="cookie-choices-h" className="section-heading pt-4.5 text-xl">
        {words.heading}
      </h2>
      <ul className="mt-1.5">
        <ConsentRow {...words.necessary} isOn />
        <ConsentRow
          {...words.analytics}
          isOn={shown.analytics}
          onToggle={() => toggle({ ...shown, analytics: !shown.analytics })}
        />
        <ConsentRow
          {...words.externalMedia}
          isOn={shown.externalMedia}
          onToggle={() => toggle({ ...shown, externalMedia: !shown.externalMedia })}
        />
      </ul>
      <div className="actions mt-3">
        <button type="button" onClick={() => save(shown, words.saved)} className={primaryButton}>
          {words.save}
        </button>
        <button type="button" onClick={() => save(ONLY_NECESSARY, words.necessaryOnly)} className={outlineButton}>
          {words.rejectAll}
        </button>
        <button type="button" onClick={() => save(ALL_ALLOWED, words.allAllowed)} className={outlineButton}>
          {words.acceptAll}
        </button>
      </div>
      <p role="status" className="mt-2.5 min-h-5.5 text-small font-bold text-forest">
        {status}
      </p>
    </section>
  );
};
