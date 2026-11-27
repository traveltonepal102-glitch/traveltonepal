import { groupIndexFor } from "@/features/home/groupSizes";
import { formatUsd } from "@/lib/format";

import type { BookingCost, BookingTrek } from "./types";

/** The share paid to hold a date (the booking terms: 20% deposit, the rest on arrival in Kathmandu). */
export const DEPOSIT_SHARE = 0.2;

/** One porter carries for two trekkers (treklangtang.com's packages: 20–24 kg for two). */
export const PEOPLE_PER_PORTER = 2;

/** The most people the page books; a bigger group is the last price's biggest size, or one person with no prices. */
export const maxPeopleOf = (trek: BookingTrek) => trek.prices.at(-1)?.range.max ?? 12;

export const portersFor = (people: number) => Math.ceil(people / PEOPLE_PER_PORTER);

/** What this many people pay: the group price, the porters, the total and the deposit; null without prices. */
export const bookingCost = (trek: BookingTrek, people: number, hasPorter: boolean): BookingCost | null => {
  const ranges = trek.prices.map((price) => price.range);
  const price = trek.prices[groupIndexFor(ranges, people)];
  if (!price) return null;
  const porters = hasPorter && trek.porter ? portersFor(people) : 0;
  const porterTotal = porters * (trek.porter?.priceUsd ?? 0);
  const total = price.priceUsd * people + porterTotal;
  const deposit = Math.round(total * DEPOSIT_SHARE);
  return { perPerson: price.priceUsd, groupLabel: price.label, porters, porterTotal, total, deposit, balance: total - deposit };
};

/**
 * "At 3 people, each pays $340.": shown at the biggest size of a group price when the next size pays less per person
 * (the design's hint at 1, 2, 5 and 9 people).
 */
export const nextPriceHint = (trek: BookingTrek, people: number): string | null => {
  const ranges = trek.prices.map((price) => price.range);
  const index = groupIndexFor(ranges, people);
  const current = trek.prices[index];
  const next = trek.prices[index + 1];
  if (!current || !next || people !== current.range.max || next.priceUsd >= current.priceUsd) return null;
  const size = next.range.min;
  return `At ${size} ${size === 1 ? "person" : "people"}, each pays ${formatUsd(next.priceUsd)}.`;
};

/** "1 person", "4 people" */
export const peopleText = (people: number) => `${people} ${people === 1 ? "person" : "people"}`;

/** "1 porter", "2 porters" */
export const portersText = (porters: number) => `${porters} ${porters === 1 ? "porter" : "porters"}`;

/** The porter's price from the trek's "Not included" lines ("Porter: USD 170 per porter for the trek."). */
export const porterOf = (excluded: readonly { title: string; text: string }[]): BookingTrek["porter"] => {
  for (const point of excluded) {
    const words = `${point.title} ${point.text}`;
    if (!/porter/i.test(words)) continue;
    const amount = /(?:USD|US\$|\$)\s?([\d,]+)/i.exec(words)?.[1];
    if (amount) return { priceUsd: Number(amount.replace(/,/g, "")), text: point.text.trim() || point.title.trim() };
  }
  return null;
};
