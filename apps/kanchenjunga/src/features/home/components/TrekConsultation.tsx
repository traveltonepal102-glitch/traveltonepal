import { getEmailUrl, getWhatsAppUrl } from "@ttn/config/contact";

import { TrailIcon } from "@/components/ui/TrailIcon";
import { WhatsAppLogo } from "@/components/ui/WhatsAppLogo";
import { localWords } from "@/lib/i18n/localWords";

import { outlineOnRedButton, whiteOnRedButton } from "../onRedButtons";
import { SECTION_WORDS } from "../words/sectionWords";

/**
 * Ask the team personally about this trek, on WhatsApp or by email: on the red band, in the plan band's look (white words,
 * a white button and a white outline), the words beside the buttons on wide screens.
 */
export const TrekConsultation = async ({ name }: { name: string }) => {
  const words = (await localWords(SECTION_WORDS)).consultation;
  return (
    <section aria-labelledby="consultation-h" id="consultation" className="flex flex-col gap-5 text-white">
      <div className="flex flex-wrap items-center justify-between gap-x-10 gap-y-5">
        <div className="flex min-w-0 flex-[1_1_480px] flex-col gap-1.5">
          {/* A paragraph, not a heading: the page's headings are kept for the trek's own keyword. */}
          <p id="consultation-h" className="m-0 text-[26px] leading-8 font-bold">
            {words.title}
          </p>
          <p className="m-0 text-base leading-6.5 text-on-rhodo-muted">{words.text}</p>
        </div>
        <div className="actions">
          <a href={getWhatsAppUrl(words.whatsAppMessage(name))} target="_blank" rel="nofollow noopener" className={whiteOnRedButton}>
            <WhatsAppLogo />
            {words.whatsApp}
          </a>
          <a href={getEmailUrl({ subject: words.emailSubject(name) })} rel="nofollow" className={outlineOnRedButton}>
            <TrailIcon name="mail" />
            {words.email}
          </a>
        </div>
      </div>
      <ul className="m-0 flex list-none flex-wrap gap-x-5 gap-y-1.5 border-0 border-t border-solid border-white/25 p-0 pt-4 text-sm leading-5 font-semibold text-on-rhodo-muted">
        {words.promises.map((promise) => (
          <li key={promise} className="inline-flex items-center gap-1.5">
            <TrailIcon name="check" size={16} />
            {promise}
          </li>
        ))}
      </ul>
    </section>
  );
};
