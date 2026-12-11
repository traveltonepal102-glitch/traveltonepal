import type { SiteLanguage } from "@ttn/config/siteLanguage";

import { groupIndexFor } from "@/features/home/groupSizes";
import { formatUsd } from "@/lib/format";

import { BOOKING_WORDS } from "./bookingWords";
import type { BookingCost, BookingTrek } from "./types";

/** The share paid to hold a date (the booking terms in Pages › Terms: a 10% deposit, the rest on arrival in Kathmandu). */
export const DEPOSIT_SHARE = 0.1;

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
 * "At 3 people, each pays $340." ("Bei 3 Personen zahlt jede Person 340 $."): shown at the biggest size of a group price when the next size pays less per person
 * (the design's hint at 1, 2, 5 and 9 people).
 */
export const nextPriceHint = (trek: BookingTrek, people: number, language: SiteLanguage): string | null => {
  const ranges = trek.prices.map((price) => price.range);
  const index = groupIndexFor(ranges, people);
  const current = trek.prices[index];
  const next = trek.prices[index + 1];
  if (!current || !next || people !== current.range.max || next.priceUsd >= current.priceUsd) return null;
  return BOOKING_WORDS[language].nextPriceHint(next.range.min, formatUsd(next.priceUsd, language, trek.currency));
};

/** "1 person", "4 people" ("1 Person", "4 Personen") */
export const peopleText = (people: number, language: SiteLanguage) => BOOKING_WORDS[language].people(people);

/** "1 porter", "2 porters" ("1 Träger", "2 Träger") */
export const portersText = (porters: number, language: SiteLanguage) => BOOKING_WORDS[language].porters(porters);

/** A dollar amount before or after its sign, "USD 170", "$170", "170 USD" or "1.170 $": its digits. */
const AMOUNT = /(?:USD|US\$|\$)\s?(\d[\d,.]*)|(\d[\d,.]*)\s?(?:USD|US\$|\$)/i;

/**
 * The porter's price from the trek's "Not included" lines ("Porter: USD 170 per porter for the trek."; in German
 * "Träger: 170 USD pro Träger für den Trek."). Thousands may be written "1,170" or "1.170".
 */
export const porterOf = (excluded: readonly { title: string; text: string }[]): BookingTrek["porter"] => {
  for (const point of excluded) {
    const words = `${point.title} ${point.text}`;
    if (!/porter|träger/i.test(words)) continue;
    const match = AMOUNT.exec(words);
    const amount = match?.[1] ?? match?.[2];
    if (amount) return { priceUsd: Number(amount.replace(/[,.](?=\d{3}\b)/g, "").replace(/[,.]$/, "")), text: point.text.trim() || point.title.trim() };
  }
  return null;
};
