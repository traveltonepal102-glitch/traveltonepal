import { defineWords } from "@/lib/i18n/words";

/**
 * The words of the home feature's client components (the booking card and its buttons, the request form, the price
 * tiles, the gallery, the itinerary explorer, a question group, sharing, a blog card), kept apart from the server's so
 * only these go to the browser. German addresses the visitor as "Sie".
 */
export const BOOKING_WORDS = defineWords({
  en: {
    perPerson: " / person",
    forGroup: (label: string) => `for ${label} · private trek`,
    chooseGroup: "Choose your group size",
    pricePerPerson: "Price per person",
    biggerGroups: "Bigger groups pay less per person.",
    startDate: "Start date",
    anyDay: "Private trek: start on any day you like.",
    nothingToPay: "Nothing to pay now: this only starts the conversation.",
    bookOnWhatsApp: "Book on WhatsApp",
    bookByEmail: "Book by email",
    emailSubject: (trekName: string) => `Booking the ${trekName}`,
    menuPrice: (label: string) => `Per person · ${label}`,
    prices: {
      eyebrow: "Dates and prices",
      intro: "Every trek is private and starts on the day you choose. The bigger your group, the lower the price per person.",
      mostChosen: "Most chosen",
      perPerson: "per person",
      yourChoice: "Your choice",
      choice: (label: string, price: string) => `${label} · ${price} per person`,
    },
    request: {
      nameError: "Please enter your name.",
      emailSubject: (trekName: string) => `Booking request: ${trekName}`,
      name: "Full name",
      country: "Country",
      requests: "Special requests",
      placeholder: "An extra rest day, vegetarian meals, a side trip…",
      summary: (travellers: string, startDate: string) => `For ${travellers}${startDate ? `, starting ${startDate}` : ""}. Change the group and the day in the booking card.`,
      sendWhatsApp: "Send on WhatsApp",
      sendEmail: "Send by email",
      nothingStored: "Nothing is stored on this website.",
    },
  },
  de: {
    perPerson: " / Person",
    forGroup: (label: string) => `für ${label} · privater Trek`,
    chooseGroup: "Wählen Sie Ihre Gruppengröße",
    pricePerPerson: "Preis pro Person",
    biggerGroups: "Größere Gruppen zahlen weniger pro Person.",
    startDate: "Startdatum",
    anyDay: "Privater Trek: Starten Sie an einem Tag Ihrer Wahl.",
    nothingToPay: "Sie zahlen jetzt nichts: Damit beginnt nur das Gespräch.",
    bookOnWhatsApp: "Über WhatsApp buchen",
    bookByEmail: "Per E-Mail buchen",
    emailSubject: (trekName: string) => `Buchung: ${trekName}`,
    menuPrice: (label: string) => `Pro Person · ${label}`,
    prices: {
      eyebrow: "Termine und Preise",
      intro: "Jeder Trek ist privat und beginnt an dem Tag, den Sie wählen. Je größer Ihre Gruppe, desto niedriger der Preis pro Person.",
      mostChosen: "Am häufigsten gewählt",
      perPerson: "pro Person",
      yourChoice: "Ihre Wahl",
      choice: (label: string, price: string) => `${label} · ${price} pro Person`,
    },
    request: {
      nameError: "Bitte geben Sie Ihren Namen ein.",
      emailSubject: (trekName: string) => `Buchungsanfrage: ${trekName}`,
      name: "Vollständiger Name",
      country: "Land",
      requests: "Besondere Wünsche",
      placeholder: "Ein zusätzlicher Ruhetag, vegetarisches Essen, ein Abstecher …",
      summary: (travellers: string, startDate: string) => `Für ${travellers}${startDate ? `, Start am ${startDate}` : ""}. Gruppe und Tag ändern Sie in der Buchungskarte.`,
      sendWhatsApp: "Über WhatsApp senden",
      sendEmail: "Per E-Mail senden",
      nothingStored: "Auf dieser Website wird nichts gespeichert.",
    },
  },
});

export const GALLERY_WORDS = defineWords({
  en: {
    openPhoto: (alt: string) => `Open photo full size: ${alt}`,
    openAll: (count: number) => `Open all ${count} photos`,
    morePhotos: (count: number) => `+${count} photos`,
    viewAll: (count: number) => `View all ${count}`,
  },
  de: {
    openPhoto: (alt: string) => `Foto in voller Größe öffnen: ${alt}`,
    openAll: (count: number) => `Alle ${count} Fotos öffnen`,
    morePhotos: (count: number) => `+${count} Fotos`,
    viewAll: (count: number) => `Alle ${count} ansehen`,
  },
});

export const EXPLORER_WORDS = defineWords({
  en: {
    caption: "Altitude by night: choose a day to read it",
    highest: (altitude: string, place: string, day: number) => `Highest: ${altitude}, ${place} (day ${day})`,
    marker: (day: number, place: string, altitude: string) => `Day ${day}: ${place}, ${altitude}`,
    note: "Numbers are days; each sits at that night's place and altitude.",
    listDay: (number: string) => `DAY ${number}`,
    day: (day: number | undefined) => `Day ${day ?? ""}`,
  },
  de: {
    caption: "Höhe pro Nacht: Wählen Sie einen Tag, um ihn zu lesen",
    highest: (altitude: string, place: string, day: number) => `Höchster Punkt: ${altitude}, ${place} (Tag ${day})`,
    marker: (day: number, place: string, altitude: string) => `Tag ${day}: ${place}, ${altitude}`,
    note: "Die Zahlen sind Tage; jede steht am Ort und auf der Höhe der jeweiligen Nacht.",
    listDay: (number: string) => `TAG ${number}`,
    day: (day: number | undefined) => `Tag ${day ?? ""}`,
  },
});

/** A question group's button, the share button and a blog card's link (a blog card is drawn in the browser on Blogs). */
export const SMALL_PART_WORDS = defineWords({
  en: {
    faq: { collapseAll: "Collapse all", expandAll: "Expand all" },
    share: { idle: "Share", copied: "Link copied", failed: "Couldn't copy the link" },
    guideCard: { read: "Read the blog" },
  },
  de: {
    faq: { collapseAll: "Alle schließen", expandAll: "Alle öffnen" },
    share: { idle: "Teilen", copied: "Link kopiert", failed: "Link konnte nicht kopiert werden" },
    guideCard: { read: "Blogbeitrag lesen" },
  },
});
