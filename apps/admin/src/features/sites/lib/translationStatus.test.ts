import { describe, expect, it } from "vitest";

import { editorLanguageOf, isExtraLanguage, languageCurrencyOf, languagesOf, withEditorLanguage } from "./siteLanguages";
import { mergeTranslationRows, translationStatuses, translationStatusLabel } from "./translationStatus";

const LANGTANG = { language: "en", extraLanguages: ["de"] } as const;
const MANASLU = { language: "en", extraLanguages: [] } as const;
const site = (value: { language: "en" | "de"; extraLanguages: readonly ("en" | "de")[] }) => ({ language: value.language, extraLanguages: [...value.extraLanguages] });

describe("languagesOf and editorLanguageOf", () => {
  it("lists the main language first, then the others", () => {
    expect(languagesOf(site(LANGTANG))).toEqual(["en", "de"]);
    expect(languagesOf(site(MANASLU))).toEqual(["en"]);
  });

  it("opens an editor in a language the website offers, else in the main one", () => {
    expect(editorLanguageOf(site(LANGTANG), "de")).toBe("de");
    expect(editorLanguageOf(site(LANGTANG), "fr")).toBe("en");
    expect(editorLanguageOf(site(MANASLU), "de")).toBe("en");
    expect(editorLanguageOf(site(LANGTANG), undefined)).toBe("en");
    expect(isExtraLanguage(site(LANGTANG), "en")).toBe(false);
  });

  it("puts the language in the address only for an extra language, keeping the rest", () => {
    expect(withEditorLanguage("/treks/abc", site(LANGTANG), "de")).toBe("/treks/abc?lang=de");
    expect(withEditorLanguage("/authors?author=1&lang=de", site(LANGTANG), "en")).toBe("/authors?author=1");
    expect(withEditorLanguage("/authors?author=1", site(LANGTANG), "de")).toBe("/authors?author=1&lang=de");
  });
});

describe("languageCurrencyOf", () => {
  it("gives the main language the website's currency and an extra language its own, else the website's", () => {
    const site = { language: "en", currency: "USD", languageCurrencies: { de: "EUR" } } as const;
    expect(languageCurrencyOf(site, "en")).toBe("USD");
    expect(languageCurrencyOf(site, "de")).toBe("EUR");
    expect(languageCurrencyOf({ ...site, languageCurrencies: {} }, "de")).toBe("USD");
  });
});

describe("translationStatuses", () => {
  const english = { locale: "en", updatedAt: "2026-11-20T10:00:00Z", isPublished: null, slug: null } as const;

  it("is missing until text is saved, then a draft until published", () => {
    expect(translationStatuses(site(LANGTANG), [english])).toEqual([
      { language: "en", state: "main", isOutdated: false, slug: null },
      { language: "de", state: "missing", isOutdated: false, slug: null },
    ]);
    const draft = { locale: "de", updatedAt: "2026-11-21T10:00:00Z", isPublished: false, slug: "langtang-tal" } as const;
    expect(translationStatuses(site(LANGTANG), [english, draft])[1]).toEqual({ language: "de", state: "draft", isOutdated: false, slug: "langtang-tal" });
  });

  it("is out of date once the main language's text is saved after it", () => {
    const published = { locale: "de", updatedAt: "2026-11-19T10:00:00Z", isPublished: true, slug: "langtang-tal" } as const;
    const status = translationStatuses(site(LANGTANG), [english, published])[1];
    expect(status).toMatchObject({ state: "published", isOutdated: true });
    expect(status && translationStatusLabel(status)).toBe("Published · main language changed since");
  });

  it("counts text without a publish step (authors, guides) as published", () => {
    const german = { locale: "de", updatedAt: "2026-11-21T10:00:00Z", isPublished: null, slug: null } as const;
    expect(translationStatuses(site(LANGTANG), [english, german])[1]?.state).toBe("published");
  });
});

describe("mergeTranslationRows", () => {
  const row = (locale: "en" | "de", updatedAt: string, isPublished: boolean | null) => ({ locale, updatedAt, isPublished, slug: null });

  it("counts a language only when every page has it, published only when every page is", () => {
    const terms = [row("en", "2026-11-20T00:00:00Z", true), row("de", "2026-11-21T00:00:00Z", true)];
    const privacy = [row("en", "2026-11-22T00:00:00Z", true), row("de", "2026-11-23T00:00:00Z", false)];
    const cookies = [row("en", "2026-11-19T00:00:00Z", true)];
    expect(mergeTranslationRows([terms, privacy], "en")).toEqual([
      { locale: "en", updatedAt: "2026-11-22T00:00:00Z", isPublished: true, slug: null },
      { locale: "de", updatedAt: "2026-11-21T00:00:00Z", isPublished: false, slug: null },
    ]);
    expect(mergeTranslationRows([terms, cookies], "en").map((item) => item.locale)).toEqual(["en"]);
  });

  it("is out of date when the main language's newest save is after a page's oldest translation", () => {
    const merged = mergeTranslationRows([[row("en", "2026-11-22T00:00:00Z", true), row("de", "2026-11-21T00:00:00Z", true)]], "en");
    expect(translationStatuses(site(LANGTANG), merged)[1]).toMatchObject({ state: "published", isOutdated: true });
  });
});
