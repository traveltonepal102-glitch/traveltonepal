import { isContactRedirect } from "@ttn/config/contact";
import { isSafeHref, toOwnSitePath } from "@ttn/ui/lib/richText";
import type { RichTextBlock, RichTextDoc, RichTextImage, RichTextInline } from "@ttn/ui/lib/richText";
import Link from "next/link";
import type { ReactNode } from "react";

import { SiteImage } from "@/components/ui/SiteImage";
import { env, photosPublicBaseUrl } from "@/env";
import { localWords } from "@/lib/i18n/localWords";

import { SHARED_COMPONENT_WORDS } from "./sharedWords";

/** Links in the text (design: `.prose a`): forest and underlined. */
const LINK = "font-semibold text-forest underline underline-offset-3 hover:text-forest-deep";

/** Bold and italic as marked; a link only when its address is safe (checked again here, not only on save). */
const InlineText = ({ inline }: { inline: RichTextInline }) => {
  if (inline.type === "hardBreak") return <br />;
  const marks = inline.marks ?? [];
  let node: ReactNode = inline.text;
  if (marks.some((mark) => mark.type === "italic")) node = <em>{node}</em>;
  if (marks.some((mark) => mark.type === "bold")) node = <strong className="font-bold text-night">{node}</strong>;

  const link = marks.find((mark) => mark.type === "link");
  if (!link || !isSafeHref(link.attrs.href)) return node;
  // A typed link to this website's own whole address opens inside it, as a typed "/…" does.
  const href = toOwnSitePath(link.attrs.href, env.SITE_URL);
  if (href.startsWith("/") && !isContactRedirect(href)) {
    return (
      <Link href={href} className={LINK}>
        {node}
      </Link>
    );
  }
  return (
    <a href={href} {...outsideLinkProps(href)} className={LINK}>
      {node}
    </a>
  );
};

/**
 * A link that leaves the page opens in a new tab, so the website stays open behind it. Email stays in this tab (it
 * opens the mail app; a new tab would be left empty); WhatsApp keeps sending its page, which the click count reads.
 */
const outsideLinkProps = (href: string) => {
  if (href.startsWith("mailto:") || href.startsWith("/email")) return { rel: "nofollow" };
  if (href.startsWith("/whatsapp")) return { target: "_blank", rel: "nofollow noopener" };
  return { target: "_blank", rel: "noopener noreferrer" };
};

/** A bullet's tick: a forest check drawn with two borders (design: `.prose ul.ticks li::before`). */
const TICK =
  "relative pl-7 before:absolute before:top-[0.55em] before:left-1 before:h-1.75 before:w-3 before:-rotate-45 before:border-0 before:border-b-[2.5px] before:border-l-[2.5px] before:border-solid before:border-forest before:content-['']";

const Inlines = ({ content = [] }: { content?: readonly RichTextInline[] }) => content.map((inline, index) => <InlineText key={index} inline={inline} />);

/** A photo's `sizes` hint: as wide as a text column (900px) unless the page says it spans more. */
const COLUMN_PHOTO_SIZES = "(min-width: 1024px) 900px, 100vw";

const Photo = ({ image, sizes }: { image: RichTextImage; sizes: string }) => {
  const { photoId, alt, width, height, variantWidths, fileName } = image.attrs;
  return (
    <figure className="relative overflow-hidden rounded-xl bg-shade" style={{ aspectRatio: `${width} / ${height}` }}>
      <SiteImage image={{ src: `${photosPublicBaseUrl}/${photoId}`, alt, variantWidths, fileName }} sizes={sizes} className="object-cover" />
    </figure>
  );
};

/** The level of the text's headings: one below the heading the text sits under (h3 under an h2, h4 under an h3). */
type HeadingLevel = 3 | 4;

/** How every block of a text is shown: its headings' level, its photos' `sizes`, and its tables' label in the page's language. */
type BlockOptions = { headingLevel: HeadingLevel; photoSizes: string; tableLabel: string };

