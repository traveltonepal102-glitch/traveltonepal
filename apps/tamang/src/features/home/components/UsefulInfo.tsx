import type { SiteImageSource } from "@ttn/site-data/images";
import { isRichTextEmpty } from "@ttn/ui/lib/richText";
import type { ReactNode } from "react";

import { ArrowLink } from "@/components/shared/ArrowLink";
import { RichText } from "@/components/shared/RichText";
import { SiteImage } from "@/components/ui/SiteImage";
import { currentLanguage } from "@/lib/i18n/currentLanguage";
import { routesOf } from "@/lib/routes";

import type { HomeTrek } from "../types";
import { SECTION_WORDS } from "../words/sectionWords";
import { SECTION_IDS } from "./sectionIds";
import { TripHeading } from "./TripHeading";
import { CARD_LABEL } from "./tripStyles";

type TopicProps = { label: string; title: string; photo?: SiteImageSource; isOpen: boolean; children: ReactNode };

/**
 * One topic that opens in place, one at a time (design: a "Useful info" row): its label and title, then its photo in
 * the label's column and its text in the title's, so the text takes the rest of the width. On a phone the text runs
 * the full width with the photo under it.
 */
const Topic = ({ label, title, photo, isOpen, children }: TopicProps) => (
  <details name="useful-info" open={isOpen} className="group border-0 border-b border-solid border-line last:border-b-0">
    <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-4 py-3.5 [&::-webkit-details-marker]:hidden">
      <span className="flex items-center gap-3.5 max-[599px]:flex-col max-[599px]:items-start max-[599px]:gap-1">
        <span className={`w-40 flex-none ${CARD_LABEL} max-[599px]:w-auto`}>{label}</span>
        <h3 className="text-lg! leading-[1.35]!">{title}</h3>
      </span>
      <span aria-hidden="true" className="flex-none font-display text-[26px] leading-none font-light text-rust">
        <span className="group-open:hidden">+</span>
        <span className="hidden group-open:inline">–</span>
      </span>
    </summary>
    <div className="grid grid-cols-[160px_minmax(0,1fr)] items-start gap-x-3.5 gap-y-4 pb-4.5 max-[799px]:grid-cols-1">
      <div className="col-start-2 row-start-1 flex min-w-0 flex-col gap-3 text-base leading-[1.65] max-[799px]:col-start-1">{children}</div>
      {photo && (
        <div className="relative col-start-1 row-start-1 aspect-4/3 w-full overflow-hidden rounded-sm bg-sand max-[799px]:row-start-2 max-[799px]:max-w-80">
          <SiteImage image={photo} sizes="(min-width: 800px) 160px, 100vw" className="object-cover" />
        </div>
      )}
    </div>
  </details>
);

type UsefulInfoProps = Pick<HomeTrek, "fieldGuide" | "packing">;

/**
 * Useful info (a block in the design's language): the trek editor's field guide topics and the packing list in one card
 * of rows that open in place with a clay + / – (all their words are in the page), then how we work, on a slab card.
 */
export const UsefulInfo = async ({ fieldGuide, packing }: UsefulInfoProps) => {
  const language = await currentLanguage();
  const words = SECTION_WORDS[language].info;
  return (
    <section aria-labelledby="info-h" id={SECTION_IDS.field_guide} className="flex flex-col gap-5">
      <TripHeading id="info-h" eyebrow={words.eyebrow} title={fieldGuide.heading} size="block">
        {fieldGuide.intro && <p className="mt-2.5 max-w-180">{fieldGuide.intro}</p>}
      </TripHeading>
      <div className="card py-2!">
        {fieldGuide.topics.map((topic, index) => (
          <Topic key={topic.title} label={topic.label} title={topic.title} photo={topic.photo} isOpen={index === 0}>
            <RichText doc={topic.body} className="flex flex-col gap-3" headingLevel={4} />
            {topic.note && <p className="text-sm text-muted italic">{topic.note}</p>}
          </Topic>
        ))}
        {packing.groups.length > 0 && (
          <Topic label={words.packing} title={packing.heading} isOpen={fieldGuide.topics.length === 0}>
            {!isRichTextEmpty(packing.line) && <RichText doc={packing.line} className="flex flex-col gap-2" />}
            <ul className="m-0 grid list-none grid-cols-2 gap-x-6 gap-y-3 p-0 max-[599px]:grid-cols-1">
              {packing.groups.map((group) => (
                <li key={group.title}>
                  <strong className="font-display font-semibold">{group.title}:</strong> <span className="text-muted">{group.items.map((item) => item.title).join(", ")}</span>
                </li>
              ))}
            </ul>
          </Topic>
        )}
      </div>
      <aside aria-labelledby="guardian-h" className="overflow-hidden rounded-md bg-night text-on-night">
        <div aria-hidden="true" className="slab h-7" />
        <div className="flex flex-col gap-3 p-[clamp(24px,4vw,40px)]">
          <p className="eyebrow text-rose!">{words.guardianEyebrow}</p>
          <h2 id="guardian-h" className="text-[clamp(26px,3vw,34px)]! leading-[1.15]! text-on-night">
            {words.guardianTitle}
          </h2>
          <p className="text-on-night-muted">{words.guardianText}</p>
          <ArrowLink href={routesOf(language).about} className="self-start text-on-night hover:text-snow">
            {words.guardianLink}
          </ArrowLink>
        </div>
      </aside>
    </section>
  );
};
