import { defineWords } from "@/lib/i18n/words";

/**
 * The contact form's words: its fields, the checks' messages, the message written for WhatsApp or the email, and what
 * shows once it opened. German says "Sie".
 */
export const CONTACT_FORM_WORDS = defineWords({
  en: {
    eyebrow: "Plan your trek",
    heading: "Tell us about your trip",
    intro: "Questions only are fine too. Fields marked * are needed to reply.",
    labels: { name: "Your name", email: "Email", phone: "Phone or WhatsApp", country: "Country", trek: "Trek", group: "Travellers", startDate: "Start date", message: "Your message" },
    noTrek: "I'm not sure yet",
    noGroup: "Not sure yet",
    messagePlaceholder: "What would you like to see? Anything we should know?",
    sendWhatsApp: "Send on WhatsApp",
    sendEmail: "Send by email",
    channels: { whatsapp: "WhatsApp", email: "your email app" },
    opened: (channel: string) => `Your message is ready in ${channel}. Press send there to reach us.`,
    privacy: "Nothing is stored on this website: the button opens WhatsApp or your email app with your message filled in.",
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
  de: {
    eyebrow: "Ihren Trek planen",
    heading: "Erzählen Sie uns von Ihrer Reise",
    intro: "Auch reine Fragen sind willkommen. Felder mit * brauchen wir für unsere Antwort.",
    labels: { name: "Ihr Name", email: "E-Mail", phone: "Telefon oder WhatsApp", country: "Land", trek: "Trek", group: "Reisende", startDate: "Startdatum", message: "Ihre Nachricht" },
    noTrek: "Weiß ich noch nicht",
    noGroup: "Steht noch nicht fest",
    messagePlaceholder: "Was möchten Sie erleben? Gibt es etwas, das wir wissen sollten?",
    sendWhatsApp: "Per WhatsApp senden",
    sendEmail: "Per E-Mail senden",
    channels: { whatsapp: "WhatsApp", email: "Ihrem E-Mail-Programm" },
    opened: (channel: string) => `Ihre Nachricht ist in ${channel} vorbereitet. Tippen Sie dort auf „Senden“, damit sie bei uns ankommt.`,
    privacy: "Auf dieser Website wird nichts gespeichert: Der Knopf öffnet WhatsApp oder Ihr E-Mail-Programm mit Ihrer fertigen Nachricht.",
    errors: {
      name: "Bitte geben Sie Ihren Namen ein.",
      nameTooLong: "Ihr Name darf höchstens 80 Zeichen lang sein.",
      email: "Bitte geben Sie eine gültige E-Mail-Adresse ein, z. B. anna@example.com.",
      emailTooLong: "Ihre E-Mail-Adresse darf höchstens 120 Zeichen lang sein.",
      phoneTooLong: "Ihre Telefonnummer darf höchstens 30 Zeichen lang sein.",
      phone: "Bitte verwenden Sie für die Telefonnummer nur Ziffern und + ( ) -.",
      countryTooLong: "Das Land darf höchstens 60 Zeichen lang sein.",
      startDate: "Bitte wählen Sie ein Datum im Kalender aus.",
      messageTooShort: "Bitte schreiben Sie uns etwas mehr, mindestens 10 Zeichen.",
      messageTooLong: (max: number) => `Ihre Nachricht darf höchstens ${max} Zeichen lang sein.`,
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
});

/** Where the message opened. */
export type ContactChannel = keyof (typeof CONTACT_FORM_WORDS)["en"]["channels"];
