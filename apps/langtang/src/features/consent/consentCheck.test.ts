import { CONSENT_STORAGE_KEY, parseConsent, serializeConsent } from "@ttn/site-data/consent";
import { CONSENT_CHECK_SCRIPT, CONSENT_DECIDED_ATTRIBUTE } from "@ttn/site-data/consentCheck";
import { describe, expect, it } from "vitest";

/** Runs the inline script against a stored value and says whether it marked the page as decided. */
const marksDecided = (stored: string | null, storageThrows = false): boolean => {
  const attributes = new Set<string>();
  const localStorage = {
    getItem: (key: string) => {
      if (storageThrows) throw new Error("blocked");
      return key === CONSENT_STORAGE_KEY ? stored : null;
    },
  };
  const document = { documentElement: { setAttribute: (name: string) => attributes.add(name) } };
  new Function("localStorage", "document", CONSENT_CHECK_SCRIPT)(localStorage, document);
  return attributes.has(CONSENT_DECIDED_ATTRIBUTE);
};

const DAY_MS = 24 * 60 * 60 * 1000;
const now = new Date();
const daysAgo = (days: number) => new Date(now.getTime() - days * DAY_MS);
const choice = { analytics: true, externalMedia: false };

const CASES: [string, string | null][] = [
  ["a fresh choice", serializeConsent(choice, now)],
  ["a choice from 300 days ago", serializeConsent(choice, daysAgo(300))],
  ["a choice from 400 days ago", serializeConsent(choice, daysAgo(400))],
  ["no choice", null],
  ["not JSON", "yes"],
  ["JSON null", "null"],
  ["an array", "[1]"],
  ["an older version", JSON.stringify({ version: 1, decidedAt: now.toISOString(), analytics: true, externalMedia: true })],
  ["a missing category", JSON.stringify({ version: 2, decidedAt: now.toISOString(), analytics: true })],
  ["a bad date", JSON.stringify({ version: 2, decidedAt: "soon", analytics: true, externalMedia: true })],
];

describe("CONSENT_CHECK_SCRIPT", () => {
  it.each(CASES)("agrees with parseConsent for %s", (_name, stored) => {
    expect(marksDecided(stored)).toBe(parseConsent(stored, new Date()) !== null);
  });

  it("marks only a valid choice", () => {
    expect(marksDecided(serializeConsent(choice, now))).toBe(true);
    expect(marksDecided(null)).toBe(false);
  });

  it("leaves the page unmarked when storage is blocked", () => {
    expect(marksDecided(serializeConsent(choice, now), true)).toBe(false);
  });
});
