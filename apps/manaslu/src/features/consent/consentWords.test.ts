import { describe, expect, it } from "vitest";

import { CONSENT_WORDS } from "./consentWords";

/** The banner's sentence as the page shows it, the two links' words in place. */
const bannerText = ({ banner }: (typeof CONSENT_WORDS)["en"]) => `${banner.text}${banner.settingsLink}${banner.beforePrivacy}${banner.privacyLink}${banner.end}`;

describe("the cookie banner's words", () => {
  it("keeps the English sentence around its two links", () => {
    expect(bannerText(CONSENT_WORDS.en)).toMatch(/change your mind at any time, under Cookie settings\. Read our privacy policy\.$/);
  });

  it("reads as one German sentence around its two links, addressing the visitor as Sie", () => {
    expect(bannerText(CONSENT_WORDS.de)).toMatch(/Sie können .* jederzeit in den Cookie-Einstellungen ändern\. Mehr dazu in unserer Datenschutzerklärung\.$/);
    expect(CONSENT_WORDS.de.banner.stored(CONSENT_WORDS.de.banner.allAllowed)).toBe("Alles erlaubt. Sie können das jederzeit in den Cookie-Einstellungen ändern.");
  });
});
