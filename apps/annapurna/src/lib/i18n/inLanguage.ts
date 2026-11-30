/**
 * Reading rows in the page's language (from the shared language base, bound to this website's languages):
 * `readLanguagesFor` (the page's language and the main one) and `pickLanguage` (one row per item, the page's language
 * where published, else the main language's, so an item not translated yet links to its main-language page).
 */
export { pickLanguage, readLanguagesFor } from "../languages";
