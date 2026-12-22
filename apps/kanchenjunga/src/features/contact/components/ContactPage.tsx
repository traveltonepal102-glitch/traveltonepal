import { JsonLd } from "@/components/shared/JsonLd";
import { PageTopDark } from "@/components/shared/PageTopDark";
import { TrailIcon } from "@/components/ui/TrailIcon";
import { getTrekCards } from "@/features/home/services/homeRepository";
import { getSiteSettings } from "@/features/site-settings/services/siteSettingsRepository";
import { routesOf } from "@/lib/routes";

import { CONTACT_WORDS } from "../contactWords";
import { CONTACT_SECTIONS } from "../sections";
import { contactJsonLd } from "../seo";
import { getContactPage } from "../services/contactRepository";
import { ContactFaq } from "./ContactFaq";
import { ContactForm } from "./ContactForm";
import { ContactWays } from "./ContactWays";
import { NextSteps } from "./NextSteps";
import { OfficeHoursCard } from "./OfficeHoursCard";
import { OfficeSection } from "./OfficeSection";
import { OfficeStatus } from "./OfficeStatus";

/**
 * Contact (design: Contact), from Pages › Contact with the details from Site settings: the charcoal top with the office
 * hours, the ways to reach us over its edge, the form beside what happens next and the hours in other places, the office
 * and the questions. A part with nothing in it is left out.
 */
export const ContactPage = async () => {
  const [page, { language, trekCard, otherTreks }] = await Promise.all([getContactPage(), getTrekCards()]);
  const settings = await getSiteSettings(language);
  const words = CONTACT_WORDS[language];
  const trekNames = [...(trekCard ? [trekCard.name] : []), ...otherTreks.map((trek) => trek.name)];
  const hasWays = Boolean(settings.phoneDisplay || settings.email);
  const { replyLanguages } = settings;

  return (
    <main id="main">
      <JsonLd data={contactJsonLd(page, language)} />
      <PageTopDark
        crumbs={[{ label: words.breadcrumb.home, href: routesOf(language).home }, { label: words.breadcrumb.page }]}
        eyebrow={page.top.eyebrow}
        heading={page.top.heading}
        intro={page.top.intro}
        className={hasWays ? "pb-38 md:pb-40" : undefined}
      >
        {settings.officeHours && <OfficeStatus schedule={settings.schedule} hours={settings.officeHours} />}
      </PageTopDark>
      <ContactWays settings={settings} replyTimes={page.replyTimes} />
      <div id={CONTACT_SECTIONS.plan} className="wrap flex flex-col items-start gap-8 py-14 md:py-15 lg:flex-row lg:gap-12">
        <div className="w-full min-w-0 flex-1">
          <ContactForm trekNames={trekNames} />
        </div>
        <div className="flex w-full flex-col gap-5 lg:w-100 lg:flex-none">
          {page.nextSteps.length > 0 && <NextSteps steps={page.nextSteps} />}
          <OfficeHoursCard schedule={settings.schedule} zones={page.timeZones} timeNote={page.timeNote} />
          {replyLanguages.length > 0 && (
            <p className="flex items-center gap-2.5 text-[15px] leading-5.5 text-muted">
              <TrailIcon name="globe" size={20} className="text-rhodo" />
              {words.replyIn(replyLanguages.join(", "))}
            </p>
          )}
        </div>
      </div>
      <OfficeSection settings={settings} directions={page.officeDirections} />
      {page.faqs.length > 0 && <ContactFaq heading={page.faqHeading} faqs={page.faqs} canWhatsApp={Boolean(settings.phoneDisplay)} />}
    </main>
  );
};
