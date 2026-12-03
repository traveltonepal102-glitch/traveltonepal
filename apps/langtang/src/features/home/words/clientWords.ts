import { defineWords } from "@/lib/i18n/words";

/**
 * The words of the trek page's client components (the gallery, the price rows, the phone's booking bar, a review's
 * photos), kept apart from the server's so only these go to the browser. German addresses the visitor as "Sie".
 */
export const GALLERY_WORDS = defineWords({
  en: {
    previous: "Previous photo",
    next: "Next photo",
    viewFullSize: (shown: number, count: number) => `${shown} / ${count} · View full size`,
    allPhotos: (count: number) => `All ${count} photos`,
  },
  de: {
    previous: "Vorheriges Foto",
    next: "Nächstes Foto",
    viewFullSize: (shown: number, count: number) => `${shown} / ${count} · Vollbild`,
    allPhotos: (count: number) => `Alle ${count} Fotos`,
  },
});

export const BOOKING_BAR_WORDS = defineWords({
  en: {
    perPerson: "/ person",
    seeInclusions: "See cost inclusion",
    people: "No. of people",
    pricePerPerson: "Price per person",
    tier: (label: string, price: string) => `${label}: ${price} per person`,
    barLabel: "Book this trek",
    fromPerPerson: "From, per person",
    bookOnWhatsApp: "Book on WhatsApp",
    bookNow: "Book now",
  },
  de: {
    perPerson: "/ Person",
    seeInclusions: "Leistungen ansehen",
    people: "Personenzahl",
    pricePerPerson: "Preis pro Person",
    tier: (label: string, price: string) => `${label}: ${price} pro Person`,
    barLabel: "Diesen Trek buchen",
    fromPerPerson: "Ab, pro Person",
    bookOnWhatsApp: "Über WhatsApp buchen",
    bookNow: "Jetzt buchen",
  },
});

export const REVIEW_PHOTO_WORDS = defineWords({
  en: {
    list: (name: string) => `Photos from ${name}'s review`,
    all: (count: number, name: string) => `All ${count} photos from ${name}'s review`,
    open: (index: number, name: string) => `Open photo ${index} from ${name}'s review`,
    viewerTitle: (name: string) => `${name}'s review`,
    count: (count: number) => `${count} photos`,
  },
  de: {
    list: (name: string) => `Fotos aus der Bewertung von ${name}`,
    all: (count: number, name: string) => `Alle ${count} Fotos aus der Bewertung von ${name}`,
    open: (index: number, name: string) => `Foto ${index} aus der Bewertung von ${name} öffnen`,
    viewerTitle: (name: string) => `Bewertung von ${name}`,
    count: (count: number) => `${count} Fotos`,
  },
});
