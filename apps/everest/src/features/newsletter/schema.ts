import type { ZodError } from "zod";
import { z } from "zod";

import { MAIN_LANGUAGE, isWebsiteLanguage } from "@/lib/languages";

/** What went wrong, worded by the form in the page's language (newsletterWords): the server sends only this. */
export type NewsletterProblem = "check" | "invalidEmail" | "emailTooLong" | "nameTooLong" | "notOpen" | "notSent" | "unreachable";

export const newsletterSchema = z.object({
  /** Optional: Brevo greets them by it (its FIRSTNAME attribute). */
  name: z.string().trim().max(80, "nameTooLong").optional().default(""),
  email: z.string().trim().toLowerCase().max(254, "emailTooLong").pipe(z.email({ error: "invalidEmail" })),
  /** Honeypot: hidden from people, so only bots fill it in. */
  website: z.string().optional(),
  /** The page's language, so Brevo sends them back to its "Anmeldung bestätigt" page; anything else is the main one. */
  language: z
    .unknown()
    .optional()
    .transform((value) => (isWebsiteLanguage(value) ? value : MAIN_LANGUAGE)),
});

export type NewsletterResult = { status: "confirmation-sent" } | { status: "error"; problem: NewsletterProblem };

const FIELD_PROBLEMS: readonly NewsletterProblem[] = ["invalidEmail", "emailTooLong", "nameTooLong"];

/** The first problem the check found ("check" for one it doesn't name). */
export const problemOf = (error: ZodError): NewsletterProblem => {
  const message = error.issues[0]?.message;
  return FIELD_PROBLEMS.find((problem) => problem === message) ?? "check";
};
