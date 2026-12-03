"use client";

import { primaryButton } from "@/components/ui/buttonStyles";
import { defineWords } from "@/lib/i18n/words";
import { useWords } from "@/lib/i18n/useWords";

const ERROR_WORDS = defineWords({
  en: { eyebrow: "Something went wrong", heading: "This page didn’t load", text: "Please try again in a moment.", retry: "Try again" },
  de: { eyebrow: "Etwas ist schiefgelaufen", heading: "Diese Seite konnte nicht geladen werden", text: "Bitte versuchen Sie es gleich noch einmal.", retry: "Erneut versuchen" },
});

/** A page that couldn't load (usually the database, for a moment), in the language of its address. */
const ErrorPage = ({ reset }: { reset: () => void }) => {
  const words = useWords(ERROR_WORDS);
  return (
    <main className="wrap flex flex-col items-start gap-4 py-24">
      <span className="eyebrow">{words.eyebrow}</span>
      <h1>{words.heading}</h1>
      <p>{words.text}</p>
      <button type="button" onClick={reset} className={`${primaryButton} cursor-pointer`}>
        {words.retry}
      </button>
    </main>
  );
};

export default ErrorPage;