const Block = ({ block, options }: { block: RichTextBlock; options: BlockOptions }) => {
  const { headingLevel, photoSizes } = options;
  if (block.type === "paragraph") {
    return block.content?.length ? (
      <p>
        <Inlines content={block.content} />
      </p>
    ) : null;
  }
  if (block.type === "heading") {
    const Heading = headingLevel === 4 ? "h4" : "h3";
    return (
      <Heading className="text-xl">
        <Inlines content={block.content} />
      </Heading>
    );
  }
  if (block.type === "image") return <Photo image={block} sizes={photoSizes} />;
  if (block.type === "table") {
    // A first row of heading cells is the table's head, so screen readers can name each column.
    const [first, ...others] = block.content;
    const hasHead = Boolean(first?.content.every((cell) => cell.type === "tableHeader"));
    return (
      <div role="group" aria-label={options.tableLabel} tabIndex={0} className="table-scroll rounded-xl border border-solid border-rule">
        <table className="w-full border-collapse text-[15px] leading-normal">
          {hasHead && first && (
            <thead>
              <tr>
                {first.content.map((cell, cellIndex) => (
                  <th key={cellIndex} scope="col" className="border-0 border-b border-solid border-rule bg-shade px-3 py-2.5 text-left align-top text-xs leading-4 font-bold tracking-[0.06em] text-label uppercase">
                    {cell.content.map((child, childIndex) => (
                      <Block key={childIndex} block={child} options={options} />
                    ))}
                  </th>
                ))}
              </tr>
            </thead>
          )}
          <tbody>
            {(hasHead ? others : block.content).map((row, rowIndex) => (
              <tr key={rowIndex} className="border-0 border-t border-solid border-rule-soft first:border-t-0">
                {row.content.map((cell, cellIndex) => {
                  const Cell = cell.type === "tableHeader" ? "th" : "td";
                  return (
                    <Cell key={cellIndex} className={`px-3 py-2.75 text-left align-top ${Cell === "th" ? "font-bold text-night" : ""}`}>
                      {cell.content.map((child, childIndex) => (
                        <Block key={childIndex} block={child} options={options} />
                      ))}
                    </Cell>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  }
  // Bullets are forest ticks (design: `.prose ul.ticks`); numbered lists keep their numbers, in the warm label colour.
  const isOrdered = block.type === "orderedList";
  const List = isOrdered ? "ol" : "ul";
  return (
    <List className={`flex max-w-[var(--text-measure,72ch)] flex-col gap-2 ${isOrdered ? "list-decimal pl-6 marker:font-bold marker:text-sun-ink" : ""}`}>
      {block.content.map((item, index) => (
        <li
          key={index}
          className={`space-y-1.5 ${isOrdered ? "" : TICK}`}
        >
          {item.content.map((child, childIndex) => (
            <Block key={childIndex} block={child} options={options} />
          ))}
        </li>
      ))}
    </List>
  );
};

type RichTextProps = {
  doc: RichTextDoc;
  className?: string;
  /** 4 when the text sits under an h3 (an itinerary day, a trek guide topic); else its headings are h3. */
  headingLevel?: HeadingLevel;
  /** The `sizes` hint of its photos, when the text spans more than a column (the itinerary's intro across its band). */
  photoSizes?: string;
};

/** Text written in the admin's rich text editor, as plain HTML on the server, in this website's look. */
export const RichText = async ({ doc, className = "flex flex-col gap-3.5", headingLevel = 3, photoSizes = COLUMN_PHOTO_SIZES }: RichTextProps) => {
  const options = { headingLevel, photoSizes, tableLabel: (await localWords(SHARED_COMPONENT_WORDS)).table };
  return (
    <div className={className}>
      {doc.content.map((block, index) => (
        <Block key={index} block={block} options={options} />
      ))}
    </div>
  );
};
