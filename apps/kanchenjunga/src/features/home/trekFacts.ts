import type { SiteLanguage } from "@ttn/config/siteLanguage";

import { formatDays, formatUsd } from "@/lib/format";
import { MAIN_LANGUAGE } from "@/lib/languages";

import type { HomeTrekCard } from "./types";

const FROM: Record<SiteLanguage, string> = { en: "from", de: "ab" };

/** "12 days · Challenging · from $1,450" ("12 Tage · Anspruchsvoll · ab 1.450 $"): what's known of a trek, for a short link to it, in `language` and the trek's currency. */
export const trekFacts = ({ days, difficulty, priceFromUsd, currency }: HomeTrekCard, language: SiteLanguage = MAIN_LANGUAGE) =>
  [days && formatDays(days, language), difficulty, priceFromUsd !== null && `${FROM[language]} ${formatUsd(priceFromUsd, language, currency)}`].filter(Boolean).join(" · ");
