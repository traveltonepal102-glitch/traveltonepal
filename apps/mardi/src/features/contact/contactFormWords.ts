import { defineWords } from "@/lib/i18n/words";

/**
 * The contact form's words: its fields, the checks' messages, the message written for WhatsApp or the email, and what
 * shows once it opened. German says "Sie".
 */
export const CONTACT_FORM_WORDS = defineWords({
  en: {
    heading: "Send us your trek plans",
    optional: "(optional)",
    labels: { name: "Full name", email: "Email", phone: "Phone or WhatsApp", country: "Country", trek: "Trek", group: "Group size", startDate: "Preferred start date", message: "Your message" },
    noTrek: "Not sure yet",
    noGroup: "Choose",
    messagePlaceholder: "What would you like to know?",
    sendWhatsApp: "Send on WhatsApp",
    sendEmail: "Send by email",
    channels: { whatsapp: "WhatsApp", email: "your email app" },
    opened: (channel: string) => `Your message is ready in ${channel}. Press send there to reach us.`,
    privacy: "This website does not store your message. It opens WhatsApp or your email app with your words filled in.",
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
    heading: "Schicken Sie uns Ihre Trekpläne",
    optional: "(optional)",
    labels: { name: "Vor- und Nachname", email: "E-Mail", phone: "Telefon oder WhatsApp", country: "Land", trek: "Trek", group: "Gruppengröße", startDate: "Gewünschtes Startdatum", message: "Ihre Nachricht" },
    noTrek: "Weiß ich noch nicht",
    noGroup: "Bitte wählen",
    messagePlaceholder: "Was möchten Sie wissen?",
    sendWhatsApp: "Per WhatsApp senden",
    sendEmail: "Per E-Mail senden",
    channels: { whatsapp: "WhatsApp", email: "Ihrem E-Mail-Programm" },
    opened: (channel: string) => `Ihre Nachricht ist in ${channel} vorbereitet. Tippen Sie dort auf „Senden“, damit sie bei uns ankommt.`,
    privacy: "Diese Website speichert Ihre Nachricht nicht. Sie öffnet WhatsApp oder Ihr E-Mail-Programm mit Ihrem Text.",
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
