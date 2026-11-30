import { FaqList } from "@/components/shared/FaqList";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { localWords } from "@/lib/i18n/localWords";

import type { HomeTrek } from "../types";
import { TREK_PAGE_WORDS } from "../words/trekPageWords";

/** The trek's questions. */
export const TrekFaq = async ({ faq }: { faq: HomeTrek["faq"] }) => {
  const words = (await localWords(TREK_PAGE_WORDS)).faq;
  return (
    <section aria-labelledby="faq-h" id="faq" className="flex flex-col gap-5">
      <SectionHeading id="faq-h" eyebrow={words.eyebrow} title={faq.heading} />
      <FaqList items={faq.items} />
    </section>
  );
};
