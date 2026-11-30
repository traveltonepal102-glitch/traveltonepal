import { defineWords } from "@/lib/i18n/words";

/**
 * The words of the home feature's client components (the booking card and its buttons, the request form, the price
 * tiles, the menu's price), kept apart from the server's so only these go to the browser. German says "du".
 */
export const BOOKING_WORDS = defineWords({
  de: {
    perPerson: " pro Person",
    forGroup: (label: string) => `für ${label} · privater Trek`,
    chooseGroup: "Wähle deine Gruppengröße",
    groupSize: "Gruppengröße",
    pricePerPerson: "Preis pro Person",
    biggerGroups: "Größere Gruppen zahlen weniger pro Person.",
    startDate: "Startdatum",
    anyDay: "Privater Trek: Du startest an jedem Tag, den du möchtest.",
    nothingToPay: "Jetzt nichts bezahlen: Damit beginnt nur das Gespräch.",
    bookOnWhatsApp: "Per WhatsApp buchen",
    bookByEmail: "Per E-Mail buchen",
    emailSubject: (trekName: string) => `Buchung: ${trekName}`,
    menuPrice: (label: string) => `Pro Person · ${label}`,
    prices: {
      eyebrow: "Preise",
      intro: "Jeder Trek ist privat und beginnt an dem Tag, den du wählst. Je größer deine Gruppe, desto niedriger der Preis pro Person.",
      mostChosen: "Am häufigsten gewählt",
      perPerson: "pro Person",
      yourChoice: "Deine Auswahl",
      choice: (label: string, price: string) => `${label} · ${price} pro Person`,
    },
    request: {
      nameError: "Bitte gib deinen Namen ein.",
      emailSubject: (trekName: string) => `Buchungsanfrage: ${trekName}`,
      name: "Vollständiger Name",
      country: "Land",
      requests: "Besondere Wünsche",
      placeholder: "Ein zusätzlicher Ruhetag, vegetarisches Essen, ein Abstecher …",
      /** The travellers and the day, already written in the page's language ("" before a day is chosen). */
      summary: (travellers: string, startDate: string) => `Für ${travellers}${startDate ? `, Start am ${startDate}` : ""}. Gruppe und Startdatum änderst du in der Buchungsbox.`,
      sendWhatsApp: "Per WhatsApp senden",
      sendEmail: "Per E-Mail senden",
      nothingStored: "Auf dieser Website wird nichts gespeichert.",
    },
  },
  en: {
    perPerson: " per person",
    forGroup: (label: string) => `for ${label} · private trek`,
    chooseGroup: "Choose your group size",
    groupSize: "Group size",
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
      eyebrow: "Prices",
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
      summary: (travellers: string, startDate: string) => `For ${travellers}${startDate ? `, starting ${startDate}` : ""}. Change the group and the start date in the booking card.`,
      sendWhatsApp: "Send on WhatsApp",
      sendEmail: "Send by email",
      nothingStored: "Nothing is stored on this website.",
    },
  },
});

/** The photo mosaic under the hero. */
export const GALLERY_WORDS = defineWords({
  de: {
    openPhoto: (alt: string) => `Foto in voller Größe öffnen: ${alt}`,
    openAll: (count: number) => `Alle ${count} Fotos öffnen`,
    morePhotos: (count: number) => `+${count} Fotos`,
    viewAll: (count: number) => `Alle ${count} ansehen`,
  },
  en: {
    openPhoto: (alt: string) => `Open photo full size: ${alt}`,
    openAll: (count: number) => `Open all ${count} photos`,
    morePhotos: (count: number) => `+${count} photos`,
    viewAll: (count: number) => `View all ${count}`,
  },
});

/** The itinerary's altitude profile and day list on the dark band. */
export const EXPLORER_WORDS = defineWords({
  de: {
    caption: "Übernachtungshöhe pro Tag: Wähle einen Tag aus",
    highest: (altitude: string, place: string, day: number) => `Höchster Punkt: ${altitude}, ${place} (Tag ${day})`,
    marker: (day: number, place: string, altitude: string) => `Tag ${day}: ${place}, ${altitude}`,
    note: "Die Zahlen sind die Tage, jede steht auf der Höhe der Übernachtung.",
    listDay: (number: string) => `TAG ${number}`,
    day: (day: number | undefined) => `Tag ${day ?? ""}`,
  },
  en: {
    caption: "Altitude by night: choose a day",
    highest: (altitude: string, place: string, day: number) => `Highest: ${altitude}, ${place} (day ${day})`,
    marker: (day: number, place: string, altitude: string) => `Day ${day}: ${place}, ${altitude}`,
    note: "The numbers are days; each sits at the altitude of that night.",
    listDay: (number: string) => `DAY ${number}`,
    day: (day: number | undefined) => `Day ${day ?? ""}`,
  },
});

/** A question group's button, the share button and a blog card's link (a blog card is drawn in the browser on Blog). */
export const SMALL_PART_WORDS = defineWords({
  de: {
    faq: { collapseAll: "Alle schließen", expandAll: "Alle öffnen" },
    share: { idle: "Teilen", copied: "Link kopiert", failed: "Link konnte nicht kopiert werden" },
    guideCard: { read: "Zum Blogartikel" },
  },
  en: {
    faq: { collapseAll: "Collapse all", expandAll: "Expand all" },
    share: { idle: "Share", copied: "Link copied", failed: "Couldn't copy the link" },
    guideCard: { read: "Read the blog" },
  },
});
