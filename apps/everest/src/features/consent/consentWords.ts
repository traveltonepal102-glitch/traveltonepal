import { defineWords } from "@/lib/i18n/words";

/** The cookie banner's and the Cookie settings panel's words. German addresses the visitor as "du" (the brand guide). */
export const CONSENT_WORDS = defineWords({
  de: {
    banner: {
      heading: "Deine Privatsphäre, deine Wahl",
      text: "Wir verwenden nur, was für den Betrieb dieser Website nötig ist. Mit deiner Zustimmung zählen wir außerdem Seitenaufrufe (Google Analytics, geladen über den Google Tag Manager) und zeigen Karten und Videos anderer Dienste. Du kannst einzeln wählen oder deine Entscheidung jederzeit in den ",
      settingsLink: "Cookie-Einstellungen",
      beforePrivacy: " ändern. Mehr dazu in unserer ",
      privacyLink: "Datenschutzerklärung",
      end: ".",
      rejectAll: "Alle ablehnen",
      acceptAll: "Alle akzeptieren",
      allAllowed: "Alles erlaubt.",
      necessaryOnly: "Nur notwendige Funktionen sind aktiv. Karten und Videos fragen vor dem Laden.",
      stored: (what: string) => `${what} Du kannst das jederzeit in den Cookie-Einstellungen ändern.`,
      notStored: (what: string) => `${what} Dein Browser verhindert das Speichern, daher fragen wir beim nächsten Besuch erneut.`,
    },
    panel: {
      heading: "Deine Auswahl",
      notChosen: "Du hast noch nicht gewählt: Nur Notwendiges ist aktiv.",
      appliesNow: "Änderungen gelten sofort",
      alwaysOn: "Immer aktiv",
      necessary: { name: "Notwendig", text: "Hält die Website am Laufen und speichert diese Auswahl." },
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
      saved: "Gespeichert. Deine Auswahl gilt sofort.",
      notSaved: "Für diesen Besuch übernommen. Dein Browser verhindert das Speichern, daher fragen wir beim nächsten Mal erneut.",
    },
  },
  en: {
    banner: {
      heading: "Your privacy, your choice",
      text: "We use only what is needed to run this site. With your permission we also count page visits (Google Analytics, loaded through Google Tag Manager) and show maps and videos from other services. Choose one by one, or change your mind at any time, under ",
      settingsLink: "Cookie settings",
      beforePrivacy: ". Read our ",
      privacyLink: "privacy policy",
      end: ".",
      rejectAll: "Reject all",
      acceptAll: "Accept all",
      allAllowed: "Everything allowed.",
      necessaryOnly: "Only necessary functions are on. Maps and videos ask before loading.",
      stored: (what: string) => `${what} Change it any time in Cookie settings.`,
      notStored: (what: string) => `${what} Your browser blocks saving this, so we will ask again next visit.`,
    },
    panel: {
      heading: "Your choices",
      notChosen: "You have not chosen yet: only what is necessary is on.",
      appliesNow: "Changes apply right away",
      alwaysOn: "Always on",
      necessary: { name: "Necessary", text: "Keeps the site working and remembers this choice." },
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
});
