import { describe, expect, it } from "vitest";

import type { SchemaPage } from "../types";
import { pageLanguages } from "./pageLanguages";
import { schemaLanguageTabs } from "./schemaLanguageTabs";

const site = { kind: "region" as const, language: "en" as const, extraLanguages: ["de" as const] };

const page = (overrides: Partial<SchemaPage>): SchemaPage => ({
  kind: "trek",
  key: "4f7a0f3e-1d1c-4b5e-9a65-0e8f3a6a1c11",
  name: "Tamang Heritage Trek",
  websitePath: "/tamang-heritage-trek",
  offlineNote: null,
  schemaCount: 0,
  shownCount: 0,
  otherLanguages: [{ language: "de", schemaCount: 0 }],
  ...overrides,
});

const published = { locale: "de" as const, updatedAt: null, isPublished: true, slug: "tamang-erbe-trek" };

describe("pageLanguages", () => {
  it("gives the main language's address and a trek's own address in an extra language", () => {
    expect(pageLanguages(page({}), site, [published])).toEqual([
      { language: "en", isMain: true, isPublished: true, websitePath: "/tamang-heritage-trek" },
      { language: "de", isMain: false, isPublished: true, websitePath: "/de/tamang-erbe-trek" },
    ]);
  });

  it("is unpublished in a language without text or with a draft", () => {
    expect(pageLanguages(page({}), site, [])[1]).toMatchObject({ isPublished: false, websitePath: "/de/tamang-heritage-trek" });
    expect(pageLanguages(page({}), site, [{ ...published, isPublished: false }])[1]?.isPublished).toBe(false);
  });

  it("puts Home and fixed pages under the language with their address in it", () => {
    expect(pageLanguages(page({ websitePath: "/" }), site, [published])[1]?.websitePath).toBe("/de");
    expect(pageLanguages(page({ kind: "page", key: "about", websitePath: "/about" }), site, [published])[1]?.websitePath).toBe("/de/ueber-uns");
    expect(pageLanguages(page({ kind: "page", key: "home", websitePath: "/" }), site, [published])[1]?.websitePath).toBe("/de");
  });

  it("is only the main language on a website with one", () => {
    expect(pageLanguages(page({}), { ...site, extraLanguages: [] }, [])).toHaveLength(1);
  });
});

describe("schemaLanguageTabs", () => {
  const hrefOf = (language: string) => `/structured-data/trek/x${language === "en" ? "" : `?lang=${language}`}`;

  it("counts each language's own blocks and flags a published language missing the main language's", () => {
    const withBlocks = page({ schemaCount: 2, shownCount: 2 });
    expect(schemaLanguageTabs(withBlocks, pageLanguages(withBlocks, site, [published]), hrefOf)).toEqual([
      { language: "en", href: "/structured-data/trek/x", note: "Main language · 2 schemas" },
      { language: "de", href: "/structured-data/trek/x?lang=de", note: "None yet", isAlert: true },
    ]);
  });

  it("says when the page isn't in the language yet, without flagging it", () => {
    const withBlocks = page({ schemaCount: 1, otherLanguages: [{ language: "de", schemaCount: 1 }] });
    expect(schemaLanguageTabs(withBlocks, pageLanguages(withBlocks, site, []), hrefOf)[1]).toEqual({
      language: "de",
      href: "/structured-data/trek/x?lang=de",
      note: "1 schema · page not in German yet",
    });
  });
});
