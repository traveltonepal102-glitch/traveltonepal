import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { canHaveSeveralLanguages, codeLanguagesOf } from "@ttn/config/sites";
import { describe, expect, it } from "vitest";

import { SiteLanguageFields } from "./SiteLanguageFields";

const render = (props: Partial<Parameters<typeof SiteLanguageFields>[0]> = {}) =>
  renderToStaticMarkup(createElement(SiteLanguageFields, { language: "en", currency: "USD", extraLanguages: [], languageCurrencies: {}, isLocked: false, errors: {}, ...props }));

const namesIn = (html: string) => [...html.matchAll(/name="([^"]+)"/g)].map((match) => match[1]);

describe("SiteLanguageFields", () => {
  it("shows one language and its currency for a website with one", () => {
    const html = render();
    expect(html).toContain("One language");
    expect(html).toContain("Several languages");
    expect(html).not.toContain("Also in");
    expect(namesIn(html)).toEqual(["languageMode", "languageMode", "language", "currency"]);
  });

  it("lists each language with its own currency for a website with several", () => {
    const html = render({ extraLanguages: ["de"], languageCurrencies: { de: "EUR" } });
    expect(html).toContain("Main language");
    expect(html).toContain("Also in");
    // The German row: its language and its currency, both fields the save reads.
    expect(namesIn(html)).toEqual(expect.arrayContaining(["language", "currency", "extraLanguages", "currency_de"]));
    expect(html).toMatch(/name="currency_de"[^>]*>(?:(?!<\/select>).)*<option value="EUR"[^>]*selected/s);
    expect(html).toContain("Remove");
    // English and German are both used: nothing left to add.
    expect(html).not.toContain("Add a language");
  });

  it("keeps a live website's language with published pages: sent along, not removable, its currency still a choice", () => {
    const html = render({ extraLanguages: ["de"], languageCurrencies: { de: "EUR" }, isLocked: true, publishedLanguages: ["de"] });
    expect(html).toContain('type="hidden" name="extraLanguages" value="de"');
    expect(html).toMatch(/name="currency_de"[^>]*>(?:(?!<\/select>).)*<option value="EUR"[^>]*selected/s);
    expect(html).toContain('type="hidden" name="languageMode" value="multi"');
    expect(html).toContain("unpublish them to remove it");
    expect(html).not.toContain("Remove");
  });

  it("lets a live website remove a language with nothing published in it", () => {
    const html = render({ extraLanguages: ["de"], languageCurrencies: { de: "USD" }, isLocked: true, publishedLanguages: [] });
    // The main language stays shown only; German is an ordinary row with Remove, and "One language" is offered.
    expect(namesIn(html)).toEqual(expect.arrayContaining(["languageShown", "currencyShown", "extraLanguages", "currency_de"]));
    expect(html).toContain("Remove");
    expect(html).toContain("One language");
  });

  it("offers no language switch on Add a site (a new website starts with one language)", () => {
    const html = render({ extraLanguages: undefined });
    expect(html).not.toContain("Several languages");
  });

  it("offers only one language, with the reason, for a website whose code shows one", () => {
    const html = render({ extraLanguages: undefined, oneLanguageNote: "This website's pages are built for one language." });
    expect(html).not.toContain("Several languages");
    expect(html).toContain("built for one language");
    expect(namesIn(html)).toEqual(["language", "currency"]);
  });
});

describe("canHaveSeveralLanguages", () => {
  it("is true only for the websites whose code shows several languages, never Travel To Nepal", () => {
    expect(canHaveSeveralLanguages("langtang")).toBe(true);
    expect(canHaveSeveralLanguages("manaslu")).toBe(true);
    expect(canHaveSeveralLanguages("ttn")).toBe(false);
    expect(codeLanguagesOf("langtang")).toEqual(["en", "de"]);
    expect(codeLanguagesOf("ttn")).toBeNull();
  });
});
