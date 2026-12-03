"use client";

import Link from "next/link";

import { InnerPageBanner } from "@/components/shared/InnerPageBanner";
import { outlineButton, primaryButton } from "@/components/ui/buttonStyles";
import { useRoutes } from "@/lib/i18n/useLanguage";
import { useWords } from "@/lib/i18n/useWords";
import { defineWords } from "@/lib/i18n/words";

const ERROR_WORDS = defineWords({
  en: {
    label: "Something went wrong",
    title: "This page didn’t load",
    intro: "It is usually a short hiccup on our side. Please try again in a moment, or start again from the home page.",
    retry: "Try again",
    home: "Back to the home page",
  },
  de: {
    label: "Etwas ist schiefgelaufen",
    title: "Diese Seite konnte nicht geladen werden",
    intro: "Meist ist das nur eine kurze Störung bei uns. Bitte versuchen Sie es gleich noch einmal, oder beginnen Sie neu auf der Startseite.",
    retry: "Erneut versuchen",
    home: "Zurück zur Startseite",
  },
});

/** A page that couldn't load (usually the database, for a moment), in the language of its address: try again, or go to the home page (the main trek). */
const ErrorPage = ({ reset }: { reset: () => void }) => {
  const routes = useRoutes();
  const words = useWords(ERROR_WORDS);
  return (
    <main id="main" className="pb-14">
      <InnerPageBanner homeHref={routes.home} crumbs={[{ label: words.label }]} label={words.label} title={words.title} intro={words.intro}>
        <div className="actions mt-5">
          <button type="button" onClick={reset} className={primaryButton}>
            {words.retry}
          </button>
          <Link href={routes.home} className={outlineButton}>
            {words.home}
          </Link>
        </div>
      </InnerPageBanner>
    </main>
  );
};

export default ErrorPage;
