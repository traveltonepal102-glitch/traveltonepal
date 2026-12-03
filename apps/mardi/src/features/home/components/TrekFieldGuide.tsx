import { RichText } from "@/components/shared/RichText";
import { SiteImage } from "@/components/ui/SiteImage";
import { localWords } from "@/lib/i18n/localWords";

import type { HomeFieldTopic, HomeTrek } from "../types";
import { SECTION_WORDS } from "../words/sectionWords";
import { Accordion } from "./Accordion";

/** One topic's text (its own headings are h4, under the topic's h3), its "Good to know" note and its photo. */
const TopicBody = async ({ topic }: { topic: HomeFieldTopic }) => (
  <div className="flex flex-col gap-3.5">
    <RichText doc={topic.body} className="flex flex-col gap-2.5 [--text-measure:none]" headingLevel={4} photoSizes="(min-width: 1024px) 720px, 100vw" />
    {topic.note && (
      <div className="flex flex-col gap-1 rounded-[10px] bg-tint px-4 py-3 text-small">
        <span className="eyebrow text-muted">{(await localWords(SECTION_WORDS)).fieldGuide.note}</span>
        <p className="m-0 [--text-measure:none]">{topic.note}</p>
      </div>
    )}
    {topic.photo && (
      <div className="relative aspect-video overflow-hidden rounded-[10px] bg-rule">
        <SiteImage image={topic.photo} sizes="(min-width: 1024px) 720px, 100vw" className="object-cover" />
      </div>
    )}
  </div>
);

/**
 * The trek editor's field guide as topics of "Useful information" (design: Good to know): each topic its own
 * accordion, with all its text in the HTML; `isOpen` opens the first (when the field guide is the section's first topic).
 */
export const TrekFieldGuide = ({ fieldGuide, isOpen = false }: { fieldGuide: HomeTrek["fieldGuide"]; isOpen?: boolean }) =>
  fieldGuide.topics.length > 0 && (
    <div id="field_guide" className="scroll-mt-18">
      {fieldGuide.topics.map((topic, index) => (
        <Accordion key={topic.title} title={topic.title} isHeading isOpen={isOpen && index === 0}>
          <TopicBody topic={topic} />
        </Accordion>
      ))}
    </div>
  );
