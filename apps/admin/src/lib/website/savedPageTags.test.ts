import { toBroadCacheTags } from "@ttn/config/websiteCache";
import { describe, expect, it } from "vitest";

import { guideSaveTags, NOT_PUBLIC, outlineOf, trekSaveTags } from "./savedPageTags";
import type { PublicPage } from "./savedPageTags";

const trek: PublicPage = { mainSlug: "langtang-valley-trek", address: "en", shared: "card", outline: "parts" };

describe("trekSaveTags", () => {
  it("refreshes only the trek's own page when other pages show the same", () => {
    expect(trekSaveTags(trek, { ...trek })).toEqual(["trek:langtang-valley-trek", "trek-dates"]);
  });

  it("adds the footers when the page gains or loses a part", () => {
    expect(trekSaveTags(trek, { ...trek, outline: "other" })).toEqual(["trek:langtang-valley-trek", "trek-dates", "trek-outline"]);
  });

  it("refreshes every page that shows its card, but no other trek's full content, when its card changes", () => {
    expect(trekSaveTags(trek, { ...trek, shared: "new price" })).toEqual(["trek-cards", "trek:langtang-valley-trek", "trek-dates"]);
  });

  it("refreshes everything when its address changes, or it goes on or off the website or into another language", () => {
    expect(trekSaveTags(trek, { ...trek, address: "en, de" })).toEqual(["treks"]);
    expect(trekSaveTags(trek, { ...trek, mainSlug: "new-address" })).toEqual(["treks"]);
    expect(trekSaveTags(NOT_PUBLIC, trek)).toEqual(["treks"]);
    expect(trekSaveTags(trek, NOT_PUBLIC)).toEqual(["treks"]);
  });

  it("refreshes nothing for a draft", () => {
    expect(trekSaveTags(NOT_PUBLIC, NOT_PUBLIC)).toEqual([]);
  });

  it("refreshes every page when it couldn't be read, or its slug can't be a tag", () => {
    expect(trekSaveTags(null, trek)).toEqual(["treks"]);
    expect(trekSaveTags(trek, null)).toEqual(["treks"]);
    const odd = { ...trek, mainSlug: "Odd Slug" };
    expect(trekSaveTags(odd, odd)).toEqual(["treks"]);
  });
});

describe("guideSaveTags", () => {
  it("refreshes the guide's own page, or every page with guides", () => {
    const guide = { ...trek, mainSlug: "best-time", outline: "" };
    expect(guideSaveTags(guide, { ...guide })).toEqual(["guide:best-time"]);
    expect(guideSaveTags(guide, { ...guide, shared: "new title" })).toEqual(["guide-cards", "guide:best-time"]);
    expect(guideSaveTags(guide, { ...guide, address: "new" })).toEqual(["travel-guides"]);
    expect(guideSaveTags(null, guide)).toEqual(["travel-guides"]);
  });
});

describe("outlineOf", () => {
  it("ignores the words but not what is blank or how many there are", () => {
    const faqs = [{ title: "Costs", items: [{ question: "How much?", answer: "1000" }] }];
    expect(outlineOf(faqs)).toEqual(outlineOf([{ title: "Money", items: [{ question: "Price?", answer: "1200" }] }]));
    expect(outlineOf(faqs)).not.toEqual(outlineOf([{ title: "Costs", items: [{ question: "How much?", answer: " " }] }]));
    expect(outlineOf(faqs)).not.toEqual(outlineOf([{ title: "Costs", items: [] }]));
    expect(outlineOf(null)).not.toEqual(outlineOf("map"));
  });
});

describe("toBroadCacheTags", () => {
  it("names the tags a website without the narrow ones knows", () => {
    expect(toBroadCacheTags(["trek-cards", "trek:a", "trek-dates", "trek-outline"])).toEqual(["treks"]);
    expect(toBroadCacheTags(["guide-cards", "guide:a", "pages"])).toEqual(["travel-guides", "pages"]);
  });
});
