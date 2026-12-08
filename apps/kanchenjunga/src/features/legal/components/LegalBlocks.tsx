import { isSectionHeading } from "@ttn/ui/lib/legalText";
import type { LegalBlock } from "@ttn/ui/lib/legalText";
import type { RichTextBlock } from "@ttn/ui/lib/richText";

import { RichText } from "@/components/shared/RichText";

/** A piece of a legal text (its numbered headings are drawn by the page), in the design's reading size. */
export const LegalBlocks = ({ blocks }: { blocks: readonly LegalBlock[] }) => (
  <RichText
    doc={{ type: "doc", content: blocks.filter((block): block is RichTextBlock => !isSectionHeading(block)) }}
    className="flex flex-col gap-4.5 text-[17px] leading-7.5"
  />
);
