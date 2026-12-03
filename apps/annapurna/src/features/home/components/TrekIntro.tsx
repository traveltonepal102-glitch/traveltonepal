import { RichText } from "@/components/shared/RichText";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { localWords } from "@/lib/i18n/localWords";

import type { HomeTrek } from "../types";
import { SECTION_WORDS } from "../words/sectionWords";

/** "The trek": the introduction written in the trek editor. */
export const TrekIntro = async ({ intro }: { intro: HomeTrek["intro"] }) => {
  const words = (await localWords(SECTION_WORDS)).intro;
  return (
    <section aria-labelledby="intro-h" id="intro" className="flex flex-col gap-3.5">
      <SectionHeading id="intro-h" eyebrow={words.eyebrow} title={intro.heading} />
      <RichText doc={intro.body} className="flex flex-col gap-4 text-lg leading-7.5" />
    </section>
  );
};
