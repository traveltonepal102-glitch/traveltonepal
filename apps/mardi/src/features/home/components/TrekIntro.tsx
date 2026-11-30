import { isRichTextEmpty } from "@ttn/ui/lib/richText";
import type { ReactNode } from "react";

import { ClampedText } from "@/components/shared/ClampedText";
import { RichText } from "@/components/shared/RichText";
import { localWords } from "@/lib/i18n/localWords";

import type { HomeTrek } from "../types";
import { SECTION_WORDS } from "../words/sectionWords";
import { SECTION, SECTION_TITLE } from "./contentStyles";

type TrekIntroProps = {
  intro: HomeTrek["intro"];
  /** Under the text: the trek's highlights. */
  children?: ReactNode;
};

/**
 * "Trip overview" (design: V2Home `#overview`): the trek editor's heading (the design's words when blank), the
 * introduction folded after six lines with "Read full overview" (the whole text is in the HTML), then the highlights.
 */
export const TrekIntro = async ({ intro, children }: TrekIntroProps) => (
  <section id="overview" aria-labelledby="overview-h" className={SECTION}>
    <h2 id="overview-h" className={SECTION_TITLE}>
      {intro.heading}
    </h2>
    {!isRichTextEmpty(intro.body) && (
      <ClampedText lines={6} hasChevron moreLabel={(await localWords(SECTION_WORDS)).intro.more} buttonClassName="text-[15px]! font-bold text-forest hover:text-forest-deep" className="mt-3 text-[17px] leading-[1.65]">
        <RichText doc={intro.body} photoSizes="(min-width: 1232px) 768px, (min-width: 1001px) 60vw, calc(100vw - 32px)" className="flex flex-col gap-3.5" />
      </ClampedText>
    )}
    {children}
  </section>
);
