import type { SiteImageSource } from "@ttn/site-data/images";
import { isRichTextEmpty } from "@ttn/ui/lib/richText";
import type { ReactNode } from "react";

import { ArrowLink } from "@/components/shared/ArrowLink";
import { RichText } from "@/components/shared/RichText";
import { SiteImage } from "@/components/ui/SiteImage";
import { TrailIcon } from "@/components/ui/TrailIcon";
import { currentLanguage } from "@/lib/i18n/currentLanguage";
import { routesOf } from "@/lib/routes";

import type { HomeTrek } from "../types";
import { SECTION_WORDS } from "../words/sectionWords";
import { SECTION_IDS } from "./sectionIds";
import { TripHeading } from "./TripHeading";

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
        <span className="w-40 flex-none text-[11px] leading-none font-bold tracking-[0.14em] text-rust uppercase max-[599px]:w-auto">{label}</span>
        <h3 className="text-lg! leading-[1.3]! font-bold!">{title}</h3>
      </span>
      <TrailIcon name="plus" size={20} className="flex-none transition-transform group-open:rotate-45 motion-reduce:transition-none" />
    </summary>
    <div className="grid grid-cols-[160px_minmax(0,1fr)] items-start gap-x-3.5 gap-y-4 pb-4.5 max-[799px]:grid-cols-1">
      <div className="col-start-2 row-start-1 flex min-w-0 flex-col gap-3 text-base leading-[1.65] max-[799px]:col-start-1">{children}</div>
      {photo && (
        <div className="relative col-start-1 row-start-1 aspect-4/3 w-full overflow-hidden rounded-[8px] bg-sand max-[799px]:row-start-2 max-[799px]:max-w-80">
          <SiteImage image={photo} sizes="(min-width: 800px) 160px, 100vw" className="object-cover" />
        </div>
      )}
    </div>
  </details>
);

type UsefulInfoProps = Pick<HomeTrek, "fieldGuide" | "packing">;

/**
 * "Everything else you need to know" (design: Home, useful info): the trek editor's field guide topics and the packing
 * list in one card of rows that open in place (all their words are in the page), then our promise to the valley.
 */
export const UsefulInfo = async ({ fieldGuide, packing }: UsefulInfoProps) => {
  const language = await currentLanguage();
  const words = SECTION_WORDS[language].info;
  return (
    <section aria-labelledby="info-h" id={SECTION_IDS.field_guide} className="flex flex-col gap-3.5">
      <div className="pt-2">
        <TripHeading id="info-h" eyebrow={words.eyebrow} title={fieldGuide.heading} size="block">
          {fieldGuide.intro && <p className="mt-2.5 text-base leading-[1.65]">{fieldGuide.intro}</p>}
        </TripHeading>
      </div>
      <div className="card px-7! py-2! max-sm:px-4.5!">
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
                  <strong>{group.title}:</strong> <span className="text-muted">{group.items.map((item) => item.title).join(", ")}</span>
                </li>
              ))}
            </ul>
          </Topic>
        )}
      </div>
      <aside aria-labelledby="guardian-h" className="card flex flex-col gap-2.5 border-night! bg-night! text-snow">
        <p className="eyebrow text-xs! text-panda!">{words.guardianEyebrow}</p>
        <h2 id="guardian-h" className="text-2xl! leading-[1.1]! font-bold! text-snow!">
          {words.guardianTitle}
        </h2>
        <p className="text-base leading-[1.65] text-on-night-muted">{words.guardianText}</p>
        <ArrowLink href={routesOf(language).about} className="self-start text-glacier hover:text-snow">
          {words.guardianLink}
        </ArrowLink>
      </aside>
    </section>
  );
};
