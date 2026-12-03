import type { MonthRating } from "@ttn/ui/lib/bestMonths";

import { defineWords } from "@/lib/i18n/words";

import type { DepositMethod } from "./types";

/**
 * The booking request's words that its logic writes (bookingCost, bookingDates, bookingRequest and the steps' checks):
 * counts, season notes, error messages and the message sent on WhatsApp or by email. German addresses the visitor as "Sie".
 */
export const BOOKING_WORDS = defineWords({
  en: {
    people: (count: number) => `${count} ${count === 1 ? "person" : "people"}`,
    porters: (count: number) => `${count} ${count === 1 ? "porter" : "porters"}`,
    percent: (share: number) => `${share}%`,
    nextPriceHint: (size: number, price: string) => `At ${size} ${size === 1 ? "person" : "people"}, each pays ${price}.`,
    seasonNotes: {
      best: "One of the best months for this trek",
      possible: "A possible month: ask us about the weather on the trail",
      avoid: "Not ideal: monsoon rain or deep winter on the trail. Ask us before you choose it",
    } as Record<MonthRating, string>,
    errors: {
      startDate: "Please pick a start date between today and a year from now.",
      name: "Please tell us your name.",
      nameTooLong: (max: number) => `Please keep your name under ${max} characters.`,
      email: "Please check your email, e.g. name@mail.com.",
      phone: "Please check the number, with its country code, e.g. +49 151 2345678.",
      tooLong: (max: number) => `Please keep it under ${max} characters.`,
    },
    message: {
      hello: (trek: string, days: string) => `Hello! I would like to book the ${trek} (${days}).`,
      startDate: "Start date",
      group: "Group",
      price: (perPerson: string, total: string, share: string, deposit: string) => `Price: ${perPerson} per person, ${total} in all (${share} deposit: ${deposit})`,
      depositBy: { card: "Deposit by: card", bank: "Deposit by: bank transfer" } as Record<DepositMethod, string>,
      name: "Name",
      email: "Email",
      whatsApp: "WhatsApp",
      country: "Country",
      notes: "Notes",
      subject: (trek: string, from: string) => `Booking request: ${trek}${from ? ` from ${from}` : ""}`,
    },
  },
  de: {
    people: (count: number) => `${count} ${count === 1 ? "Person" : "Personen"}`,
    porters: (count: number) => `${count} Träger`,
    percent: (share: number) => `${share} %`,
    nextPriceHint: (size: number, price: string) => `Bei ${size} ${size === 1 ? "Person" : "Personen"} zahlt jede Person ${price}.`,
    seasonNotes: {
      best: "Einer der besten Monate für diesen Trek",
      possible: "Ein möglicher Monat: Fragen Sie uns nach dem Wetter auf dem Weg",
      avoid: "Nicht ideal: Monsunregen oder tiefer Winter auf dem Weg. Bitte fragen Sie uns, bevor Sie ihn wählen",
    },
    errors: {
      startDate: "Bitte wählen Sie ein Startdatum zwischen heute und in einem Jahr.",
      name: "Bitte geben Sie Ihren Namen ein.",
      nameTooLong: (max: number) => `Ihr Name darf höchstens ${max} Zeichen lang sein.`,
      email: "Bitte prüfen Sie Ihre E-Mail-Adresse, z. B. name@mail.com.",
      phone: "Bitte prüfen Sie die Nummer mit Ländervorwahl, z. B. +49 151 2345678.",
      tooLong: (max: number) => `Bitte verwenden Sie höchstens ${max} Zeichen.`,
    },
    message: {
      hello: (trek: string, days: string) => `Hallo! Ich möchte den ${trek} (${days}) buchen.`,
      startDate: "Startdatum",
      group: "Gruppe",
      price: (perPerson: string, total: string, share: string, deposit: string) => `Preis: ${perPerson} pro Person, ${total} insgesamt (${share} Anzahlung: ${deposit})`,
      depositBy: { card: "Anzahlung: per Karte", bank: "Anzahlung: per Banküberweisung" },
      name: "Name",
      email: "E-Mail",
      whatsApp: "WhatsApp",
      country: "Land",
      notes: "Anmerkungen",
      subject: (trek: string, from: string) => `Buchungsanfrage: ${trek}${from ? ` ab ${from}` : ""}`,
    },
  },
});
