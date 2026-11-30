import { defineWords } from "@/lib/i18n/words";

/** The cookie banner's and the Cookie settings panel's words (Annapurna Trekking's German, adapted to this website). German addresses the visitor as "Sie". */
export const CONSENT_WORDS = defineWords({
  en: {
    banner: {
      heading: "Cookies, briefly",
      text: "We use necessary cookies to run this site and, with your OK, analytics (Google Analytics through Google Tag Manager) to make it better. Videos and maps from other services ask before they load.",
      link: "How we use cookies",
      acceptAll: "Accept all",
      onlyNecessary: "Only necessary",
      allAllowed: "Everything allowed.",
      necessaryOnly: "Only necessary functions are on. Maps and videos ask before loading.",
      stored: (what: string) => `${what} Change it any time in Cookie settings.`,
      notStored: (what: string) => `${what} Your browser blocks saving this, so we will ask again next visit.`,
    },
    panel: {
      heading: "Your current choices",
      notChosen: "You have not chosen yet: only necessary functions are on.",
      appliesNow: "Changes apply right away",
      necessary: { name: "Necessary", text: "Keeps the site working and remembers this choice. Always on." },
      analytics: {
        name: "Analytics",
        text: "Google Analytics, loaded through Google Tag Manager, counts page visits so we can see which pages help people. Never used for advertising.",
      },
      externalMedia: {
        name: "External media",
        text: "The office map on the Contact page, and videos and embeds in blogs. They send data to Google or another service when they load, so without this each one asks first. Route maps on trek pages always load.",
      },
      rejectAll: "Reject all",
      acceptAll: "Accept all",
      save: "Save my choices",
      saved: "Saved. Your choice applies right away.",
      notSaved: "Applied for this visit. Your browser blocks saving it, so we will ask again next time.",
    },
  },
  de: {
    banner: {
      heading: "Cookies, kurz erklärt",
      text: "Wir verwenden notwendige Cookies für den Betrieb dieser Website und, mit Ihrer Zustimmung, Analyse (Google Analytics, geladen über den Google Tag Manager), um sie zu verbessern. Videos und Karten anderer Dienste fragen vor dem Laden.",
      link: "So verwenden wir Cookies",
      acceptAll: "Alle akzeptieren",
      onlyNecessary: "Nur notwendige",
      allAllowed: "Alles erlaubt.",
      necessaryOnly: "Nur notwendige Funktionen sind aktiv. Karten und Videos fragen vor dem Laden.",
      stored: (what: string) => `${what} Sie können das jederzeit in den Cookie-Einstellungen ändern.`,
      notStored: (what: string) => `${what} Ihr Browser verhindert das Speichern, daher fragen wir beim nächsten Besuch erneut.`,
    },
    panel: {
      heading: "Ihre aktuelle Auswahl",
      notChosen: "Sie haben noch nicht gewählt: Nur notwendige Funktionen sind aktiv.",
      appliesNow: "Änderungen gelten sofort",
      necessary: { name: "Notwendig", text: "Hält die Website am Laufen und speichert diese Auswahl. Immer aktiv." },
      analytics: {
        name: "Analyse",
        text: "Google Analytics, geladen über den Google Tag Manager, zählt Seitenaufrufe, damit wir sehen, welche Seiten weiterhelfen. Nie für Werbung genutzt.",
      },
      externalMedia: {
        name: "Externe Medien",
        text: "Die Bürokarte auf der Kontaktseite sowie Videos und eingebettete Inhalte in Blogs. Beim Laden senden sie Daten an Google oder einen anderen Dienst, daher fragt ohne diese Zustimmung jedes Element zuerst. Routenkarten auf den Trekseiten werden immer geladen.",
      },
      rejectAll: "Alle ablehnen",
      acceptAll: "Alle akzeptieren",
      save: "Auswahl speichern",
      saved: "Gespeichert. Ihre Auswahl gilt sofort.",
      notSaved: "Für diesen Besuch übernommen. Ihr Browser verhindert das Speichern, daher fragen wir beim nächsten Mal erneut.",
    },
  },
});
