import type { SiteLanguage } from "@ttn/config/siteLanguage";
import { z } from "zod";

import { formatBookingDate } from "@/features/booking/bookingDates";

import { CONTACT_FORM_WORDS } from "./contactFormWords";

/** The longest message we pass on (WhatsApp and mail links get unwieldy beyond this). */
export const MAX_MESSAGE_LENGTH = 1000;

/**
 * What the contact form asks, with its messages in `language`; the name, email and message are needed to answer anyone.
 * Checked before WhatsApp or the email app opens.
 */
export const contactFormSchema = (language: SiteLanguage) => {
  const words = CONTACT_FORM_WORDS[language].errors;
  return z.object({
    name: z.string().trim().min(2, words.name).max(80, words.nameTooLong),
    email: z.string().trim().email(words.email).max(120, words.emailTooLong),
    phone: z.string().trim().max(30, words.phoneTooLong).regex(/^[+\d\s().-]*$/, words.phone),
    country: z.string().trim().max(60, words.countryTooLong),
    /** What it is about: one of the website's treks, or "Dates and prices", "A custom trip"… */
    topic: z.string().trim().max(120),
    startDate: z.string().trim().regex(/^(\d{4}-\d{2}-\d{2})?$/, words.startDate),
    group: z.string().trim().max(40),
    message: z.string().trim().min(10, words.messageTooShort).max(MAX_MESSAGE_LENGTH, words.messageTooLong(MAX_MESSAGE_LENGTH)),
  });
};

export type ContactFormValues = z.infer<ReturnType<typeof contactFormSchema>>;

export type ContactFieldErrors = Partial<Record<keyof ContactFormValues, string>>;

/** The form's values when they are all right, else the first problem with each field (in `language`). */
export const checkContactForm = (
  values: Record<string, unknown>,
  language: SiteLanguage,
): { values: ContactFormValues; errors?: undefined } | { values?: undefined; errors: ContactFieldErrors } => {
  const result = contactFormSchema(language).safeParse(values);
  if (result.success) return { values: result.data };
  const errors: ContactFieldErrors = {};
  for (const issue of result.error.issues) {
    const field = issue.path[0] as keyof ContactFormValues;
    errors[field] ??= issue.message;
  }
  return { errors };
};

/** The filled-in form as the message we receive on WhatsApp or by email, in the page's language: blank fields are left out. */
export const buildContactMessage = ({ name, email, phone, country, topic, startDate, group, message }: ContactFormValues, language: SiteLanguage) => {
  const words = CONTACT_FORM_WORDS[language].message;
  return [
    words.hello,
    "",
    `${words.name}: ${name}`,
    `${words.email}: ${email}`,
    ...(phone ? [`${words.phone}: ${phone}`] : []),
    ...(country ? [`${words.country}: ${country}`] : []),
    ...(topic ? [`${words.topic}: ${topic}`] : []),
    ...(startDate ? [`${words.startDate}: ${formatBookingDate(startDate, language)}`] : []),
    ...(group ? [`${words.group}: ${group}`] : []),
    "",
    message,
  ].join("\n");
};

/** The email's subject, naming the person so it is easy to find. */
export const contactEmailSubject = ({ name, topic }: Pick<ContactFormValues, "name" | "topic">, language: SiteLanguage) =>
  CONTACT_FORM_WORDS[language].message.subject(name, topic);
