import type { SiteImageSource } from "@ttn/site-data/images";

import { ClampedText } from "@/components/shared/ClampedText";
import { RichText } from "@/components/shared/RichText";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { SiteImage } from "@/components/ui/SiteImage";
import { TrailIcon } from "@/components/ui/TrailIcon";
import { localWords } from "@/lib/i18n/localWords";

import type { HomeTrek } from "../types";
import { SECTION_WORDS } from "../words/sectionWords";

type TrekIntroProps = {
  intro: HomeTrek["intro"];
  /** The photo chosen in the trek editor, else one of the trek's photos: tall beside the text. */
  photo?: SiteImageSource;
};

/**
 * The trek's overview (design: Main, "overview with read more"): the introduction from the trek editor beside one tall
 * photo, its caption as a small place label on it. The text is folded after eight lines (fifteen beside the photo, so it
 * fills the photo's height); all of it is in the page for search engines.
 */
export const TrekIntro = async ({ intro, photo }: TrekIntroProps) => {
  const { eyebrow } = (await localWords(SECTION_WORDS)).intro;
  return (
    <section aria-labelledby="intro-h" id="intro" className="flex flex-wrap items-start gap-x-14 gap-y-7">
      <div className="flex min-w-0 flex-[1_1_480px] flex-col gap-5">
        <SectionHeading id="intro-h" eyebrow={eyebrow} title={intro.heading} />
        <ClampedText lines={6} className="text-[17px] leading-7 text-text [--text-measure:none] lg:[--clamp-lines:11]">
          <RichText doc={intro.body} className="flex flex-col gap-4" />
        </ClampedText>
      </div>
      {photo && (
        <figure className="relative m-0 aspect-[5/4] min-w-0 flex-[0_1_460px] overflow-hidden rounded-lg bg-snow max-md:aspect-[16/10] max-md:flex-auto">
          <SiteImage image={photo} sizes="(min-width: 1024px) 460px, 100vw" className="object-cover" />
          {photo.caption && (
            <figcaption className="absolute top-5 left-5 flex max-w-[calc(100%-40px)] items-center gap-2 rounded bg-white px-3 py-2 text-[13px] leading-4.5 font-semibold text-charcoal">
              <TrailIcon name="pin" size={16} className="text-rhodo" />
              <span className="line-clamp-2">{photo.caption}</span>
            </figcaption>
          )}
        </figure>
      )}
    </section>
  );
};
