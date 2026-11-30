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

  it("refuses a very long name", () => {
    expect(problemFor({ email: "a@b.co", name: "x".repeat(81) })).toBe("nameTooLong");
  });

  it("keeps a language of this website and takes the main one for anything else", () => {
    expect(newsletterSchema.parse({ email: "a@b.co", language: "en" }).language).toBe("en");
    expect(newsletterSchema.parse({ email: "a@b.co", language: "xx" }).language).toBe("en");
    expect(newsletterSchema.parse({ email: "a@b.co", language: 42 }).language).toBe("en");
  });
});

describe("NEWSLETTER_WORDS", () => {
  it("words each problem in English and German", () => {
    expect(NEWSLETTER_WORDS.en.problems.invalidEmail).toBe("Please enter a valid email address.");
    expect(NEWSLETTER_WORDS.de.problems.invalidEmail).toBe("Bitte geben Sie eine gültige E-Mail-Adresse ein.");
  });
});
