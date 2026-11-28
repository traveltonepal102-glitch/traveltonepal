import { EmailLink, ViberLink, WhatsAppLink } from "@/components/shared/ContactLinks";
import { TrailIcon } from "@/components/ui/TrailIcon";
import { getContactPage } from "@/features/contact/services/contactRepository";
import { getSiteSettings } from "@/features/site-settings/services/siteSettingsRepository";

import { replyTimeText } from "../replyTime";
import { SECTION_IDS } from "./sectionIds";

/**
 * "Do you have a specific question?" (design: Home, the questions card on fur): WhatsApp, Viber and email, then what
 * the trekker gets, with the reply time from Pages › Contact. Left out with no way to reach us in Site settings.
 */
export const QuestionsCard = async ({ trekName }: { trekName: string }) => {
  const [{ email, phoneDigits }, { replyTimes }] = await Promise.all([getSiteSettings(), getContactPage()]);
  if (!email && !phoneDigits) return null;
  const reply = replyTimeText(replyTimes.whatsApp);
  const promises = ["Prompt 1-to-1 local advice", "Free itinerary discussion", reply && `Quick reply: ${reply.charAt(0).toLowerCase()}${reply.slice(1)}`].filter(Boolean);

  return (
    <section aria-labelledby="ask-h" id={SECTION_IDS.consultation} className="card flex flex-col gap-4 border-fur! bg-paper!">
      <div className="flex flex-col gap-2">
        <h2 id="ask-h" className="text-[22px]! leading-[1.2]! font-bold!">
          Do you have a specific question you want to ask us personally?
        </h2>
        <p className="text-[15px] text-muted">Message us on WhatsApp or send an email. Either I or my team will answer your questions and make sure all your doubts are cleared.</p>
      </div>
      <div className="flex flex-wrap gap-3">
        <WhatsAppLink phoneDigits={phoneDigits} message={`Hello! I have a question about the ${trekName}.`}>
          Chat on WhatsApp
        </WhatsAppLink>
        <ViberLink phoneDigits={phoneDigits}>Message on Viber</ViberLink>
        <EmailLink email={email} subject={`A question about the ${trekName}`}>
          Email us directly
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
