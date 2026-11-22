import { InnerPageBanner } from "@/components/shared/InnerPageBanner";
import { JsonLd } from "@/components/shared/JsonLd";
import { getHomeData } from "@/features/home/services/homeRepository";

import { CONTACT_SECTIONS } from "../sections";
import { contactJsonLd } from "../seo";
import { getContactPage } from "../services/contactRepository";
import { ContactForm } from "./ContactForm";
import { ContactHelp } from "./ContactHelp";
import { FindUs } from "./FindUs";
import { NextSteps } from "./NextSteps";
import { OfficeCard } from "./OfficeCard";
import { OfficeHoursCard } from "./OfficeHoursCard";

/**
 * Contact, from Pages › Contact (details from Site settings; design: V2Contact): the banner, the form beside the ways to
 * reach us, the office hours and the office (staying in view), what happens next, then the map beside the questions.
 * A part with nothing in it is left out.
 */
export const ContactPage = async () => {
  const [page, { trekCard, otherTreks }] = await Promise.all([getContactPage(), getHomeData()]);
  const trekNames = [...(trekCard ? [trekCard.name] : []), ...otherTreks.map((trek) => trek.name)];
  const { top } = page;

  return (
    <main id="main">
      <JsonLd data={contactJsonLd(page)} />
      <InnerPageBanner crumbs={[{ label: "Contact" }]} label={top.eyebrow} labelTone="online" title={top.heading} intro={top.intro} />
      <div id={CONTACT_SECTIONS.plan} className="wrap grid items-start gap-8 pt-7 pb-12 lg:grid-cols-[minmax(0,1fr)_380px]">
        <ContactForm trekNames={trekNames} />
        <aside aria-label="Other ways to reach us" className="flex flex-col gap-3.5 lg:sticky lg:top-4">
          <ContactHelp replyTimes={page.replyTimes} />
          <OfficeHoursCard timeZones={page.timeZones} timeNote={page.timeNote} />
          <OfficeCard directions={page.officeDirections} />
        </aside>
      </div>
      {page.nextSteps.length > 0 && <NextSteps steps={page.nextSteps} />}
      <FindUs faqs={page.faqs} faqHeading={page.faqHeading} />
    </main>
  );
};
