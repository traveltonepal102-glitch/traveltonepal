import { describe, expect, it } from "vitest";

import { CONSENT_WORDS } from "./consentWords";

/** The banner's sentence as the page shows it, the two links' words in place. */
const bannerText = ({ banner }: (typeof CONSENT_WORDS)["de"]) => `${banner.text}${banner.settingsLink}${banner.beforePrivacy}${banner.privacyLink}${banner.end}`;

describe("the cookie banner's words", () => {
  it("reads as one German sentence around its two links, addressing the visitor as du", () => {
    expect(bannerText(CONSENT_WORDS.de)).toMatch(/Du kannst .* jederzeit in den Cookie-Einstellungen ändern\. Mehr dazu in unserer Datenschutzerklärung\.$/);
    expect(CONSENT_WORDS.de.banner.stored(CONSENT_WORDS.de.banner.allAllowed)).toBe("Alles erlaubt. Du kannst das jederzeit in den Cookie-Einstellungen ändern.");
  });

  it("keeps the English sentence around its two links", () => {
    expect(bannerText(CONSENT_WORDS.en)).toMatch(/change your mind at any time, under Cookie settings\. Read our privacy policy\.$/);
  });
});
