import { getWhatsAppUrl } from "@ttn/config/contact";
import type { ContactFaqItem } from "@ttn/site-data/contactContent";

import { FaqList } from "@/components/shared/FaqList";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { whatsAppPill } from "@/components/ui/buttonStyles";
import { WhatsAppLogo } from "@/components/ui/WhatsAppLogo";
import { localWords } from "@/lib/i18n/localWords";

import { CONTACT_WORDS } from "../contactWords";
import { CONTACT_SECTIONS } from "../sections";

type ContactFaqProps = { heading: string; faqs: readonly ContactFaqItem[]; canWhatsApp: boolean };

/** The questions from Pages › Contact, beside their heading and a way to ask on WhatsApp (with a number in Site settings). */
export const ContactFaq = async ({ heading, faqs, canWhatsApp }: ContactFaqProps) => {
  const words = (await localWords(CONTACT_WORDS)).faq;
  return (
    <section id={CONTACT_SECTIONS.faq} aria-labelledby="contact-faq-h" className="wrap flex flex-col gap-8 py-14 md:py-16 lg:flex-row lg:gap-16">
      <div className="flex flex-col items-start gap-6 lg:w-95 lg:flex-none">
        <SectionHeading id="contact-faq-h" eyebrow={words.eyebrow} title={heading || words.heading} />
        {canWhatsApp && (
          <a href={getWhatsAppUrl(words.askMessage)} target="_blank" rel="nofollow noopener" className={`${whatsAppPill} min-h-12!`}>
            <WhatsAppLogo />
            {words.ask}
          </a>
        )}
      </div>
      <div className="min-w-0 flex-1">
        <FaqList items={faqs.map((faq) => ({ question: faq.question, body: faq.answer }))} />
      </div>
    </section>
  );
};
