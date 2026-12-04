import { isRichTextEmpty } from "@ttn/ui/lib/richText";

import { ClampedText } from "@/components/shared/ClampedText";
import { RichText } from "@/components/shared/RichText";
import { TrailIcon } from "@/components/ui/TrailIcon";
import { localWords } from "@/lib/i18n/localWords";

import type { HomeTrek } from "../types";
import { SECTION_WORDS } from "../words/sectionWords";
import { SECTION_IDS } from "./sectionIds";
import { TripHeading } from "./TripHeading";

type IntroCardProps = Pick<HomeTrek, "intro" | "highlights" | "overviewFacts">;

/** The last fact stretches over the blank cells of its row of three, so the grid never shows an empty grey cell. */
const LAST_SPAN: Record<number, string> = { 1: "min-[800px]:last:col-span-3", 2: "min-[800px]:last:col-span-2" };

/**
 * The overview (design: Main, the first block on the cream page): the trek editor's introduction, folded after six lines
 * behind "Read more" (all of it in the page), the facts in white boxes joined by hairlines, then the highlights as cards.
 */
export const IntroCard = async ({ intro, highlights, overviewFacts }: IntroCardProps) => {
  const words = await localWords(SECTION_WORDS);
  const lastSpan = LAST_SPAN[overviewFacts.length % 3] ?? "";
  return (
    <section aria-labelledby="intro-h" id={SECTION_IDS.intro} className="flex flex-col gap-5">
      <div className="flex flex-col gap-2.5">
        <TripHeading id="intro-h" eyebrow={words.intro.eyebrow} title={intro.heading} size="block" />
        {!isRichTextEmpty(intro.body) && (
          <ClampedText lines={6} className="max-w-180 [--text-measure:none]">
            <RichText doc={intro.body} className="flex flex-col gap-3" />
          </ClampedText>
        )}
      </div>
      {overviewFacts.length > 0 && (
        <dl className="m-0 grid grid-cols-3 gap-px overflow-hidden rounded-md border border-solid border-line bg-line max-[799px]:grid-cols-1">
          {overviewFacts.map((fact) => (
            <div key={fact.label} className={`flex flex-col gap-0.5 bg-snow px-5 py-4.5 ${lastSpan}`}>
              <dt className="text-[13px] text-muted">{fact.label}</dt>
              <dd className="m-0 font-display text-[19px] leading-[1.3] font-semibold">{fact.value}</dd>
            </div>
          ))}
        </dl>
      )}
      {highlights.points.length > 0 && (
        <div className="flex flex-col gap-3">
          <h3 className="sr-only">{highlights.heading}</h3>
          <ul className="m-0 grid list-none grid-cols-2 gap-4 p-0 max-[799px]:grid-cols-1">
            {highlights.points.map((point) => (
              <li key={point.title} className="card flex items-start gap-4 p-5.5!">
                <span aria-hidden="true" className="flex size-11 flex-none items-center justify-center rounded-sm bg-paper text-rust">
                  <TrailIcon name="star" size={22} />
                </span>
                <span className="flex flex-col gap-1">
                  <strong className="font-display text-[19px] leading-[1.3] font-semibold">{point.title}</strong>
                  {point.text && <span className="text-[15px] leading-normal text-muted">{point.text}</span>}
                </span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </section>
  );
};
