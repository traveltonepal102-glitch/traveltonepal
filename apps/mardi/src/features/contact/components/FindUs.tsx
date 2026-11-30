import type { ContactFaqItem } from "@ttn/site-data/contactContent";

import { FaqRows } from "@/components/shared/FaqRows";
import { OfficeMap } from "@/components/shared/OfficeMap";
import { getSiteSettings } from "@/features/site-settings/services/siteSettingsRepository";
import { localWords } from "@/lib/i18n/localWords";
import { SITE_NAME } from "@/lib/site";

import { CONTACT_WORDS } from "../contactWords";
import { CONTACT_SECTIONS } from "../sections";

type FindUsProps = { faqs: readonly ContactFaqItem[]; faqHeading: string };

/**
 * "Find us" (the office map behind consent, from Site settings) beside "Before you get in touch" (the questions from
 * Pages › Contact). Either one alone takes the width; with neither, nothing is shown.
 */
export const FindUs = async ({ faqs, faqHeading }: FindUsProps) => {
  const { officeMap } = await getSiteSettings();
  const hasMap = Boolean(officeMap.embedUrl);
  if (!hasMap && faqs.length === 0) return null;
  const words = await localWords(CONTACT_WORDS);

  return (
    <div className={`wrap grid items-start gap-8 py-11 ${hasMap && faqs.length > 0 ? "lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)]" : ""}`}>
      {hasMap && (
        <section aria-labelledby="contact-map-h">
          <h2 id="contact-map-h" className="section-heading">
            {words.map.heading}
          </h2>
          <div className="mt-3.5">
            <OfficeMap embedUrl={officeMap.embedUrl} label={words.map.label(SITE_NAME)} />
          </div>
        </section>
      )}
      {faqs.length > 0 && (
        <section id={CONTACT_SECTIONS.faq} aria-labelledby="contact-faq-h">
          <h2 id="contact-faq-h" className="section-heading">
            {faqHeading || words.faqHeading}
          </h2>
          <div className="mt-3.5">
            <FaqRows items={faqs.map((faq) => ({ question: faq.question, body: faq.answer }))} />
          </div>
        </section>
      )}
    </div>
  );
};
