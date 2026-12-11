import { describe, expect, it } from "vitest";

import { type LinkClick, startsPageChange } from "./pageChange";

const HERE = new URL("https://treklangtang.com/langtang-gosaikunda-trek/");

const click = (overrides: Partial<LinkClick> = {}): LinkClick => ({
  button: 0,
  hasModifier: false,
  isTakenOver: true,
  href: "https://treklangtang.com/tamang-heritage-trek/",
  target: "",
  isDownload: false,
  ...overrides,
});

describe("startsPageChange", () => {
  it("starts for a plain click on another page that Next's Link took over", () => {
    expect(startsPageChange(click(), HERE)).toBe(true);
    expect(startsPageChange(click({ href: "https://treklangtang.com/" }), HERE)).toBe(true);
    expect(startsPageChange(click({ href: "https://treklangtang.com/de/ueber-uns/", target: "_self" }), HERE)).toBe(true);
  });

  it("leaves clicks the browser handles alone", () => {
    expect(startsPageChange(click({ isTakenOver: false }), HERE)).toBe(false);
    expect(startsPageChange(click({ hasModifier: true }), HERE)).toBe(false);
    expect(startsPageChange(click({ button: 1 }), HERE)).toBe(false);
    expect(startsPageChange(click({ target: "_blank" }), HERE)).toBe(false);
    expect(startsPageChange(click({ isDownload: true }), HERE)).toBe(false);
  });

  it("doesn't start for the same page, a place on it or other search words", () => {
    expect(startsPageChange(click({ href: HERE.href }), HERE)).toBe(false);
    expect(startsPageChange(click({ href: "https://treklangtang.com/langtang-gosaikunda-trek" }), HERE)).toBe(false);
    expect(startsPageChange(click({ href: `${HERE.href}#itinerary` }), HERE)).toBe(false);
    expect(startsPageChange(click({ href: `${HERE.href}?q=permit` }), HERE)).toBe(false);
  });

  it("doesn't start for another website or for addresses that open another app", () => {
    expect(startsPageChange(click({ href: "https://www.google.com/maps" }), HERE)).toBe(false);
    expect(startsPageChange(click({ href: "https://treklangtang.com/whatsapp/?text=Hello" }), HERE)).toBe(false);
    expect(startsPageChange(click({ href: "https://treklangtang.com/email/?subject=Trek" }), HERE)).toBe(false);
    expect(startsPageChange(click({ href: "https://treklangtang.com/review/" }), HERE)).toBe(false);
    expect(startsPageChange(click({ href: "https://treklangtang.com/language?to=de&from=/about/" }), HERE)).toBe(false);
  });
});
