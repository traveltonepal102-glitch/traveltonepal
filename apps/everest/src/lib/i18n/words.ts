import type { SiteLanguage } from "@ttn/config/siteLanguage";

/**
 * Fixed words of a component or feature in every language the website is built in (2026-11-30). German, the main
 * language, gives the shape (the informal "du" of the brand guide); English must have every key (the type check fails
 * on a missing one).
 *
 *   export const BOOKING_WORDS = defineWords({ de: { title: "Buche deinen Trek" }, en: { title: "Book your trek" } });
 *
 * Server components: `const words = await localWords(BOOKING_WORDS)`. Client components: `useWords(BOOKING_WORDS)`
 * (lib/i18n/useWords.ts), which picks the language from the address.
 */
export const defineWords = <Shape>(words: { de: Shape; en: NoInfer<Shape> }): Record<SiteLanguage, Shape> => words;
