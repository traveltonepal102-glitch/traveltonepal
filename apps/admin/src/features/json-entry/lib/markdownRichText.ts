import type { RichTextFlowBlock } from "@ttn/ui/lib/richText";

import { EMPTY_RICH_TEXT, richTextDocSchema } from "@/lib/richText/richText";
import type { RichTextBlock, RichTextDoc, RichTextParagraph } from "@/lib/richText/richText";

import { parseInline, parseLines } from "./markdownInline";

/** The rich text editor's table size (richTextDocSchema). */
const TABLE_LIMITS = { columns: 8, rows: 60 } as const;

const HEADING = /^#{1,6}\s+(.*)$/;
const BULLET = /^\s*[-*+]\s+(.*)$/;
const NUMBERED = /^\s*\d+[.)]\s+(.*)$/;
const SEPARATOR_CELL = /^:?-{2,}:?$/;

const isTableLine = (line: string) => line.trim().startsWith("|");
const startsBlock = (line: string) => HEADING.test(line) || BULLET.test(line) || NUMBERED.test(line) || isTableLine(line);

const paragraph = (lines: string[], problems: string[]): RichTextParagraph => {
  const content = parseLines(lines, problems);
  return content.length ? { type: "paragraph", content } : { type: "paragraph" };
};

/** "| a | b |" → ["a", "b"] ("\|" stays a bar inside a cell). */
const cellsOf = (line: string) =>
  line
    .trim()
    .replace(/^\|/, "")
    .replace(/(?<!\\)\|$/, "")
    .split(/(?<!\\)\|/)
    .map((cell) => cell.trim().replaceAll("\\|", "|"));

const table = (lines: string[], problems: string[]): RichTextBlock => {
  const rows = lines.map(cellsOf);
  const hasHeader = rows.length > 1 && rows[1].every((cell) => SEPARATOR_CELL.test(cell));
  const bodyRows = hasHeader ? [rows[0], ...rows.slice(2)] : rows;
  const columns = Math.max(...bodyRows.map((row) => row.length));
  if (columns > TABLE_LIMITS.columns) problems.push(`a table can have up to ${TABLE_LIMITS.columns} columns (it has ${columns})`);
  if (bodyRows.length > TABLE_LIMITS.rows) problems.push(`a table can have up to ${TABLE_LIMITS.rows} rows (it has ${bodyRows.length})`);
  return {
    type: "table",
    content: bodyRows.map((row, rowIndex) => ({
      type: "tableRow",
      content: Array.from({ length: columns }, (_, column) => ({
        type: hasHeader && rowIndex === 0 ? "tableHeader" : "tableCell",
        content: [paragraph([row[column] ?? ""], problems)],
      })),
    })),
  };
};

/** Takes the lines of one list (items, and indented lines that carry an item on). */
const listItems = (lines: string[], start: number, marker: RegExp) => {
  const items: string[][] = [];
  let index = start;
  for (; index < lines.length; index += 1) {
    const line = lines[index];
    const item = marker.exec(line);
    if (item) items.push([item[1]]);
    else if (line.trim() && /^\s{2,}/.test(line) && !startsBlock(line)) items[items.length - 1].push(line.trim());
    else break;
  }
  return { items, end: index };
};

/**
 * The Markdown the JSON entry allows → the rich text editors' document: paragraphs (blank line between), "### "
 * headings (every heading level becomes the one the editors have), "- " and "1. " lists, pipe tables, and
 * **bold**, *italic* and [links](https://…) inside them. Problems (unsafe links, photos, big tables) are returned.
 */
export const markdownToRichText = (markdown: string): { doc: RichTextDoc; problems: string[] } => {
  const problems: string[] = [];
  const lines = markdown.replace(/\r\n?/g, "\n").split("\n");
  const blocks: RichTextBlock[] = [];
  let index = 0;

  while (index < lines.length) {
    const line = lines[index];
    if (!line.trim()) {
      index += 1;
      continue;
    }
    const heading = HEADING.exec(line);
    if (heading) {
      const content = parseInline(heading[1].trim(), problems);
      blocks.push(content.length ? { type: "heading", attrs: { level: 3 }, content } : { type: "heading", attrs: { level: 3 } });
      index += 1;
      continue;
    }
    if (isTableLine(line)) {
      const start = index;
      while (index < lines.length && isTableLine(lines[index])) index += 1;
      blocks.push(table(lines.slice(start, index), problems));
      continue;
    }
    const marker = BULLET.test(line) ? BULLET : NUMBERED.test(line) ? NUMBERED : null;
    if (marker) {
      const { items, end } = listItems(lines, index, marker);
      const content = items.map((item) => ({ type: "listItem" as const, content: [paragraph(item, problems)] as RichTextFlowBlock[] }));
      blocks.push({ type: marker === BULLET ? "bulletList" : "orderedList", content });
      index = end;
      continue;
    }
    const start = index;
    while (index < lines.length && lines[index].trim() && (index === start || !startsBlock(lines[index]))) index += 1;
    blocks.push(paragraph(lines.slice(start, index), problems));
  }

  const checked = richTextDocSchema.safeParse({ type: "doc", content: blocks });
  if (!checked.success) {
    problems.push("this text has formatting that can't be used");
    return { doc: EMPTY_RICH_TEXT, problems };
  }
  return { doc: checked.data.content.length ? checked.data : EMPTY_RICH_TEXT, problems };
};
