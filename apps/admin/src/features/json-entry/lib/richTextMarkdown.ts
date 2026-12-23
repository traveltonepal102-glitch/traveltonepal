import type { RichTextBlock, RichTextDoc, RichTextInline } from "@/lib/richText/richText";

/** Characters that would start formatting, kept as themselves with a backslash. */
const escapeText = (text: string) => text.replace(/([\\*[\]|])/g, "\\$1");

/** A line that would read as a heading or a list keeps its first character. */
const escapeLineStart = (line: string) => line.replace(/^(#|[-+]\s)/, "\\$1").replace(/^(\d+)([.)]\s)/, "$1\\$2");

const inlineMarkdown = (inline: RichTextInline): string => {
  if (inline.type === "hardBreak") return "\n";
  let text = escapeText(inline.text);
  for (const mark of inline.marks ?? []) {
    if (mark.type === "bold") text = `**${text}**`;
    else if (mark.type === "italic") text = `*${text}*`;
  }
  const link = inline.marks?.find((mark) => mark.type === "link");
  return link ? `[${text}](${link.attrs.href})` : text;
};

const inlinesMarkdown = (content: RichTextInline[] | undefined) => (content ?? []).map(inlineMarkdown).join("");

const blockMarkdown = (block: RichTextBlock): string => {
  if (block.type === "image") return "";
  if (block.type === "heading") return `### ${inlinesMarkdown(block.content)}`;
  if (block.type === "paragraph") return inlinesMarkdown(block.content).split("\n").map(escapeLineStart).join("\n");
  if (block.type === "table") {
    const rows = block.content.map((row) => `| ${row.content.map((cell) => cell.content.map(blockMarkdown).join(" ").replaceAll("\n", " ")).join(" | ")} |`);
    const isHeader = block.content[0]?.content.every((cell) => cell.type === "tableHeader");
    return isHeader ? [rows[0], `|${" --- |".repeat(block.content[0].content.length)}`, ...rows.slice(1)].join("\n") : rows.join("\n");
  }
  const marker = (index: number) => (block.type === "orderedList" ? `${index + 1}.` : "-");
  return block.content.map((item, index) => `${marker(index)} ${item.content.map(blockMarkdown).filter(Boolean).join(" ").replaceAll("\n", " ")}`).join("\n");
};

/**
 * A rich text document → the Markdown the JSON entry reads (markdownToRichText): the way back, e.g. to write a real
 * trek as sample data. Photos are left out (the JSON never holds them); a list inside a list becomes one line.
 */
export const richTextToMarkdown = (doc: RichTextDoc) => doc.content.map(blockMarkdown).filter(Boolean).join("\n\n");
