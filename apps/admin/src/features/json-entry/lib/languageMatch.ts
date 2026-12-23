import type { EntryValues } from "./entryFields";

const lengthOf = (value: unknown) => (Array.isArray(value) ? value.length : 0);

const counted = (count: number, noun: string) => `${count} ${count === 1 ? noun : `${noun}s`}`;

/**
 * A list every language shares (days, group prices…) has as many items in another language's JSON as in the main
 * one's, else a plain sentence saying so. `noun` is one item, e.g. "day".
 */
export const sameLength = (main: EntryValues, other: EntryValues, key: string, label: string, noun: string, mainName: string): string[] => {
  const [mainCount, otherCount] = [lengthOf(main[key]), lengthOf(other[key])];
  if (mainCount === otherCount) return [];
  return [`${label}: the ${mainName} JSON has ${counted(mainCount, noun)} and this one has ${otherCount}. Every language has the same ${noun}s, in the same order: translate them, don't add or leave out any.`];
};
