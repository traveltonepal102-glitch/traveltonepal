import type { SiteLanguage } from "@ttn/config/siteLanguage";
import { z } from "zod";

import { CONTACT_FORM_WORDS } from "./contactFormWords";

/** The longest message we pass on (WhatsApp and mail links get unwieldy beyond this). */
export const MAX_MESSAGE_LENGTH = 1000;

/** How the message writes a date: "12 Apr 2027" / "12. Apr. 2027". */
const DATE_LOCALES: Record<SiteLanguage, string> = { en: "en-GB", de: "de-DE" };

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
    trek: z.string().trim().max(120),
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

/** "2027-04-12" as the language writes it; a date field lets someone type a five-digit year, which shows as typed. */
const startDateText = (date: string, language: SiteLanguage) => {
  const day = new Date(`${date}T00:00:00Z`);
  if (Number.isNaN(day.getTime())) return date;
  return new Intl.DateTimeFormat(DATE_LOCALES[language], { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" }).format(day);
};

/** The filled-in form as the message we receive on WhatsApp or by email, in the page's language: blank fields are left out. */
export const buildContactMessage = ({ name, email, phone, country, trek, startDate, group, message }: ContactFormValues, language: SiteLanguage) => {
  const words = CONTACT_FORM_WORDS[language].message;
  return [
    words.hello,
    "",
    `${words.name}: ${name}`,
    `${words.email}: ${email}`,
    ...(phone ? [`${words.phone}: ${phone}`] : []),
    ...(country ? [`${words.country}: ${country}`] : []),
    ...(trek ? [`${words.trek}: ${trek}`] : []),
    ...(startDate ? [`${words.startDate}: ${startDateText(startDate, language)}`] : []),
    ...(group ? [`${words.group}: ${group}`] : []),
    "",
    message,
  ].join("\n");
};

/** The email's subject, naming the person so it is easy to find. */
export const contactEmailSubject = ({ name, trek }: Pick<ContactFormValues, "name" | "trek">, language: SiteLanguage) => CONTACT_FORM_WORDS[language].message.subject(name, trek);
