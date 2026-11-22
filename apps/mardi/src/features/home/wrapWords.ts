/** The two lines of even length a name splits into ("Mardi Himal" / "Base Camp"), or null when no split fits. */
const evenSplit = (words: readonly string[], maxChars: number) =>
  words
    .slice(1)
    .map((_, index) => [words.slice(0, index + 1).join(" "), words.slice(index + 1).join(" ")])
    .filter((pair) => pair.every((line) => line.length <= maxChars))
    .toSorted((a, b) => Math.max(...a.map((line) => line.length)) - Math.max(...b.map((line) => line.length)))[0] ?? null;

/**
 * "Mardi Himal Base Camp viewpoint" → ["Mardi Himal Base", "Camp viewpoint"]: words in lines of at most `maxChars`,
 * at most `maxLines` of them, two lines as even as they can be; what doesn't fit ends in "…".
 */
export const wrapWords = (text: string, maxChars: number, maxLines = 2): string[] => {
  const cut = (line: string) => (line.length > maxChars ? `${line.slice(0, Math.max(1, maxChars - 1)).trimEnd()}…` : line);
  const words = text.split(/\s+/).filter(Boolean);
  if (words.join(" ").length <= maxChars) return words.length ? [words.join(" ")] : [];
  const even = maxLines >= 2 ? evenSplit(words, maxChars) : null;
  if (even) return even;
  const lines = words.reduce<string[]>((all, word) => {
    const last = all.at(-1);
    if (last !== undefined && `${last} ${word}`.length <= maxChars) return [...all.slice(0, -1), `${last} ${word}`];
    return [...all, word];
  }, []);
  if (lines.length <= maxLines) return lines.map(cut);
  return [...lines.slice(0, maxLines - 1).map(cut), cut(lines.slice(maxLines - 1).join(" "))];
};
