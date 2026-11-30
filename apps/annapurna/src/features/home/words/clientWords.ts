import { defineWords } from "@/lib/i18n/words";

/**
 * The words of the home feature's client components (the booking card, the menu's price, the phone's bar, the price
 * list, the request form, the gallery, sharing, a blog card), kept apart from the server's so only these go to the
 * browser. German addresses the visitor as "Sie".
 */
export const BOOKING_WORDS = defineWords({
  de: {
    title: (shortName: string) => `${shortName} buchen`,
    perPerson: "pro Person",
    priceFor: (label: string) => `Privattrek · Preis für ${label}`,
    startDate: "Startdatum",
    anyDay: "Privattrek: Sie starten an einem Tag Ihrer Wahl.",
    team: (team: string) => `Team: ${team}`,
    askOnWhatsApp: "Per WhatsApp anfragen",
    askByEmail: "Per E-Mail anfragen",
    emailSubject: (trekName: string) => `Buchungsanfrage: ${trekName}`,
    nothingToPay: "Jetzt nichts zu zahlen: Sie nehmen nur unverbindlich Kontakt auf.",
    menuPrice: (label: string) => `Pro Person · ${label}`,
    bar: { label: "Ihre Buchung", privateTrek: "Privattrek", bookOnWhatsApp: "Per WhatsApp buchen", chooseDate: "Termin wählen" },
    prices: { title: "Preis nach Gruppengröße", perPerson: "pro Person" },
    request: {
      nameError: "Bitte geben Sie Ihren Namen ein.",
      name: "Vollständiger Name",
      country: "Land",
      requests: "Besondere Wünsche",
      placeholder: "Ein zusätzlicher Ruhetag, vegetarisches Essen, ein Abstecher …",
      /** The group and the day (already written in the page's language), or "" before one is chosen. */
      summary: (group: string, startDate: string) => `Für ${group || "Ihre Gruppe"}${startDate ? `, Start am ${startDate}` : ""}. Gruppe und Startdatum ändern Sie in der Buchungsbox.`,
      sendWhatsApp: "Per WhatsApp senden",
      sendEmail: "Per E-Mail senden",
      nothingStored: "Auf dieser Website wird nichts gespeichert.",
    },
  },
  en: {
    title: (shortName: string) => `Book the ${shortName}`,
    perPerson: "per person",
    priceFor: (label: string) => `Private trek · price for ${label}`,
    startDate: "Start date",
    anyDay: "Private trek: start on any day you like.",
    team: (team: string) => `Team: ${team}`,
    askOnWhatsApp: "Enquire on WhatsApp",
    askByEmail: "Enquire by email",
    emailSubject: (trekName: string) => `Booking request: ${trekName}`,
    nothingToPay: "Nothing to pay now: this only starts the conversation.",
    menuPrice: (label: string) => `Per person · ${label}`,
    bar: { label: "Your booking", privateTrek: "Private trek", bookOnWhatsApp: "Book on WhatsApp", chooseDate: "Choose a date" },
    prices: { title: "Price by group size", perPerson: "per person" },
    request: {
      nameError: "Please enter your name.",
      name: "Full name",
      country: "Country",
      requests: "Special requests",
      placeholder: "An extra rest day, vegetarian meals, a side trip…",
      summary: (group: string, startDate: string) => `For ${group || "your group"}${startDate ? `, starting ${startDate}` : ""}. Change the group and the start date in the booking card.`,
      sendWhatsApp: "Send on WhatsApp",
      sendEmail: "Send by email",
      nothingStored: "Nothing is stored on this website.",
    },
  },
});

export const GALLERY_WORDS = defineWords({
  de: {
    openPhoto: (alt: string) => `Foto in voller Größe öffnen: ${alt}`,
    allPhotos: (count: number) => `Alle Fotos (${count})`,
  },
  en: {
    openPhoto: (alt: string) => `Open photo full size: ${alt}`,
    allPhotos: (count: number) => `All photos (${count})`,
  },
});

/** The share button and a blog card's link (a blog card is drawn in the browser on Blog). */
export const SMALL_PART_WORDS = defineWords({
  de: {
    share: { idle: "Teilen", copied: "Link kopiert", failed: "Link konnte nicht kopiert werden" },
    guideCard: { read: "Zum Blogartikel" },
  },
  en: {
    share: { idle: "Share", copied: "Link copied", failed: "Couldn't copy the link" },
    guideCard: { read: "Read the blog" },
  },
});
