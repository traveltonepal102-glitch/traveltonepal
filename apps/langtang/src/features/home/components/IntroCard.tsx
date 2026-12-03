import { isRichTextEmpty } from "@ttn/ui/lib/richText";

import { ClampedText } from "@/components/shared/ClampedText";
import { RichText } from "@/components/shared/RichText";
import { TrailIcon } from "@/components/ui/TrailIcon";
import { localWords } from "@/lib/i18n/localWords";

import type { HomeTrek } from "../types";
import { SECTION_WORDS } from "../words/sectionWords";
import { TripHeading } from "./TripHeading";

type IntroCardProps = Pick<HomeTrek, "intro" | "highlights">;

/**
 * The introduction (design: Home, the first card): the trek editor's text, folded after six lines behind "Read more"
 * (all of it in the page for search engines), then its highlights as ticks.
 */
export const IntroCard = async ({ intro, highlights }: IntroCardProps) => {
  const words = await localWords(SECTION_WORDS);
  return (
    <section aria-labelledby="intro-h" id="intro" className="card flex flex-col gap-4">
      <TripHeading id="intro-h" eyebrow={words.intro.eyebrow} title={intro.heading} />
      {!isRichTextEmpty(intro.body) && (
        <ClampedText lines={6} className="text-base leading-[1.65]">
          <RichText doc={intro.body} className="flex flex-col gap-3" />
        </ClampedText>
      )}
      {highlights.points.length > 0 && (
        <div className="flex flex-col gap-3 border-0 border-t border-solid border-line pt-4">
          <h3 className="text-[17px]! font-bold!">{highlights.heading}</h3>
          <ul className="m-0 grid list-none grid-cols-2 gap-x-6 gap-y-2.5 p-0 text-[15px] leading-[1.5] max-[799px]:grid-cols-1">
            {highlights.points.map((point) => (
              <li key={point.title} className="flex gap-2.5">
                <TrailIcon name="check" size={18} className="mt-0.5 text-rust" />
                <span>
                  <strong>{point.title}.</strong> <span className="text-muted">{point.text}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </section>
  );
};
