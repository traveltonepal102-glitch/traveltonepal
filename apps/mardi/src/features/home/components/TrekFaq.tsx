import { toSlugText } from "@ttn/config/slugText";

import type { HomeTrek } from "../types";
import { SECTION } from "./contentStyles";
import { FaqGroupCard } from "./FaqGroupCard";

/** "Trek Basics" → "faq-trek-basics", "Höhe und Gesundheit" → "faq-hoehe-und-gesundheit" */
const groupAnchor = (title: string) => `faq-${toSlugText(title)}`;

/**
 * The trek's questions (design: FAQ): the editor's heading, then every question as a bordered accordion, the first
 * open; with more than one topic of the trek editor's FAQ groups, each topic's title as a small label over its own.
 * The FAQPage structured data is written from `faq.items` elsewhere.
 */
export const TrekFaq = ({ faq }: { faq: HomeTrek["faq"]; trekName?: string }) => {
  const groups = faq.groups.filter((group) => group.items.length > 0);
  if (groups.length === 0) return null;

  return (
    <section aria-labelledby="faq-h" id="faq" className={`${SECTION} pb-2`}>
      <h2 id="faq-h" className="section-heading">
        {faq.heading}
      </h2>
      {groups.map((group, index) => (
        <FaqGroupCard key={group.title} group={group} id={groupAnchor(group.title)} hasTitle={groups.length > 1} isFirstOpen={index === 0} />
      ))}
    </section>
  );
};
