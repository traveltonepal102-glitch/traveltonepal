import { describe, expect, it, vi } from "vitest";

// This website's code with English beside German (as once Sites offers it).
vi.mock("@ttn/config/sites", async (importOriginal) => ({ ...(await importOriginal<object>()), SITE_CODE_LANGUAGES: { everest: ["de", "en"] } }));

const { newsletterSchema, problemOf } = await import("./schema");
const { NEWSLETTER_WORDS } = await import("./newsletterWords");

const problemFor = (input: unknown) => {
  const parsed = newsletterSchema.safeParse(input);
  return parsed.success ? undefined : problemOf(parsed.error);
};

describe("newsletterSchema", () => {
  it("trims and lower-cases the address and keeps an empty name", () => {
    expect(newsletterSchema.parse({ email: "  Anna@Example.COM " })).toEqual({ name: "", email: "anna@example.com", language: "de" });
  });

  it("refuses an address that isn't one", () => {
    expect(problemFor({ email: "anna@" })).toBe("invalidEmail");
  });

  it("keeps the page's language, and takes German for anything else", () => {
    expect(newsletterSchema.parse({ email: "a@b.co", language: "en" }).language).toBe("en");
    expect(newsletterSchema.parse({ email: "a@b.co", language: "fr" }).language).toBe("de");
  });

  it("refuses a very long name", () => {
    expect(problemFor({ email: "a@b.co", name: "x".repeat(81) })).toBe("nameTooLong");
  });

  it("names an address that is too long", () => {
    expect(problemFor({ email: `${"x".repeat(250)}@b.co` })).toBe("emailTooLong");
  });
});

describe("NEWSLETTER_WORDS", () => {
  it("words each problem in German (du) and English", () => {
    expect(NEWSLETTER_WORDS.de.problems.invalidEmail).toBe("Bitte gib eine gültige E-Mail-Adresse ein.");
    expect(NEWSLETTER_WORDS.en.problems.invalidEmail).toBe("Please enter a valid email address.");
    expect(NEWSLETTER_WORDS.en.confirmed.title).toBe("You're subscribed");
  });
});
