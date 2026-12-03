import { defineWords } from "@/lib/i18n/words";

/**
 * The contact form's words: its fields, the checks' messages, the message written for WhatsApp or the email, and what
 * shows once it opened. German says "du".
 */
export const CONTACT_FORM_WORDS = defineWords({
  de: {
    heading: "Schreib uns",
    intro: "Erzähl uns von deiner Reise. Wir antworten mit Tipps und einem Preis für deine Gruppe.",
    labels: { name: "Vor- und Nachname", email: "E-Mail", phone: "Telefon oder WhatsApp", country: "Land", trek: "Welcher Trek interessiert dich?", group: "Gruppengröße", startDate: "Gewünschtes Startdatum", message: "Deine Nachricht" },
    noTrek: "Weiß ich noch nicht",
    noGroup: "Steht noch nicht fest",
    messagePlaceholder: "Was möchtest du wissen?",
    sendWhatsApp: "Per WhatsApp senden",
    sendEmail: "Per E-Mail senden",
    channels: { whatsapp: "WhatsApp", email: "deinem E-Mail-Programm" },
    opened: (channel: string) => `Deine Nachricht ist in ${channel} vorbereitet. Tippe dort auf „Senden“, damit sie bei uns ankommt.`,
    privacy: "Deine Nachricht öffnet sich in WhatsApp oder deinem E-Mail-Programm. Auf dieser Website wird nichts gespeichert.",
    errors: {
      name: "Bitte gib deinen Namen ein.",
      nameTooLong: "Dein Name darf höchstens 80 Zeichen lang sein.",
      email: "Bitte gib eine gültige E-Mail-Adresse ein, z. B. anna@example.com.",
      emailTooLong: "Deine E-Mail-Adresse darf höchstens 120 Zeichen lang sein.",
      phoneTooLong: "Deine Telefonnummer darf höchstens 30 Zeichen lang sein.",
      phone: "Bitte verwende für die Telefonnummer nur Ziffern und + ( ) -.",
      countryTooLong: "Das Land darf höchstens 60 Zeichen lang sein.",
      startDate: "Bitte wähle ein Datum im Kalender aus.",
      messageTooShort: "Bitte schreib uns etwas mehr, mindestens 10 Zeichen.",
      messageTooLong: (max: number) => `Deine Nachricht darf höchstens ${max} Zeichen lang sein.`,
    },
    message: {
      hello: "Hallo! Ich habe eine Frage zu einem Trek.",
      name: "Name",
      email: "E-Mail",
      phone: "Telefon",
      country: "Land",
      trek: "Trek",
      startDate: "Gewünschtes Startdatum",
      group: "Gruppe",
      subject: (name: string, trek: string) => `Trek-Anfrage von ${name}${trek ? `: ${trek}` : ""}`,
    },
  },
  en: {
    heading: "Send us a message",
    intro: "Tell us about your trip and we will reply with advice and a price for your group.",
    labels: { name: "Full name", email: "Email", phone: "Phone or WhatsApp", country: "Country", trek: "Trek you are interested in", group: "Group size", startDate: "Preferred start date", message: "Your message" },
    noTrek: "I'm not sure yet",
    noGroup: "Not sure yet",
    messagePlaceholder: "What would you like to know?",
    sendWhatsApp: "Send on WhatsApp",
    sendEmail: "Send by email",
    channels: { whatsapp: "WhatsApp", email: "your email app" },
    opened: (channel: string) => `Your message is ready in ${channel}. Press send there to reach us.`,
    privacy: "Your message opens in WhatsApp or your email app. Nothing is stored on this website.",
    errors: {
      name: "Please enter your name.",
      nameTooLong: "Please keep your name under 80 characters.",
      email: "Please enter a valid email address, like anna@example.com.",
      emailTooLong: "Please keep your email under 120 characters.",
      phoneTooLong: "Please keep your phone number under 30 characters.",
      phone: "Please use only numbers and + ( ) - in your phone number.",
      countryTooLong: "Please keep the country under 60 characters.",
      startDate: "Please choose a date from the calendar.",
      messageTooShort: "Please tell us a little more, at least 10 characters.",
      messageTooLong: (max: number) => `Please keep your message under ${max} characters.`,
    },
    message: {
      hello: "Hello! I have a question about a trek.",
      name: "Name",
      email: "Email",
      phone: "Phone",
      country: "Country",
      trek: "Trek",
      startDate: "Preferred start date",
      group: "Group",
      subject: (name: string, trek: string) => `Trek enquiry from ${name}${trek ? `: ${trek}` : ""}`,
    },
  },
});

/** Where the message opened. */
export type ContactChannel = keyof (typeof CONTACT_FORM_WORDS)["de"]["channels"];
