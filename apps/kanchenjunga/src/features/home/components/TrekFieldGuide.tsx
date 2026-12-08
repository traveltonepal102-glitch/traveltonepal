import { RichText } from "@/components/shared/RichText";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { Tabs } from "@/components/shared/Tabs";
import { SiteImage } from "@/components/ui/SiteImage";
import { TrailIcon } from "@/components/ui/TrailIcon";
import { localWords } from "@/lib/i18n/localWords";

import type { HomeTrek } from "../types";
import { TREK_PAGE_WORDS } from "../words/trekPageWords";

/**
 * The field guide (design: Main, "field guide"): the topics as tabs, one shown at a time beside the list (a row that
 * scrolls sideways on a phone), each with its icon, its whole text, its note and its photo. Every topic's text is in the
 * page (only hidden), so search engines read them all; one topic alone shows without tabs.
 */
export const TrekFieldGuide = async ({ fieldGuide }: { fieldGuide: HomeTrek["fieldGuide"] }) => {
  const words = (await localWords(TREK_PAGE_WORDS)).fieldGuide;
  const panels = fieldGuide.topics.map((topic) => (
    <article key={topic.title} className="flex flex-wrap items-start gap-6 rounded-lg border border-solid border-line bg-white p-6 max-sm:p-4.5">
      <div className="flex min-w-0 flex-[1_1_360px] flex-col gap-3">
        <h3 className="flex items-center gap-3 text-xl! leading-6.5!">
          <span aria-hidden="true" className="inline-flex size-10 flex-none items-center justify-center rounded-brand bg-rhodo-tint text-rhodo">
            <TrailIcon name={topic.icon} size={20} />
          </span>
          {topic.title}
        </h3>
        {/* The text sits under the topic's h3, so its own headings are h4. */}
        <RichText doc={topic.body} className="flex flex-col gap-3 text-base leading-6.75 text-text [--text-measure:none]" headingLevel={4} />
        {topic.note && <p className="m-0 text-sm leading-5 text-muted italic">*{topic.note}</p>}
      </div>
      {topic.photo && (
        <div className="relative aspect-4/3 w-60 max-w-full flex-none overflow-hidden rounded-lg bg-snow max-sm:w-full">
          <SiteImage image={topic.photo} sizes="(min-width: 640px) 240px, 100vw" className="object-cover" />
        </div>
      )}
    </article>
  ));
  return (
    <section aria-labelledby="field-guide-h" id="field_guide" className="flex flex-col gap-7">
      <div className="max-w-220">
        <SectionHeading id="field-guide-h" eyebrow={words.eyebrow} title={fieldGuide.heading}>
          {fieldGuide.intro && <p className="m-0 text-base leading-6.75 text-text">{fieldGuide.intro}</p>}
        </SectionHeading>
      </div>
      {panels.length > 1 ? <Tabs label={words.topics} tabs={fieldGuide.topics.map(({ title, icon }) => ({ title, icon }))} panels={panels} /> : panels}
    </section>
  );
};
