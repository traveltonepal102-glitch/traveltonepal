import type { ReactNode } from "react";

import { editorContentClass } from "@/components/ui/richText/richTextStyles";
import type { RichTextBlock, RichTextDoc, RichTextInline } from "@/lib/richText/richText";

const inline = (node: RichTextInline, key: number): ReactNode => {
  if (node.type === "hardBreak") return <br key={key} />;
  let content: ReactNode = node.text;
  for (const mark of node.marks ?? []) {
    if (mark.type === "bold") content = <strong>{content}</strong>;
    else if (mark.type === "italic") content = <em>{content}</em>;
    else
      content = (
        <a href={mark.attrs.href} target="_blank" rel="noopener noreferrer">
          {content}
        </a>
      );
  }
  return <span key={key}>{content}</span>;
};

const inlines = (content: RichTextInline[] | undefined) => (content ?? []).map(inline);

const block = (node: RichTextBlock, key: number): ReactNode => {
  switch (node.type) {
    case "paragraph":
      return <p key={key}>{inlines(node.content)}</p>;
    case "heading":
      return <h3 key={key}>{inlines(node.content)}</h3>;
    case "bulletList":
    case "orderedList": {
      const List = node.type === "bulletList" ? "ul" : "ol";
      return <List key={key}>{node.content.map((item, index) => <li key={index}>{item.content.map(block)}</li>)}</List>;
    }
    case "table":
      return (
        <div key={key} className="tableWrapper">
          <table>
            <tbody>
              {node.content.map((row, rowIndex) => (
                <tr key={rowIndex}>
                  {row.content.map((cell, cellIndex) => {
                    const Cell = cell.type === "tableHeader" ? "th" : "td";
                    return <Cell key={cellIndex}>{cell.content.map(block)}</Cell>;
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    case "image":
      return null;
  }
};

/** A rich text read only, looking as it will in the editor (the editor's own text styles). */
export const RichTextPreview = ({ doc }: { doc: RichTextDoc }) => <div className={`${editorContentClass} rounded-md border border-solid border-border bg-surface`}>{doc.content.map(block)}</div>;
