import { getWhatsAppUrl } from "@ttn/config/contact";
import { toSlugText } from "@ttn/config/slugText";

import { RichText } from "@/components/shared/RichText";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { primaryButton } from "@/components/ui/buttonStyles";
import { TrailIcon } from "@/components/ui/TrailIcon";
import { WhatsAppLogo } from "@/components/ui/WhatsAppLogo";
import { localWords } from "@/lib/i18n/localWords";

import type { HomeTrek } from "../types";
import { TREK_PAGE_WORDS } from "../words/trekPageWords";
import { FaqExpandAll } from "./FaqExpandAll";
import { FaqGroupCard } from "./FaqGroupCard";

/** "Trek Basics" → "faq-trek-basics", "Ausrüstung" → "faq-ausruestung" */
const groupAnchor = (title: string) => `faq-${toSlugText(title)}`;

const QUESTIONS_ID = "faq-questions";

/**
 * The trek's questions (design: Main, "FAQ"): "Expand all" beside the heading; the topics as a list that stays in view on
 * a wide screen (a row that scrolls sideways on a phone) with a way to ask under it, and a card of questions per topic.
 */
export const TrekFaq = async ({ faq, trekName }: { faq: HomeTrek["faq"]; trekName: string }) => {
  const hasTopicList = faq.groups.length > 1;
  const words = (await localWords(TREK_PAGE_WORDS)).faq;
  const ask = (
    <a href={getWhatsAppUrl(words.whatsAppMessage(trekName))} target="_blank" rel="nofollow noopener" className={`${primaryButton} w-full`}>
      <WhatsAppLogo />
      {words.ask}
    </a>
  );
  const askBox = (className: string) => (
    <div className={`flex flex-col gap-1.5 rounded-lg bg-charcoal p-5 ${className}`}>
      <strong className="text-lg leading-6 font-bold text-white">{words.stillWondering}</strong>
      <p className="m-0 mb-2 text-[15px] leading-5.5 text-on-charcoal-label">{words.askText}</p>
      {ask}
    </div>
  );

  return (
    <section aria-labelledby="faq-h" id="faq" className="flex flex-col gap-7">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <div className="max-w-215 min-w-0">
          <SectionHeading id="faq-h" eyebrow={words.eyebrow} title={faq.heading} />
        </div>
        <FaqExpandAll rootId={QUESTIONS_ID} />
      </div>
      {/* grid-cols-1 (minmax(0, 1fr)) keeps the sideways topic row from widening the column on a phone. */}
      <div className={`grid grid-cols-1 items-start gap-6 ${hasTopicList ? "lg:grid-cols-[260px_minmax(0,1fr)]" : ""}`}>
        {hasTopicList && (
          <div className="flex min-w-0 flex-col gap-4 lg:sticky lg:top-24">
            <nav aria-label={words.topics}>
              <ul className="m-0 flex list-none gap-1 overflow-x-auto rounded-lg bg-snow p-3 lg:flex-col">
                {faq.groups.map((group) => (
                  <li key={group.title} className="flex-none">
                    <a href={`#${groupAnchor(group.title)}`} className="flex min-h-11 items-center gap-2.5 rounded-brand px-3 py-2 text-[15px] leading-5 font-semibold whitespace-nowrap text-charcoal no-underline hover:bg-white hover:text-rhodo lg:whitespace-normal">
                      <TrailIcon name={group.icon} size={20} className="text-rhodo" />
                      <span className="flex-1">{group.title}</span>
                      <span className="text-[13px] font-normal text-muted">{group.items.length}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
            {askBox("max-lg:hidden")}
          </div>
        )}
        <div id={QUESTIONS_ID} className="grid min-w-0 grid-cols-1 items-start gap-3 xl:grid-cols-2">
          {faq.groups.map((group, index) => (
            <FaqGroupCard
              key={group.title}
              group={group}
              id={groupAnchor(group.title)}
              isFirstOpen={index === 0}
              answers={group.items.map((item) => (
                <RichText key={item.question} doc={item.body} className="flex flex-col gap-2.5" headingLevel={4} />
              ))}
            />
          ))}
          {/* On a phone and tablet the way to ask follows the questions. */}
          {askBox(hasTopicList ? "lg:hidden" : "")}
        </div>
      </div>
    </section>
  );
};
