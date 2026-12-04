import { EmailLink, ViberLink, WhatsAppLink } from "@/components/shared/ContactLinks";
import { TrailIcon } from "@/components/ui/TrailIcon";
import { getContactPage } from "@/features/contact/services/contactRepository";
import { getSiteSettings } from "@/features/site-settings/services/siteSettingsRepository";
import { localWords } from "@/lib/i18n/localWords";

import { replyTimeText } from "../replyTime";
import { TREK_PAGE_WORDS } from "../words/trekPageWords";
import { SECTION_IDS } from "./sectionIds";

/**
 * "Do you have a specific question?" (a card in the design's language, clay-edged like its trail update): WhatsApp,
 * Viber and email, then what the trekker gets, with the reply time from Pages › Contact. Left out with no way to reach
 * us in Site settings.
 */
export const QuestionsCard = async ({ trekName }: { trekName: string }) => {
  const [{ email, phoneDigits }, { replyTimes }, { questions: words }] = await Promise.all([getSiteSettings(), getContactPage(), localWords(TREK_PAGE_WORDS)]);
  if (!email && !phoneDigits) return null;
  const reply = replyTimeText(replyTimes.whatsApp);
  const promises = [words.advice, words.itinerary, reply && words.quickReply(reply)].filter(Boolean);

  return (
    <section aria-labelledby="ask-h" id={SECTION_IDS.consultation} className="card flex flex-col gap-4 border-[1.5px]! border-rust!">
      <div className="flex flex-col gap-2">
        <h2 id="ask-h" className="text-[clamp(22px,2.4vw,26px)]! leading-[1.2]!">
          {words.heading}
        </h2>
        <p className="text-muted">{words.text}</p>
      </div>
      <div className="flex flex-wrap gap-2.5">
        <WhatsAppLink phoneDigits={phoneDigits} message={words.whatsAppMessage(trekName)} className="min-h-11! px-4.5!">
          {words.whatsApp}
        </WhatsAppLink>
        <ViberLink phoneDigits={phoneDigits} className="min-h-11! px-4.5!">
          {words.viber}
        </ViberLink>
        <EmailLink email={email} subject={words.emailSubject(trekName)} className="min-h-11! px-4.5!">
          {words.email}
        </EmailLink>
      </div>
      <ul className="m-0 flex list-none flex-wrap gap-x-5 gap-y-1.5 p-0 text-sm leading-[1.4] text-muted">
        {promises.map((promise) => (
          <li key={promise} className="inline-flex items-center gap-1.5">
            <TrailIcon name="check" size={15} className="text-rust" />
            {promise}
          </li>
        ))}
      </ul>
    </section>
  );
};
