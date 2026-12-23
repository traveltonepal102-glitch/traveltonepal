import { isSafeHref, normalizeHref } from "@/lib/richText/richText";
import type { RichTextInline, RichTextMark } from "@/lib/richText/richText";

/** Characters a backslash keeps as themselves ("\*" is a star, not italic). */
const ESCAPABLE = /[\\*_[\]()|#.+-]/;

const LINK = /^\[([^\]]+)\]\(([^)\s]+)\)/;
const PHOTO = /^!\[[^\]]*\]\([^)]*\)/;

const withMark = (marks: RichTextMark[], mark: RichTextMark) => (marks.some((each) => each.type === mark.type) ? marks : [...marks, mark]);

const textNode = (text: string, marks: RichTextMark[]): RichTextInline => (marks.length ? { type: "text", text, marks } : { type: "text", text });

/** Where a single "*" closes italic text (not part of "**"), or -1. */
const closingStar = (source: string, from: number) => {
  for (let index = from; index < source.length; index += 1) {
    if (source[index] === "\\") index += 1;
    else if (source[index] === "*" && source[index + 1] !== "*" && source[index - 1] !== "*") return index;
  }
  return -1;
};

/**
 * One line of Markdown → inline text: **bold**, *italic*, [link](https://…) and "\" escapes; everything else is kept
 * as typed. A link that isn't https://, http://, mailto: or a path on the website, and a photo, are reported.
 */
export const parseInline = (source: string, problems: string[], marks: RichTextMark[] = []): RichTextInline[] => {
  const nodes: RichTextInline[] = [];
  let buffer = "";
  const flush = () => {
    if (buffer) nodes.push(textNode(buffer, marks));
    buffer = "";
  };

  let index = 0;
  while (index < source.length) {
    const rest = source.slice(index);
    if (rest[0] === "\\" && rest.length > 1 && ESCAPABLE.test(rest[1])) {
      buffer += rest[1];
      index += 2;
      continue;
    }
    const photo = PHOTO.exec(rest);
    if (photo) {
      problems.push("photos can't be added in the JSON: add them in the editor after saving");
      index += photo[0].length;
      continue;
    }
    const link = LINK.exec(rest);
    if (link) {
      flush();
      const href = normalizeHref(link[2]);
      if (isSafeHref(href)) nodes.push(...parseInline(link[1], problems, withMark(marks, { type: "link", attrs: { href } })));
      else problems.push(`the link "${link[2]}" can't be used: links must start with https://, mailto: or /`);
      index += link[0].length;
      continue;
    }
    if (rest.startsWith("**")) {
      const end = source.indexOf("**", index + 2);
      if (end > index + 2) {
        flush();
        nodes.push(...parseInline(source.slice(index + 2, end), problems, withMark(marks, { type: "bold" })));
        index = end + 2;
        continue;
      }
    } else if (rest[0] === "*") {
      const end = closingStar(source, index + 1);
      if (end > index + 1) {
        flush();
        nodes.push(...parseInline(source.slice(index + 1, end), problems, withMark(marks, { type: "italic" })));
        index = end + 1;
        continue;
      }
    }
    buffer += rest[0];
    index += 1;
  }
  flush();
  return nodes;
};

/** Several lines of one paragraph: each line's text, with a line break between them. */
export const parseLines = (lines: string[], problems: string[]): RichTextInline[] =>
  lines.flatMap((line, index) => [...(index ? [{ type: "hardBreak" } as const] : []), ...parseInline(line.trim(), problems)]);
