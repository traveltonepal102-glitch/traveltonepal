import type { RichTextBlock, RichTextDoc, RichTextImage } from "@ttn/ui/lib/richText";

import { RichText } from "@/components/shared/RichText";
import { ExpandablePhoto } from "@/components/shared/photo-viewer/ExpandablePhoto";
import { photosPublicBaseUrl } from "@/env";

/** The article's column: 760px at most (BlogArticlePage). */
export const ARTICLE_PHOTO_SIZES = "(min-width: 820px) 760px, 100vw";

type Part = { kind: "text"; blocks: RichTextBlock[] } | { kind: "photo"; image: RichTextImage };

/** The text cut at its own photos: runs of text, and each photo on its own (photos inside lists and tables stay in the text). */
const toParts = (blocks: readonly RichTextBlock[]): Part[] =>
  blocks.reduce<Part[]>((parts, block) => {
    if (block.type === "image") return [...parts, { kind: "photo", image: block }];
    const last = parts.at(-1);
    if (last?.kind === "text") last.blocks.push(block);
    else parts.push({ kind: "text", blocks: [block] });
    return parts;
  }, []);

/**
 * A guide's rich text, where each photo opens full size in the viewer (as every photo on this website does), keeping
 * its own shape. Everything else is the shared RichText.
 */
export const BlogRichText = ({ doc, title, className }: { doc: RichTextDoc; title: string; className: string }) => (
  <div className={className}>
    {toParts(doc.content).map((part, index) => {
      if (part.kind === "text") return <RichText key={index} doc={{ type: "doc", content: part.blocks }} className={className} photoSizes={ARTICLE_PHOTO_SIZES} />;
      const { photoId, alt, width, height, variantWidths, fileName } = part.image.attrs;
      return (
        <div key={index} className="relative overflow-hidden rounded-md bg-mist" style={{ aspectRatio: `${width} / ${height}` }}>
          <ExpandablePhoto
            photo={{ src: `${photosPublicBaseUrl}/${photoId}`, alt, variantWidths, fileName }}
            title={title}
            sizes={ARTICLE_PHOTO_SIZES}
            className="absolute inset-0 size-full rounded-md"
          />
        </div>
      );
    })}
  </div>
);
