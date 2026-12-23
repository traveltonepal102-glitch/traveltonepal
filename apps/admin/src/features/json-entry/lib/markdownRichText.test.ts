import { describe, expect, it } from "vitest";

import type { RichTextDoc } from "@/lib/richText/richText";

import { markdownToRichText } from "./markdownRichText";
import { richTextToMarkdown } from "./richTextMarkdown";

const docOf = (markdown: string) => {
  const { doc, problems } = markdownToRichText(markdown);
  expect(problems).toEqual([]);
  return doc;
};

describe("markdownToRichText", () => {
  it("reads paragraphs, line breaks and every mark", () => {
    expect(docOf("**Bold**, *italic* and [a link](https://example.com).\nNext line\n\nSecond paragraph")).toEqual({
      type: "doc",
      content: [
        {
          type: "paragraph",
          content: [
            { type: "text", text: "Bold", marks: [{ type: "bold" }] },
            { type: "text", text: ", " },
            { type: "text", text: "italic", marks: [{ type: "italic" }] },
            { type: "text", text: " and " },
            { type: "text", text: "a link", marks: [{ type: "link", attrs: { href: "https://example.com" } }] },
            { type: "text", text: "." },
            { type: "hardBreak" },
            { type: "text", text: "Next line" },
          ],
        },
        { type: "paragraph", content: [{ type: "text", text: "Second paragraph" }] },
      ],
    });
  });

  it("reads headings (any level becomes the editors' one), both lists and a table with a header row", () => {
    const doc = docOf("## Permits\n- TIMS card\n- ACAP permit\n\n1. Fly\n2. Walk\n   on and on\n\n| Item | Price |\n| --- | --- |\n| Permit | USD 30 |");
    expect(doc.content.map((block) => block.type)).toEqual(["heading", "bulletList", "orderedList", "table"]);
    expect(doc.content[0]).toEqual({ type: "heading", attrs: { level: 3 }, content: [{ type: "text", text: "Permits" }] });
    expect(doc.content[2]).toMatchObject({ content: [{}, { content: [{ content: [{ type: "text", text: "Walk" }, { type: "hardBreak" }, { type: "text", text: "on and on" }] }] }] });
    const table = doc.content[3] as Extract<RichTextDoc["content"][number], { type: "table" }>;
    expect(table.content.map((row) => row.content.map((cell) => cell.type))).toEqual([
      ["tableHeader", "tableHeader"],
      ["tableCell", "tableCell"],
    ]);
  });

  it("keeps escaped characters as typed, and a star without its pair", () => {
    expect(docOf("\\*not italic\\* and 5 * 3")).toEqual({ type: "doc", content: [{ type: "paragraph", content: [{ type: "text", text: "*not italic* and 5 * 3" }] }] });
  });

  it("refuses unsafe links and photos, and gives an empty text for empty Markdown", () => {
    expect(markdownToRichText("[x](javascript:alert)").problems).toEqual(['the link "javascript:alert" can\'t be used: links must start with https://, mailto: or /']);
    expect(markdownToRichText("![view](a.jpg)").problems).toEqual(["photos can't be added in the JSON: add them in the editor after saving"]);
    expect(docOf("   ")).toEqual({ type: "doc", content: [{ type: "paragraph" }] });
  });

  it("turns a bare web address into an https link, as the editor does", () => {
    expect(docOf("[Nepal](nepal.gov.np)").content[0]).toMatchObject({ content: [{ marks: [{ type: "link", attrs: { href: "https://nepal.gov.np" } }] }] });
  });
});

describe("richTextToMarkdown", () => {
  it("reads back to the same document", () => {
    const markdown = "### Getting there\n\nTake a **bus** or *jeep* from [Jorpati](https://example.com/jorpati).\nIt takes 3 \\* 4 hours.\n\n- One\n- Two\n\n1. First\n2. Second\n\n| Name | What |\n| --- | --- |\n| Melamchi | A town |\n\n1\\. Not a list";
    const doc = docOf(markdown);
    expect(docOf(richTextToMarkdown(doc))).toEqual(doc);
    expect(richTextToMarkdown(doc)).toBe(markdown);
  });
});
