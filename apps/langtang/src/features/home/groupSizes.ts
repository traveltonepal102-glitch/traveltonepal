import type { SiteLanguage } from "@ttn/config/siteLanguage";

import type { HomeGroupPrice } from "./types";

/** The most travellers the booking card counts; a bigger group talks to us first. */
export const MAX_TRAVELLERS = 20;

export type GroupRange = { min: number; max: number };

/**
 * "3–5 people", "3 to 5" and "3 bis 5" → 3 and 5, "11+ people" and "ab 11" → 11 and up, "2 people" → 2, "Up to 4" and
 * "bis zu 4" → from the next free size to 4. The labels are typed in the trek editor, in English or German.
 */
const rangeOf = (label: string, nextFree: number): GroupRange => {
  const from = /\bab\s+(\d+)/i.exec(label);
  if (from) return { min: Number(from[1]), max: MAX_TRAVELLERS };
  const upTo = /(?:up\s+to|^\s*bis(?:\s+zu)?)\s+(\d+)/i.exec(label);
  if (upTo) return { min: nextFree, max: Number(upTo[1]) };
  const [, first, second, plus] = /(\d+)\s*(?:(?:[–-]|to|bis)\s*(\d+)|(\+))?/i.exec(label) ?? [];
  if (!first) return { min: nextFree, max: nextFree };
  if (plus) return { min: Number(first), max: MAX_TRAVELLERS };
  return { min: Number(first), max: Number(second ?? first) };
};

/** How many travellers each group price is for, read from its label; a label without a number follows the one before. */
export const groupRanges = (prices: readonly Pick<HomeGroupPrice, "label">[]) =>
  prices.reduce<GroupRange[]>((ranges, price) => [...ranges, rangeOf(price.label, (ranges.at(-1)?.max ?? 0) + 1)], []);

/**
 * The group price for this many travellers: the biggest group they are enough for, so a gap between the labels never
 * quotes less than a smaller group pays. Fewer than the smallest group pay its price.
 */
export const groupIndexFor = (ranges: readonly GroupRange[], travellers: number) =>
  Math.max(0, ranges.findLastIndex((range) => travellers >= range.min));

const TRAVELLER_WORDS: Record<SiteLanguage, [one: string, many: string]> = { en: ["traveller", "travellers"], de: ["Reisender", "Reisende"] };

/** 1 → "1 traveller", 3 → "3 travellers" ("1 Reisender", "3 Reisende") */
export const travellersText = (travellers: number, language: SiteLanguage) => `${travellers} ${TRAVELLER_WORDS[language][travellers === 1 ? 0 : 1]}`;

/** A group's size in a pill: { min: 3, max: 5 } → "3–5", { min: 1, max: 1 } → "1", { min: 11, max: 20 } → "11+". */
export const rangeText = ({ min, max }: GroupRange) => (min === max ? String(min) : max >= MAX_TRAVELLERS ? `${min}+` : `${min}–${max}`);
