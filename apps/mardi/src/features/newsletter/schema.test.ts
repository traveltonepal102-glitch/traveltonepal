import { describe, expect, it } from "vitest";

import { NEWSLETTER_WORDS } from "./newsletterWords";
import { newsletterSchema, problemOf } from "./schema";

const problemFor = (input: unknown) => {
  const parsed = newsletterSchema.safeParse(input);
  return parsed.success ? undefined : problemOf(parsed.error);
};

describe("newsletterSchema", () => {
  it("trims and lower-cases the address and keeps an empty name", () => {
    expect(newsletterSchema.parse({ email: "  Anna@Example.COM " })).toEqual({ name: "", email: "anna@example.com", language: "en" });
  });

  it("refuses an address that isn't one", () => {
    expect(problemFor({ email: "anna@" })).toBe("invalidEmail");
  });

  it("refuses a very long address or name", () => {
    expect(problemFor({ email: `${"a".repeat(250)}@b.co` })).toBe("emailTooLong");
    expect(problemFor({ email: "a@b.co", name: "x".repeat(81) })).toBe("nameTooLong");
  });

  it("names a problem it has no words for 'check'", () => {
    expect(problemFor({ email: 42 })).toBe("check");
  });

  it("keeps only a language this website is built in, else the main one", () => {
    expect(newsletterSchema.parse({ email: "a@b.co", language: "fr" }).language).toBe("en");
    expect(newsletterSchema.parse({ email: "a@b.co", language: "en" }).language).toBe("en");
  });
});

describe("NEWSLETTER_WORDS", () => {
  it("words each problem in English and German", () => {
    expect(NEWSLETTER_WORDS.en.problems.invalidEmail).toBe("Please enter a valid email address.");
    expect(NEWSLETTER_WORDS.de.problems.invalidEmail).toBe("Bitte geben Sie eine gültige E-Mail-Adresse ein.");
    expect(NEWSLETTER_WORDS.de.problems.notSent).toContain("Bestätigungs-E-Mail");
  });
});
