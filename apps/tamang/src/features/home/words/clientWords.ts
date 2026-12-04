import { defineWords } from "@/lib/i18n/words";

/**
 * The words of the trek page's client components (the gallery, the price rows, the phone's booking bar, a review's
 * photos), kept apart from the server's so only these go to the browser.
 */
export const GALLERY_WORDS = defineWords({
  en: {
    label: "Gallery",
    heading: "Life along the trail",
    count: (count: number) => (count === 1 ? "1 photo" : `${count} photos`),
    open: (caption: string) => `Open photo: ${caption}`,
    more: "more photos",
    allPhotos: (count: number) => `View all ${count} photos`,
  },
  de: {
    label: "Galerie",
    heading: "Leben am Trail",
    count: (count: number) => (count === 1 ? "1 Foto" : `${count} Fotos`),
    open: (caption: string) => `Foto öffnen: ${caption}`,
    more: "weitere Fotos",
    allPhotos: (count: number) => `Alle ${count} Fotos ansehen`,
  },
});

export const BOOKING_BAR_WORDS = defineWords({
  en: {
    groupSize: "Group size",
    perPerson: "Per person",
    each: (price: string) => `${price} each`,
    total: (travellers: string) => `Total for ${travellers}`,
    enquire: "Enquire about your dates",
    barLabel: "Book this trek",
    fromPerPerson: "From, per person",
    whatsApp: "WhatsApp us",
    enquireShort: "Enquire",
  },
  de: {
    groupSize: "Gruppengröße",
    perPerson: "Pro Person",
    each: (price: string) => `${price} pro Person`,
    total: (travellers: string) => `Gesamt für ${travellers}`,
    enquire: "Zu Ihren Reisedaten anfragen",
    barLabel: "Diesen Trek buchen",
    fromPerPerson: "Ab, pro Person",
    whatsApp: "Auf WhatsApp schreiben",
    enquireShort: "Anfragen",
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
    count: (count: number) => (count === 1 ? "1 Foto" : `${count} Fotos`),
  },
});
