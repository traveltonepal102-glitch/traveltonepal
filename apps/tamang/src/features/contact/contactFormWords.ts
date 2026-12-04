import { defineWords } from "@/lib/i18n/words";

/**
 * The contact form's words: its fields, the checks' messages, the message written for WhatsApp or the email, and what
 * shows once it opened.
 */
export const CONTACT_FORM_WORDS = defineWords({
  en: {
    eyebrow: "Enquiry",
    heading: "Tell us about your trip",
    optional: "(optional)",
    labels: { name: "Your name *", email: "Email *", country: "Country", phone: "WhatsApp number", startDate: "When would you like to go?", group: "Group size", message: "Your message *" },
    topicLegend: "I am interested in",
    /** The topics after the website's own treks (design: Contact, "I am interested in"). */
    otherTopics: ["Dates and prices", "A custom trip", "Something else"] as readonly string[],
    noGroup: "Not sure yet",
    messagePlaceholder: "Fitness, diet, questions about homestays…",
    checkFields: "Please check the fields marked below.",
    sendWhatsApp: "Send on WhatsApp",
    sendEmail: "Send by email",
    privacy: "Your message opens in WhatsApp or your email app. Nothing is stored on this website.",
    privacyLink: "Privacy",
    errors: {
      name: "Please tell us your name.",
      nameTooLong: "Please keep your name under 80 characters.",
      email: "Please check your email, e.g. name@mail.com.",
      emailTooLong: "Please keep your email under 120 characters.",
      phoneTooLong: "Please keep your phone number under 30 characters.",
      phone: "Please use only numbers and + ( ) - in your phone number.",
      countryTooLong: "Please keep the country under 60 characters.",
      startDate: "Please choose a date from the calendar.",
      messageTooShort: "Please write a short message so we know how to help (at least 10 characters).",
      messageTooLong: (max: number) => `Please keep your message under ${max} characters.`,
    },
    message: {
      hello: "Hello! I have a question about a trek.",
      name: "Name",
      email: "Email",
      phone: "Phone",
      country: "Country",
      topic: "About",
      startDate: "Preferred start date",
      group: "Group",
      subject: (name: string, topic: string) => `Trek enquiry from ${name}${topic ? `: ${topic}` : ""}`,
    },
    sent: {
      channels: { whatsapp: "WhatsApp", email: "your email app" },
      heading: (firstName: string, channel: string) => `Thank you, ${firstName}. Your message is ready in ${channel}.`,
      text: (email: string) => `Press send there to reach us. We'll reply to ${email}.`,
      faster: "Want a faster answer? Message us on WhatsApp.",
      whatsApp: "Message us on WhatsApp",
      again: "Send another message",
    },
  },
  de: {
    eyebrow: "Anfrage",
    heading: "Erzählen Sie uns von Ihrer Reise",
    optional: "(optional)",
    labels: { name: "Ihr Name *", email: "E-Mail *", country: "Land", phone: "WhatsApp-Nummer", startDate: "Wann möchten Sie reisen?", group: "Gruppengröße", message: "Ihre Nachricht *" },
    topicLegend: "Ich interessiere mich für",
    otherTopics: ["Termine und Preise", "Eine individuelle Reise", "Etwas anderes"],
    noGroup: "Steht noch nicht fest",
    messagePlaceholder: "Fitness, Ernährung, Fragen zu den Homestays …",
    checkFields: "Bitte prüfen Sie die unten markierten Felder.",
    sendWhatsApp: "Per WhatsApp senden",
    sendEmail: "Per E-Mail senden",
    privacy: "Ihre Nachricht öffnet sich in WhatsApp oder Ihrem E-Mail-Programm. Auf dieser Website wird nichts gespeichert.",
    privacyLink: "Datenschutz",
    errors: {
      name: "Bitte geben Sie Ihren Namen ein.",
      nameTooLong: "Ihr Name darf höchstens 80 Zeichen lang sein.",
      email: "Bitte prüfen Sie Ihre E-Mail-Adresse, z. B. name@mail.com.",
      emailTooLong: "Ihre E-Mail-Adresse darf höchstens 120 Zeichen lang sein.",
      phoneTooLong: "Ihre Telefonnummer darf höchstens 30 Zeichen lang sein.",
      phone: "Bitte verwenden Sie für die Telefonnummer nur Ziffern und + ( ) -.",
      countryTooLong: "Das Land darf höchstens 60 Zeichen lang sein.",
      startDate: "Bitte wählen Sie ein Datum im Kalender aus.",
      messageTooShort: "Bitte schreiben Sie uns eine kurze Nachricht, damit wir Ihnen helfen können (mindestens 10 Zeichen).",
      messageTooLong: (max: number) => `Ihre Nachricht darf höchstens ${max} Zeichen lang sein.`,
    },
    message: {
      hello: "Hallo! Ich habe eine Frage zu einem Trek.",
      name: "Name",
      email: "E-Mail",
      phone: "Telefon",
      country: "Land",
      topic: "Thema",
      startDate: "Gewünschtes Startdatum",
      group: "Gruppe",
      subject: (name: string, topic: string) => `Trek-Anfrage von ${name}${topic ? `: ${topic}` : ""}`,
    },
    sent: {
      channels: { whatsapp: "WhatsApp", email: "Ihrem E-Mail-Programm" },
      heading: (firstName: string, channel: string) => `Danke, ${firstName}. Ihre Nachricht ist in ${channel} bereit.`,
      text: (email: string) => `Drücken Sie dort auf „Senden“, um uns zu erreichen. Wir antworten an ${email}.`,
      faster: "Sie möchten schneller eine Antwort? Schreiben Sie uns auf WhatsApp.",
      whatsApp: "Auf WhatsApp schreiben",
      again: "Weitere Nachricht senden",
    },
  },
});

/** Where the message opened. */
export type ContactChannel = keyof (typeof CONTACT_FORM_WORDS)["en"]["sent"]["channels"];
