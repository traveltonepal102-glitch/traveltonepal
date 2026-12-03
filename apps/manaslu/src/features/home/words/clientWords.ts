import { defineWords } from "@/lib/i18n/words";

/**
 * The words of the home feature's client components (the booking card and its buttons, the menu's price, the phone's
 * bar, the price list, the request form, the gallery, sharing, a blog card), kept apart from the server's so only these
 * go to the browser. German addresses the visitor as "Sie".
 */
export const BOOKING_WORDS = defineWords({
  en: {
    title: (shortName: string) => `Book the ${shortName}`,
    perPerson: (label: string) => `per person · ${label}`,
    startDate: "Start date",
    anyDay: "Private trek: start on any day you like.",
    travellers: "Travellers",
    fewer: "One traveller fewer",
    more: "One more traveller",
    tip: (more: number, price: string) => `Add ${more} more and the price drops to ${price} per person.`,
    total: "Total",
    nothingToPay: "Nothing to pay now: this only starts the conversation.",
    bookOnWhatsApp: "Book on WhatsApp",
    bookByEmail: "Book by email",
    emailSubject: (trekName: string) => `Booking the ${trekName}`,
    menuPrice: (travellers: string) => `Per person · ${travellers}`,
    bar: { label: "Your booking", total: (travellers: string) => `${travellers} · total`, privateTrek: "Private trek", bookNow: "Book now" },
    prices: {
      eyebrow: "Dates and prices",
      intro: "Every trek is private and starts on the day you choose. The bigger your group, the lower the price per person.",
      mostChosen: "Most chosen",
      perPerson: " /person",
      selected: "Selected",
      select: "Select",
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
    title: (shortName: string) => `${shortName} buchen`,
    perPerson: (label: string) => `pro Person · ${label}`,
    startDate: "Startdatum",
    anyDay: "Privater Trek: Starten Sie an einem Tag Ihrer Wahl.",
    travellers: "Reisende",
    fewer: "Eine Person weniger",
    more: "Eine Person mehr",
    tip: (more: number, price: string) => `Mit ${more} ${more === 1 ? "weiteren Person" : "weiteren Personen"} sinkt der Preis auf ${price} pro Person.`,
    total: "Gesamt",
    nothingToPay: "Sie zahlen jetzt nichts: Damit beginnt nur das Gespräch.",
    bookOnWhatsApp: "Über WhatsApp buchen",
    bookByEmail: "Per E-Mail buchen",
    emailSubject: (trekName: string) => `Buchung: ${trekName}`,
    menuPrice: (travellers: string) => `Pro Person · ${travellers}`,
    bar: { label: "Ihre Buchung", total: (travellers: string) => `${travellers} · gesamt`, privateTrek: "Privater Trek", bookNow: "Jetzt buchen" },
    prices: {
      eyebrow: "Termine und Preise",
      intro: "Jeder Trek ist privat und beginnt an dem Tag, den Sie wählen. Je größer Ihre Gruppe, desto niedriger der Preis pro Person.",
      mostChosen: "Am häufigsten gewählt",
      perPerson: " /Person",
      selected: "Ausgewählt",
      select: "Auswählen",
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
    allPhotos: (count: number) => `All photos (${count})`,
  },
  de: {
    openPhoto: (alt: string) => `Foto in voller Größe öffnen: ${alt}`,
    allPhotos: (count: number) => `Alle Fotos (${count})`,
  },
});

/** The share button and a blog card's link (a blog card is drawn in the browser on Blogs). */
export const SMALL_PART_WORDS = defineWords({
  en: {
    share: { idle: "Share", copied: "Link copied", failed: "Couldn't copy the link" },
    guideCard: { read: "Read the blog" },
  },
  de: {
    share: { idle: "Teilen", copied: "Link kopiert", failed: "Link konnte nicht kopiert werden" },
    guideCard: { read: "Blogbeitrag lesen" },
  },
});
