import type { SiteLanguage } from "@ttn/config/siteLanguage";

import { formatDays, formatPrice } from "@/lib/format";
import { MAIN_LANGUAGE } from "@/lib/languages";

import type { HomeTrekCard } from "./types";

const FROM: Record<SiteLanguage, string> = { de: "ab", en: "from" };

/**
 * "12 Tage · Anspruchsvoll · ab 1.450 €" ("12 days · Challenging · from €1,450"): what's known of a trek, for a short
 * link to it, its numbers and words written the way `language` writes them (the card's difficulty is already in it).
 */
export const trekFacts = ({ days, difficulty, priceFrom, currency }: HomeTrekCard, language: SiteLanguage = MAIN_LANGUAGE) =>
  [days && formatDays(days, language), difficulty, priceFrom !== null && `${FROM[language]} ${formatPrice(priceFrom, currency, language)}`].filter(Boolean).join(" · ");
