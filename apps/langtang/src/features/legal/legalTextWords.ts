import { CONSENT_MAX_AGE_LABEL, CONSENT_MAX_AGE_LABEL_DE, CONSENT_STORAGE_KEY } from "@ttn/site-data/consent";

import { defineWords } from "@/lib/i18n/words";

/**
 * The fixed words the code puts into a legal text, in the text's language: the gaps for details missing in Site
 * settings, the registers table, the cookie table ("What we use", keep in step with CookieSettingsPanel) and the
 * company card. German addresses the visitor as "Sie".
 */
export const LEGAL_TEXT_WORDS = defineWords({
  en: {
    locale: "en-GB",
    gaps: {
      company: "COMPANY LEGAL NAME",
      address: "OFFICE ADDRESS",
      email: "EMAIL",
      phone: "PHONE",
      registration: "REGISTRATION NUMBER",
      licence: "LICENCE NUMBER",
      pan: "PAN NUMBER",
    },
    registersHead: ["Register", "Number"],
    registers: { registration: "Department of Tourism, trekking agency registration", licence: "Department of Tourism, tourism licence", pan: "Tax number (PAN / VAT)" },
    cookieHead: ["Name", "Purpose", "Stored for"],
    cookieRows: [
      [CONSENT_STORAGE_KEY, "Remembers your choice on this page (stored in your browser, not a cookie)", CONSENT_MAX_AGE_LABEL],
      ["Google Tag Manager", "Loads our Google measurement tags (only with your consent to analytics)", "Set by Google"],
      ["Google Analytics", "Counts page visits (only with your consent to analytics)", "Set by Google"],
      ["Google Maps", "The route maps on trek pages and in blogs and the office map on the Contact page (they load with the page, except the office map when you turned off External media)", "Set by Google"],
      ["Embedded videos, maps and widgets", "YouTube, Vimeo, Komoot, Wikiloc and other services embedded in a blog, only with your consent or after you click to load them", "Set by each service"],
    ],
    companyRegistration: (number: string) => `Company reg. ${number}`,
    companyLicence: (number: string) => `Tourism licence ${number}`,
  },
  de: {
    locale: "de-DE",
    gaps: {
      company: "FIRMENNAME",
      address: "BÜROADRESSE",
      email: "E-MAIL",
      phone: "TELEFON",
      registration: "REGISTRIERUNGSNUMMER",
      licence: "LIZENZNUMMER",
      pan: "PAN-NUMMER",
    },
    registersHead: ["Register", "Nummer"],
    registers: {
      registration: "Tourismusbehörde Nepal (Department of Tourism), Registrierung als Trekkingagentur",
      licence: "Tourismusbehörde Nepal (Department of Tourism), Tourismuslizenz",
      pan: "Steuernummer (PAN / VAT)",
    },
    cookieHead: ["Name", "Zweck", "Speicherdauer"],
    cookieRows: [
      [CONSENT_STORAGE_KEY, "Speichert Ihre Auswahl auf dieser Seite (im Browser gespeichert, kein Cookie)", CONSENT_MAX_AGE_LABEL_DE],
      ["Google Tag Manager", "Lädt unsere Messwerkzeuge von Google (nur mit Ihrer Zustimmung zur Analyse)", "Von Google festgelegt"],
      ["Google Analytics", "Zählt Seitenaufrufe (nur mit Ihrer Zustimmung zur Analyse)", "Von Google festgelegt"],
      [
        "Google Maps",
        "Die Routenkarten auf Trekseiten und in Blogs und die Bürokarte auf der Kontaktseite (sie laden mit der Seite, die Bürokarte nicht, wenn Sie externe Medien abgelehnt haben)",
        "Von Google festgelegt",
      ],
      ["Eingebettete Videos, Karten und Widgets", "YouTube, Vimeo, Komoot, Wikiloc und andere in einem Blog eingebettete Dienste, nur mit Ihrer Zustimmung oder nach einem Klick zum Laden", "Vom jeweiligen Dienst festgelegt"],
    ],
    companyRegistration: (number: string) => `Firmenregistrierung ${number}`,
    companyLicence: (number: string) => `Tourismuslizenz ${number}`,
  },
});
