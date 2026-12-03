import { getEmailUrl, getWhatsAppUrl } from "@ttn/config/contact";

import { outlineButton, whatsAppButton } from "@/components/ui/buttonStyles";
import { TrailIcon } from "@/components/ui/TrailIcon";
import { WhatsAppLogo } from "@/components/ui/WhatsAppLogo";
import { localWords } from "@/lib/i18n/localWords";

import { SECTION_WORDS } from "../words/sectionWords";

/** Ask the team personally about this trek, on WhatsApp or by email (the messages in the page's language). */
export const TrekConsultation = async ({ name }: { name: string }) => {
  const words = (await localWords(SECTION_WORDS)).consultation;
  return (
    <section aria-labelledby="consultation-h" id="consultation" className="flex flex-col gap-4 rounded-[14px] border border-solid border-cream-line bg-cream p-6">
      <div className="flex flex-col gap-1.5">
        {/* A paragraph, not a heading: the page's headings are kept for the trek's own keyword. */}
        <p id="consultation-h" className="font-display text-[22px] leading-7 font-semibold text-ink">
          {words.title}
        </p>
        <p className="text-base leading-6.5">{words.text}</p>
      </div>
      <div className="actions">
        <a href={getWhatsAppUrl(words.whatsAppMessage(name))} rel="nofollow" className={whatsAppButton}>
          <WhatsAppLogo />
          {words.whatsApp}
        </a>
        <a href={getEmailUrl({ subject: words.emailSubject(name) })} rel="nofollow" className={`${outlineButton} bg-snow!`}>
          <TrailIcon name="mail" />
          {words.email}
        </a>
      </div>
      <ul className="flex flex-wrap gap-x-4 gap-y-1.5 border-t border-solid border-cream-line pt-3 text-sm leading-5">
        {words.promises.map((promise) => (
          <li key={promise} className="inline-flex items-center gap-1.5">
            <TrailIcon name="check" size={16} className="text-navy" />
            {promise}
          </li>
        ))}
      </ul>
    </section>
  );
};
