import { toMenuTreks } from "@ttn/site-data/menuTreks";
import { NO_TREK_LIST_FILTERS, filterTrekList, parseTrekListFilters, serializeTrekListFilters } from "@ttn/ui/lib/trekList";
import type { TrekListFilters, TrekListItem } from "@ttn/ui/lib/trekList";
import { trekListFacts } from "@ttn/ui/lib/trekListFacts";
import { activeTrekListFilters, countTrekListOption, trekListOptions } from "@ttn/ui/lib/trekListOptions";
import { describe, expect, it } from "vitest";

const item = (id: string, overrides: Partial<TrekListItem> = {}): TrekListItem => ({
  id,
  text: id,
  days: 8,
  level: "moderate",
  levelLabel: "Moderate",
  seasons: ["spring", "autumn"],
  maxAltitudeM: 4984,
  isPopular: false,
  price: 500,
  currency: "USD",
  ...overrides,
});

const items = [
  item("valley", { text: "Langtang Valley Trek Langtang Moderate Kyanjin Gompa and glaciers", price: 600, isPopular: true }),
  item("lakes", { text: "Gosaikunda Trek Langtang Challenging The sacred lakes", days: 12, level: "challenging", levelLabel: "Challenging", maxAltitudeM: 5100, price: null }),
  item("hike", { text: "Champadevi Hike Kathmandu Easy Aussicht über das Tal", days: 1, level: "easy", levelLabel: "Easy", seasons: ["spring", "winter"], maxAltitudeM: null, price: 60 }),
];
const withFilters = (filters: Partial<TrekListFilters>): TrekListFilters => ({ ...NO_TREK_LIST_FILTERS, ...filters });
const ids = (filters: Partial<TrekListFilters>) => filterTrekList(items, withFilters(filters)).map(({ id }) => id);

describe("the menu's treks", () => {
  const trek = (name: string, isPopular = false, hasPage = true) => ({ name, isPopular, hasPage });

  it("lists the main trek, then the popular ones in the website's order, then others, five in all", () => {
    const others = [trek("a"), trek("b", true), trek("no page", true, false), trek("c"), trek("d", true), trek("e"), trek("f")];
    expect(toMenuTreks(trek("main"), others).map(({ name }) => name)).toEqual(["main", "b", "d", "a", "c"]);
  });

  it("works without a main trek and with few treks", () => {
    expect(toMenuTreks(null, [trek("a")]).map(({ name }) => name)).toEqual(["a"]);
  });
});

describe("the Treks page's search and filters", () => {
  it("finds treks by every word typed, in any order, whatever the case or accents", () => {
    expect(ids({ q: "trek LANGTANG" })).toEqual(["valley", "lakes"]);
    expect(ids({ q: "uber" })).toEqual(["hike"]);
    expect(ids({ q: "langtang everest" })).toEqual([]);
  });

  it("filters by length, seasons and difficulties together, any of the ones ticked", () => {
    expect(ids({ length: "10-15" })).toEqual(["lakes"]);
    expect(ids({ seasons: ["winter", "autumn"] })).toEqual(["valley", "lakes", "hike"]);
    expect(ids({ levels: ["easy", "moderate"] })).toEqual(["valley", "hike"]);
    expect(ids({ seasons: ["winter"], levels: ["moderate"] })).toEqual([]);
  });

  it("has the quick filters", () => {
    expect(ids({ shortcut: "popular" })).toEqual(["valley"]);
    expect(ids({ shortcut: "short" })).toEqual(["valley", "hike"]);
    expect(ids({ shortcut: "easy" })).toEqual(["hike"]);
    expect(ids({ shortcut: "high" })).toEqual(["lakes"]);
  });

  it("sorts by price, days and height, the treks without one last", () => {
    expect(ids({ sort: "price" })).toEqual(["hike", "valley", "lakes"]);
    expect(ids({ sort: "duration" })).toEqual(["hike", "valley", "lakes"]);
    expect(ids({ sort: "altitude" })).toEqual(["lakes", "valley", "hike"]);
  });

  it("reads the address back as written and drops what it doesn't know", () => {
    const filters = withFilters({ q: "sacred lakes", length: "2-5", seasons: ["spring", "winter"], levels: ["easy", "challenging"], shortcut: "popular", sort: "price" });
    expect(parseTrekListFilters(serializeTrekListFilters(filters))).toEqual(filters);
    expect(parseTrekListFilters("length=99&difficulty=hard&season=x&show=y&sort=z")).toEqual(NO_TREK_LIST_FILTERS);
    expect(serializeTrekListFilters(NO_TREK_LIST_FILTERS)).toBe("");
  });

  it("offers only choices that help: ones some trek has, no price order across currencies, no quick filter for all", () => {
    expect(trekListOptions(items)).toMatchObject({
      lengths: ["1", "6-9", "10-15"],
      seasons: ["spring", "autumn", "winter"],
      levels: [{ value: "easy" }, { value: "moderate" }, { value: "challenging" }],
      shortcuts: ["popular", "short", "easy", "high"],
    });
    const two = trekListOptions([item("a"), item("b", { currency: "EUR" })]);
    expect(two.sorts).toEqual(["recommended", "duration", "altitude"]);
    expect(two.shortcuts).toEqual([]);
  });

  it("counts a choice beside the other filters, whatever else is ticked in its own list", () => {
    const filters = withFilters({ levels: ["easy"], seasons: ["autumn"] });
    expect(countTrekListOption(items, filters, { levels: ["moderate"] })).toBe(1);
    expect(countTrekListOption(items, filters, { seasons: ["winter"] })).toBe(1);
    expect(activeTrekListFilters(filters)).toBe(2);
  });
});

describe("the Treks page's facts", () => {
  const facts = (list: TrekListItem[], language: "en" | "de" = "en") => trekListFacts(list, language, ({ price, currency }) => `${currency} ${price}`).map(({ text }) => text);

  it("counts the treks, spans their days, takes the lowest price and says they are private", () => {
    expect(facts(items)).toEqual(["3 treks", "1–12 days", "From USD 60", "Private, on your dates"]);
  });

  it("writes one trek plainly, in German too, and never compares two currencies", () => {
    expect(facts([item("a")], "de")).toEqual(["1 Trek", "8 Tage", "Ab USD 500", "Privat, am Wunschtermin"]);
    expect(facts([item("a"), item("b", { currency: "EUR" })])).toEqual(["2 treks", "8 days", "Private, on your dates"]);
    expect(facts([])).toEqual([]);
  });
});
