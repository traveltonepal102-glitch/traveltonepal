import { CONSENT_MAX_AGE_LABEL, CONSENT_MAX_AGE_LABEL_DE, CONSENT_STORAGE_KEY } from "@ttn/site-data/consent";

import { defineWords } from "@/lib/i18n/words";

/**
 * The fixed words the code puts into a legal text, in the text's language: the registers table and the cookie table
 * ("What we use": only what this website loads, the same services in every language; keep in step with
 * CookieSettingsPanel). German addresses the visitor as "du".
 */
export const LEGAL_TEXT_WORDS = defineWords({
  de: {
    registersHead: ["Register", "Nummer"],
    registers: {
      registration: "Tourismusbehörde Nepal (Department of Tourism), Registrierung als Trekkingagentur",
      licence: "Tourismusbehörde Nepal (Department of Tourism), Tourismuslizenz",
      pan: "Steuernummer (PAN / VAT)",
    },
    cookieHead: ["Name", "Zweck", "Speicherdauer"],
    cookieRows: [
      [CONSENT_STORAGE_KEY, "Speichert deine Auswahl auf dieser Seite (im Browser gespeichert, kein Cookie)", CONSENT_MAX_AGE_LABEL_DE],
      ["Google Tag Manager", "Lädt unsere Messwerkzeuge von Google (nur mit deiner Zustimmung zur Analyse)", "Von Google festgelegt"],
      ["Google Analytics", "Zählt Seitenaufrufe (nur mit deiner Zustimmung zur Analyse)", "Von Google festgelegt"],
      [
        "Google Maps",
        "Die Routenkarten auf Trekseiten und in Blogs (sie laden mit der Seite); die Bürokarte auf der Kontaktseite nur mit deiner Zustimmung oder nach einem Klick zum Laden",
        "Von Google festgelegt",
      ],
      [
        "Eingebettete Videos, Karten und Widgets",
        "YouTube, Vimeo, Komoot, Wikiloc und andere in einem Blog eingebettete Dienste, nur mit deiner Zustimmung oder nach einem Klick zum Laden",
        "Vom jeweiligen Dienst festgelegt",
      ],
    ],
  },
  en: {
    registersHead: ["Register", "Number"],
    registers: { registration: "Department of Tourism, trekking agency registration", licence: "Department of Tourism, tourism licence", pan: "Tax number (PAN / VAT)" },
    cookieHead: ["Name", "Purpose", "Stored for"],
    cookieRows: [
      [CONSENT_STORAGE_KEY, "Remembers your choice on this page (stored in your browser, not a cookie)", CONSENT_MAX_AGE_LABEL],
      ["Google Tag Manager", "Loads our Google measurement tags (only with your consent to analytics)", "Set by Google"],
      ["Google Analytics", "Counts page visits (only with your consent to analytics)", "Set by Google"],
      ["Google Maps", "The route maps on trek pages and in blogs (they load with the page); the office map on the Contact page only with your consent or after you click to load it", "Set by Google"],
      ["Embedded videos, maps and widgets", "YouTube, Vimeo, Komoot, Wikiloc and other services embedded in a blog, only with your consent or after you click to load them", "Set by each service"],
    ],
  },
});
