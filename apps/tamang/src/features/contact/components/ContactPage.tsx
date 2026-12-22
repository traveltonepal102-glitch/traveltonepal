import { Suspense } from "react";

import { JsonLd } from "@/components/shared/JsonLd";
import { PlanBand } from "@/features/home/components/PlanBand";
import { getTrekCards } from "@/features/home/services/homeRepository";
import { getSiteSettings } from "@/features/site-settings/services/siteSettingsRepository";
import { currentLanguage } from "@/lib/i18n/currentLanguage";

import { CONTACT_FORM_WORDS } from "../contactFormWords";
import { CONTACT_SECTIONS } from "../sections";
import { contactJsonLd } from "../seo";
import { getContactPage } from "../services/contactRepository";
import { ContactAside } from "./ContactAside";
import { ContactForm } from "./ContactForm";
import { ContactWays } from "./ContactWays";
import { EnquiryContactForm } from "./EnquiryContactForm";
import { OfficeSection } from "./OfficeSection";

/**
 * Contact (design: canvas "Tamang Heritage Trail Website", Contact), from Pages › Contact with the details from Site
 * settings: the charcoal top and slab band, the ways to reach us, the enquiry form beside our office and the time
 * difference, then the office map beside the questions. Then the plan band. A part with nothing in
 * it is left out.
 */
export const ContactPage = async () => {
  const [page, { trekCard, otherTreks }, { phoneDigits }, language] = await Promise.all([getContactPage(), getTrekCards(), getSiteSettings(), currentLanguage()]);
  // The website's own treks, then the other topics (design: Contact, "I am interested in").
  const topics = [...[...(trekCard ? [trekCard] : []), ...otherTreks].map((trek) => trek.name), ...CONTACT_FORM_WORDS[language].otherTopics];
  const form = { topics, replyTimes: page.replyTimes, hasWhatsApp: Boolean(phoneDigits) };

  return (
    <>
      <main id="main">
        <JsonLd data={contactJsonLd(page, language)} />
        <section aria-labelledby="contact-h" className="bg-night text-on-night">
          <div className="wrap flex flex-col gap-4 pt-[clamp(40px,6vw,72px)] pb-[clamp(36px,5vw,56px)]">
            {page.top.eyebrow && <p className="eyebrow text-rose">{page.top.eyebrow}</p>}
            <h1 id="contact-h" className="max-w-215 text-[clamp(36px,5vw,56px)] leading-[1.06]">
              {page.top.heading}
            </h1>
            {page.top.intro && <p className="max-w-155 text-lead text-on-night-muted">{page.top.intro}</p>}
          </div>
          <div aria-hidden="true" className="slab h-10" />
        </section>
        <div className="wrap flex flex-col gap-8 pt-10 pb-20">
          <ContactWays replyTimes={page.replyTimes} />
          <div className="flex flex-wrap items-start gap-8">
            <div id={CONTACT_SECTIONS.enquiry} className="card min-w-0 flex-[999_1_560px] scroll-mt-5">
              <Suspense fallback={<ContactForm {...form} />}>
                <EnquiryContactForm {...form} />
              </Suspense>
            </div>
            <ContactAside page={page} />
          </div>
          <OfficeSection page={page} />
        </div>
      </main>
      <PlanBand />
    </>
  );
};
