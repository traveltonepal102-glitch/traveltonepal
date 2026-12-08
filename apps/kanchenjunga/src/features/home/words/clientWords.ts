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
    yourGroup: "Your group",
    startMonth: "Your start month",
    exactDay: "Exact start day",
    ratings: { best: "Best", possible: "Possible", avoid: "Not advised" },
    summary: (group: string, month: string) => (month ? `${group} · starting ${month}` : group),
    prices: {
      eyebrow: "Dates and prices",
      intro: "Every trek is private and starts on the day you choose. The bigger your group, the lower the price per person.",
      mostChosen: "Most chosen",
      perPerson: "per person",
      yourChoice: "Your choice",
      choice: (label: string, price: string) => `${label} · ${price} per person`,
      inPrice: "In the price",
      yourTrek: "Your trek",
      saving: (amount: string, smallest: string) => `${amount} less per person than ${smallest}`,
      step: (number: number) => `Step ${number}`,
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
    yourGroup: "Ihre Gruppe",
    startMonth: "Ihr Startmonat",
    exactDay: "Genauer Starttag",
    ratings: { best: "Beste Zeit", possible: "Möglich", avoid: "Nicht empfohlen" },
    summary: (group: string, month: string) => (month ? `${group} · Start ${month}` : group),
    prices: {
      eyebrow: "Termine und Preise",
      intro: "Jeder Trek ist privat und beginnt an dem Tag, den Sie wählen. Je größer Ihre Gruppe, desto niedriger der Preis pro Person.",
      mostChosen: "Am häufigsten gewählt",
      perPerson: "pro Person",
      yourChoice: "Ihre Wahl",
      choice: (label: string, price: string) => `${label} · ${price} pro Person`,
      inPrice: "Im Preis enthalten",
      yourTrek: "Ihr Trek",
      saving: (amount: string, smallest: string) => `${amount} weniger pro Person als ${smallest}`,
      step: (number: number) => `Schritt ${number}`,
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
    viewAll: (count: number) => `View all ${count} photos`,
    eyebrow: "Photos from the trail",
    title: "What you will see on the way",
    openGallery: "Open the gallery",
  },
  de: {
    openPhoto: (alt: string) => `Foto in voller Größe öffnen: ${alt}`,
    openAll: (count: number) => `Alle ${count} Fotos öffnen`,
    morePhotos: (count: number) => `+${count} Fotos`,
    viewAll: (count: number) => `Alle ${count} Fotos ansehen`,
    eyebrow: "Fotos vom Weg",
    title: "Was Sie unterwegs sehen",
    openGallery: "Galerie öffnen",
  },
});

export const ITINERARY_WORDS = defineWords({
  en: {
    openAll: "Expand all days",
    closeAll: "Collapse all days",
    day: (day: number) => `Day ${day}`,
    highPoint: "High point",
  },
  de: {
    openAll: "Alle Tage aufklappen",
    closeAll: "Alle Tage zuklappen",
    day: (day: number) => `Tag ${day}`,
    highPoint: "Höchster Punkt",
  },
});

/** The questions' "Expand all", the review carousel's buttons, the share button and a blog card's link (a blog card is drawn in the browser on Blogs). */
export const SMALL_PART_WORDS = defineWords({
  en: {
    faq: { collapseAll: "Collapse all", expandAll: "Expand all" },
    reviews: { previous: "Previous reviews", next: "Next reviews", show: (number: number, count: number) => `Show review ${number} of ${count}` },
    share: { idle: "Share", copied: "Link copied", failed: "Couldn't copy the link" },
    guideCard: { read: "Read the blog" },
  },
  de: {
    faq: { collapseAll: "Alle schließen", expandAll: "Alle öffnen" },
    reviews: { previous: "Vorherige Bewertungen", next: "Nächste Bewertungen", show: (number: number, count: number) => `Bewertung ${number} von ${count} zeigen` },
    share: { idle: "Teilen", copied: "Link kopiert", failed: "Link konnte nicht kopiert werden" },
    guideCard: { read: "Blogbeitrag lesen" },
  },
});
