export type TrekListSeason = "spring" | "autumn" | "winter" | "monsoon";

/** What a region website's Treks page needs to know of a trek to search, filter and sort it (its card is drawn apart). */
export type TrekListItem = {
  /** Its main slug: names its card. */
  id: string;
  /** What the search looks in: its name, region, difficulty and summary. */
  text: string;
  days: number | null;
  /** The difficulty as the address names it ("moderate"), and as the page writes it. */
  level: string;
  levelLabel: string;
  seasons: readonly TrekListSeason[];
  maxAltitudeM: number | null;
  isPopular: boolean;
  price: number | null;
  currency: "USD" | "EUR";
};

/** The same ranges as Travel To Nepal's Treks page, one at a time. */
export const TREK_LIST_LENGTHS = [
  { value: "1", min: 1, max: 1 },
  { value: "2-5", min: 2, max: 5 },
  { value: "6-9", min: 6, max: 9 },
  { value: "10-15", min: 10, max: 15 },
  { value: "16plus", min: 16, max: Infinity },
] as const;
export const TREK_LIST_SEASONS = ["spring", "autumn", "winter", "monsoon"] as const satisfies readonly TrekListSeason[];
export const TREK_LIST_LEVELS = ["easy", "moderate", "challenging", "strenuous"] as const;
/** The quick filters over the list, one at a time. */
export const TREK_LIST_SHORTCUTS = ["popular", "short", "easy", "high"] as const;
export const TREK_LIST_SORTS = ["recommended", "price", "duration", "altitude"] as const;

export type TrekListLength = (typeof TREK_LIST_LENGTHS)[number]["value"];
export type TrekListShortcut = (typeof TREK_LIST_SHORTCUTS)[number];
export type TrekListSort = (typeof TREK_LIST_SORTS)[number];

/** The page's state, kept in its address: /treks?q=gosaikunda&length=6-9&season=spring,autumn&difficulty=easy&show=popular&sort=price. */
export type TrekListFilters = {
  q: string;
  length: TrekListLength | null;
  seasons: readonly TrekListSeason[];
  levels: readonly string[];
  shortcut: TrekListShortcut | null;
  sort: TrekListSort;
};

export const NO_TREK_LIST_FILTERS: TrekListFilters = { q: "", length: null, seasons: [], levels: [], shortcut: null, sort: "recommended" };

const HIGH_ALTITUDE_M = 5000;

const readList = <Value extends string>(params: URLSearchParams, key: string, known: readonly Value[]) => {
  const values = (params.get(key) ?? "").split(",");
  return known.filter((value) => values.includes(value));
};

/** Reads the address's query. A value the page doesn't know is dropped, so a bad link shows every trek. */
export const parseTrekListFilters = (search: string): TrekListFilters => {
  const params = new URLSearchParams(search);
  return {
    q: (params.get("q") ?? "").trim().slice(0, 100),
    length: TREK_LIST_LENGTHS.find(({ value }) => value === params.get("length"))?.value ?? null,
    seasons: readList(params, "season", TREK_LIST_SEASONS),
    levels: readList(params, "difficulty", TREK_LIST_LEVELS),
    shortcut: TREK_LIST_SHORTCUTS.find((value) => value === params.get("show")) ?? null,
    sort: TREK_LIST_SORTS.find((value) => value === params.get("sort")) ?? "recommended",
  };
};

/** The query for these filters, "" when nothing is chosen. */
export const serializeTrekListFilters = ({ q, length, seasons, levels, shortcut, sort }: TrekListFilters) => {
  const params = new URLSearchParams();
  if (q) params.set("q", q);
  if (length) params.set("length", length);
  if (seasons.length > 0) params.set("season", seasons.join(","));
  if (levels.length > 0) params.set("difficulty", levels.join(","));
  if (shortcut) params.set("show", shortcut);
  if (sort !== "recommended") params.set("sort", sort);
  return params.toString();
};

/** Lower case, without accents: "Aussicht über" is found by "uber" too. */
const plain = (text: string) => text.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase();

export const isTrekLength = ({ days }: TrekListItem, length: TrekListLength) => {
  const range = TREK_LIST_LENGTHS.find(({ value }) => value === length);
  return days !== null && range !== undefined && days >= range.min && days <= range.max;
};

const SHORTCUT_TESTS: Record<TrekListShortcut, (item: TrekListItem) => boolean> = {
  popular: (item) => item.isPopular,
  short: (item) => item.days !== null && item.days < 10,
  easy: (item) => item.level === "easy",
  high: (item) => (item.maxAltitudeM ?? 0) > HIGH_ALTITUDE_M,
};

export const isInShortcut = (item: TrekListItem, shortcut: TrekListShortcut) => SHORTCUT_TESTS[shortcut](item);

const matches = (item: TrekListItem, { q, length, seasons, levels, shortcut }: TrekListFilters) => {
  const text = plain(item.text);
  return (
    plain(q)
      .split(/\s+/)
      .every((word) => text.includes(word)) &&
    (length === null || isTrekLength(item, length)) &&
    (seasons.length === 0 || seasons.some((season) => item.seasons.includes(season))) &&
    (levels.length === 0 || levels.includes(item.level)) &&
    (shortcut === null || isInShortcut(item, shortcut))
  );
};

const COMPARE: Record<Exclude<TrekListSort, "recommended">, (a: TrekListItem, b: TrekListItem) => number> = {
  // A trek without a price, days or height goes last.
  price: (a, b) => (a.price ?? Number.MAX_VALUE) - (b.price ?? Number.MAX_VALUE),
  duration: (a, b) => (a.days ?? Number.MAX_VALUE) - (b.days ?? Number.MAX_VALUE),
  altitude: (a, b) => (b.maxAltitudeM ?? 0) - (a.maxAltitudeM ?? 0),
};

/** The treks to show, in the chosen order (the website's own order when "recommended"). */
export const filterTrekList = (items: readonly TrekListItem[], filters: TrekListFilters): TrekListItem[] => {
  const shown = items.filter((item) => matches(item, filters));
  return filters.sort === "recommended" ? shown : shown.toSorted(COMPARE[filters.sort]);
};
