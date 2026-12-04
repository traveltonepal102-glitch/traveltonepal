import type { SiteLanguage } from "@ttn/config/siteLanguage";

import { ROW_WORDS } from "./words/rowWords";

/**
 * The short word beside a "Useful info" topic (design: Food, Accommodation, Insurance…), from the icon the trek editor
 * gave it; "Good to know" ("Gut zu wissen") for an icon it doesn't know.
 */
export const topicLabelOf = (icon: string | undefined, language: SiteLanguage) => {
  const words = ROW_WORDS[language];
  return words.topics[icon ?? ""] ?? words.topicFallback;
};
