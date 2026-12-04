"use client";

import { primaryButton } from "@/components/ui/buttonStyles";
import { defineWords } from "@/lib/i18n/words";
import { useWords } from "@/lib/i18n/useWords";

const ERROR_WORDS = defineWords({
  en: { eyebrow: "Something went wrong", heading: "This page didn’t load", text: "Please try again in a moment.", retry: "Try again" },
  de: { eyebrow: "Etwas ist schiefgelaufen", heading: "Diese Seite konnte nicht geladen werden", text: "Bitte versuchen Sie es gleich noch einmal.", retry: "Erneut versuchen" },
});

/** A page that couldn't load (usually the database, for a moment), in the language of its address: the charcoal top of the legal pages with "Try again". */
const ErrorPage = ({ reset }: { reset: () => void }) => {
  const words = useWords(ERROR_WORDS);
  return (
    <main id="main">
      <div className="bg-night text-on-night">
        <div className="wrap flex flex-col items-start gap-4 pt-[clamp(40px,6vw,68px)] pb-[clamp(40px,6vw,68px)]">
          <span className="eyebrow text-rose!">{words.eyebrow}</span>
          <h1 className="text-on-night">{words.heading}</h1>
          <p className="m-0 text-lead text-on-night-muted">{words.text}</p>
          <button type="button" onClick={reset} className={`${primaryButton} mt-1.5`}>
            {words.retry}
          </button>
        </div>
      </div>
      <div aria-hidden="true" className="slab h-10" />
    </main>
  );
};

export default ErrorPage;
