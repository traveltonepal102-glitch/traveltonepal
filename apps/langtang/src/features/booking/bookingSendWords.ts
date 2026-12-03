import { defineWords } from "@/lib/i18n/words";

import type { DepositMethod } from "./types";

/** Step 3's and the confirmation's words (ReviewStep, RequestReady, SendRequestLinks). */
export const BOOKING_SEND_WORDS = defineWords({
  en: {
    heading: "Review and send your request",
    rows: { trek: "Trek", startDate: "Start date", people: "People", lead: "Lead traveller" },
    change: "Change",
    changeLabel: (row: string) => `Change ${row.toLowerCase()}`,
    methodLegend: (share: string) => `How would you like to pay your ${share} deposit?`,
    methods: {
      card: { title: "Card", text: "We tell you how to pay by card when we confirm your date." },
      bank: { title: "Bank transfer", text: "We email our bank details. International bank fees are yours." },
    } as Record<DepositMethod, { title: string; text: string }>,
    agree: { before: "I agree to the ", terms: "booking terms", after: ", including free cancellation 72 hours or more before the start." },
    agreeError: "Please accept the booking terms to send your request.",
    nothingPaid: "Nothing is paid on this website. Your request opens in WhatsApp or your email app, ready to send.",
    sendWhatsApp: "Send on WhatsApp",
    sendEmail: "Send by email",
    ready: {
      heading: (firstName: string) => `Your request is ready${firstName ? `, ${firstName}` : ""}`,
      text: (trek: string) => `Your ${trek} request opened in a new window. Once you send it, your date is ours to confirm: it is held when you have our written confirmation and your deposit is paid.`,
      next: "What happens next",
      send: { title: "Send the message", text: "It opened in WhatsApp or your email app, ready to send. Nothing has been sent until you press send there." },
      confirm: (founder: string) => (founder ? `${founder} confirms your date` : "We confirm your date"),
      confirmText: "On WhatsApp or by email, usually within 24 hours, with your guide and how to pay the deposit.",
      passports: { title: "You send passport details", text: "For every trekker, so we can get the national park permit." },
      meet: "Meet us in Kathmandu",
      meetText: (date: string, balance: string) => `The day before you start, ${date}: meet your guide${balance ? ` and pay the balance of ${balance}` : ""}.`,
      whatsAppAgain: "Open WhatsApp again",
      emailAgain: "Open the email again",
      backTo: (trek: string) => `Back to the ${trek}`,
    },
  },
  de: {
    heading: "Anfrage prüfen und senden",
    rows: { trek: "Trek", startDate: "Startdatum", people: "Personen", lead: "Kontaktperson" },
    change: "Ändern",
    changeLabel: (row: string) => `${row} ändern`,
    methodLegend: (share: string) => `Wie möchten Sie Ihre Anzahlung von ${share} bezahlen?`,
    methods: {
      card: { title: "Karte", text: "Wie Sie mit Karte zahlen, teilen wir Ihnen mit, wenn wir Ihren Termin bestätigen." },
      bank: { title: "Banküberweisung", text: "Wir senden Ihnen unsere Bankverbindung per E-Mail. Internationale Bankgebühren tragen Sie." },
    },
    agree: { before: "Ich akzeptiere die ", terms: "Buchungsbedingungen", after: ", einschließlich der kostenlosen Stornierung bis 72 Stunden vor dem Start." },
    agreeError: "Bitte akzeptieren Sie die Buchungsbedingungen, um Ihre Anfrage zu senden.",
    nothingPaid: "Auf dieser Website wird nichts bezahlt. Ihre Anfrage öffnet sich fertig zum Senden in WhatsApp oder Ihrem E-Mail-Programm.",
    sendWhatsApp: "Per WhatsApp senden",
    sendEmail: "Per E-Mail senden",
    ready: {
      heading: (firstName: string) => `Ihre Anfrage ist bereit${firstName ? `, ${firstName}` : ""}`,
      text: (trek: string) => `Ihre Anfrage für den ${trek} hat sich in einem neuen Fenster geöffnet. Sobald Sie sie senden, bestätigen wir Ihren Termin: Er ist fest, sobald Sie unsere schriftliche Bestätigung haben und Ihre Anzahlung bezahlt ist.`,
      next: "So geht es weiter",
      send: { title: "Nachricht senden", text: "Sie hat sich fertig zum Senden in WhatsApp oder Ihrem E-Mail-Programm geöffnet. Gesendet ist sie erst, wenn Sie dort auf „Senden“ drücken." },
      confirm: (founder: string) => (founder ? `${founder} bestätigt Ihren Termin` : "Wir bestätigen Ihren Termin"),
      confirmText: "Per WhatsApp oder E-Mail, meist innerhalb von 24 Stunden, mit Ihrem Guide und den Angaben zur Anzahlung.",
      passports: { title: "Sie senden uns Ihre Passdaten", text: "Von jedem Trekker, damit wir die Genehmigung des Nationalparks beantragen können." },
      meet: "Treffen in Kathmandu",
      meetText: (date: string, balance: string) => `Am Tag vor Ihrem Start am ${date}: Sie treffen Ihren Guide${balance ? ` und zahlen den Restbetrag von ${balance}` : ""}.`,
      whatsAppAgain: "WhatsApp erneut öffnen",
      emailAgain: "E-Mail erneut öffnen",
      backTo: (trek: string) => `Zurück zum ${trek}`,
    },
  },
});
