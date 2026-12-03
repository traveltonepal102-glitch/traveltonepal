import { EmailLink, ViberLink, WhatsAppLink } from "@/components/shared/ContactLinks";
import { TrailIcon } from "@/components/ui/TrailIcon";
import { getContactPage } from "@/features/contact/services/contactRepository";
import { getSiteSettings } from "@/features/site-settings/services/siteSettingsRepository";

import { localWords } from "@/lib/i18n/localWords";

import { replyTimeText } from "../replyTime";
import { TREK_PAGE_WORDS } from "../words/trekPageWords";
import { SECTION_IDS } from "./sectionIds";

/**
 * "Do you have a specific question?" (design: Home, the questions card on fur): WhatsApp, Viber and email, then what
 * the trekker gets, with the reply time from Pages › Contact. Left out with no way to reach us in Site settings.
 */
export const QuestionsCard = async ({ trekName }: { trekName: string }) => {
  const [{ email, phoneDigits }, { replyTimes }, { questions: words }] = await Promise.all([getSiteSettings(), getContactPage(), localWords(TREK_PAGE_WORDS)]);
  if (!email && !phoneDigits) return null;
  const reply = replyTimeText(replyTimes.whatsApp);
  const promises = [words.advice, words.itinerary, reply && words.quickReply(`${reply.charAt(0).toLowerCase()}${reply.slice(1)}`)].filter(Boolean);

  return (
    <section aria-labelledby="ask-h" id={SECTION_IDS.consultation} className="card flex flex-col gap-4 border-fur! bg-paper!">
      <div className="flex flex-col gap-2">
        <h2 id="ask-h" className="text-[22px]! leading-[1.2]! font-bold!">
          {words.heading}
        </h2>
        <p className="text-[15px] text-muted">{words.text}</p>
      </div>
      <div className="flex flex-wrap gap-3">
        <WhatsAppLink phoneDigits={phoneDigits} message={words.whatsAppMessage(trekName)}>
          {words.whatsApp}
        </WhatsAppLink>
        <ViberLink phoneDigits={phoneDigits}>{words.viber}</ViberLink>
        <EmailLink email={email} subject={words.emailSubject(trekName)}>
          {words.email}
        </EmailLink>
      </div>
      <ul className="m-0 flex list-none flex-wrap gap-x-5 gap-y-1.5 p-0 text-[13px] leading-[1.4] font-medium text-muted">
        {promises.map((promise) => (
          <li key={promise} className="inline-flex items-center gap-1.5">
            <TrailIcon name="check" size={14} className="text-rust" />
            {promise}
          </li>
        ))}
      </ul>
    </section>
  );
};
