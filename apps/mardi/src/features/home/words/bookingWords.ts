import { formatDays } from "@/lib/format";
import { defineWords } from "@/lib/i18n/words";

import type { BookingPromise } from "../bookingPromises";

/**
 * The booking card's words (its price, group sizes, start date, buttons, promises and instant help) and the fuller
 * request form's. Client components read them too, so only booking words live here. Messages that open WhatsApp or
 * email are written in the page's language. German addresses the visitor as "Sie".
 */
export const BOOKING_WORDS = defineWords({
  en: {
    card: {
      label: (trekName: string) => `Book the ${trekName}`,
      from: "From",
      perPerson: "/ person ·",
      trip: (days: number) => `${formatDays(days, "en")} trip`,
      promises: { private: "Private trek on your own dates", guide: "Licensed guide", guidePorters: "Licensed guide and porters" } satisfies Record<BookingPromise, string>,
    },
    groups: { legend: "Price per person by group size", perPerson: " per person" },
    startDate: "Start date",
    bookNow: "Book now",
    enquiry: "Make an enquiry",
    enquirySubject: (trekName: string) => `Enquiry about the ${trekName}`,
    help: {
      title: "Instant help",
      ways: "Call or WhatsApp",
      call: (phone: string) => `Call us on ${phone}`,
      whatsApp: "WhatsApp us",
      whatsAppMessage: (trekName: string) => `Hello! I have a question about the ${trekName}.`,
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
    card: {
      label: (trekName: string) => `${trekName} buchen`,
      from: "Ab",
      perPerson: "/ Person ·",
      trip: (days: number) => `${days}-tägige Reise`,
      promises: { private: "Privater Trek zu Ihren Wunschterminen", guide: "Lizenzierter Guide", guidePorters: "Lizenzierter Guide und Träger" },
    },
    groups: { legend: "Preis pro Person nach Gruppengröße", perPerson: " pro Person" },
    startDate: "Startdatum",
    bookNow: "Jetzt buchen",
    enquiry: "Anfrage stellen",
    enquirySubject: (trekName: string) => `Anfrage zum ${trekName}`,
    help: {
      title: "Schnelle Hilfe",
      ways: "Anruf oder WhatsApp",
      call: (phone: string) => `Rufen Sie uns an: ${phone}`,
      whatsApp: "Schreiben Sie uns auf WhatsApp",
      whatsAppMessage: (trekName: string) => `Hallo! Ich habe eine Frage zum ${trekName}.`,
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

/** The first message on WhatsApp or by email (bookingMessage.ts), in the page's language. */
export const BOOKING_MESSAGE_WORDS = defineWords({
  en: {
    hello: (trekName: string, days: string) => `Hello! I would like to book the ${trekName} (${days}).`,
    name: "Name",
    country: "Country",
    groupSize: "Group size",
    startDate: "Start date",
    requests: "Special requests",
    /** "1 traveller", "3 travellers". */
    travellers: ["traveller", "travellers"] as [one: string, many: string],
  },
  de: {
    hello: (trekName: string, days: string) => `Hallo! Ich möchte den ${trekName} buchen (${days}).`,
    name: "Name",
    country: "Land",
    groupSize: "Gruppengröße",
    startDate: "Startdatum",
    requests: "Besondere Wünsche",
    travellers: ["Reisender", "Reisende"],
  },
});
