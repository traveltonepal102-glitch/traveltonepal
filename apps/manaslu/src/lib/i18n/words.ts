import type { SiteLanguage } from "@ttn/config/siteLanguage";

/**
 * Fixed words of a component or feature in every language the website is built in (2026-11-29). English gives the
 * shape; German must have every key (the type check fails on a missing one). German addresses the visitor as "Sie".
 *
 *   export const BOOKING_WORDS = defineWords({ en: { title: "Book your trek" }, de: { title: "Buchen Sie Ihren Trek" } });
 *
 * Server components: `const words = await localWords(BOOKING_WORDS)`. Client components: `useWords(BOOKING_WORDS)`
 * (lib/i18n/useWords.ts), which picks the language from the address.
 */
export const defineWords = <Shape>(words: { en: Shape; de: NoInfer<Shape> }): Record<SiteLanguage, Shape> => words;
