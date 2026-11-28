import { EmailLink, ViberLink, WhatsAppLink } from "@/components/shared/ContactLinks";
import { getSiteSettings } from "@/features/site-settings/services/siteSettingsRepository";
import { SITE_NAME } from "@/lib/site";

import { SECTION_IDS } from "./sectionIds";

/**
 * "Plan your Langtang trek with us" (design: Home, the final band on night, which "Book now" leads to): WhatsApp, Viber
 * and email, and beside them the company's name, office, hours, number and email from Site settings (each left out
 * while blank).
 */
export const PlanBand = async ({ trekName }: { trekName: string }) => {
  const { email, phoneDigits, phoneDisplay, officeAddress, officeHours, legalName } = await getSiteSettings();
  const details = [officeAddress, officeHours, phoneDisplay && `${phoneDisplay} (WhatsApp)`, email].filter(Boolean);

  return (
    <section aria-labelledby="plan-h" id={SECTION_IDS.booking_cta} className="mt-18 bg-night px-0 pt-16 pb-14 text-snow">
      <div className="wrap grid grid-cols-[minmax(0,7fr)_minmax(0,5fr)] items-center gap-12 max-[799px]:grid-cols-1">
        <div>
          <h2 id="plan-h" className="text-[clamp(30px,4vw,40px)]! leading-[1.05]! font-extrabold! text-snow!">
            Plan your Langtang trek with us
          </h2>
          <p className="mt-3.5 max-w-130 text-base leading-[1.65] text-on-night-muted">Tell us your dates and group size for the {trekName}. We reply quickly during Nepal office hours.</p>
          <div className="mt-5.5 flex flex-wrap gap-3">
            <WhatsAppLink phoneDigits={phoneDigits} message={`Hello! I'd like to plan the ${trekName}.`}>
              Chat on WhatsApp
            </WhatsAppLink>
            <ViberLink phoneDigits={phoneDigits}>Message on Viber</ViberLink>
            <EmailLink email={email} subject={`Planning the ${trekName}`}>
              Email us
            </EmailLink>
          </div>
        </div>
        {details.length > 0 && (
          <address className="border-0 border-l border-solid border-night-line pl-8 text-[15px] leading-[1.7] text-on-night-muted not-italic max-[799px]:border-l-0 max-[799px]:pl-0">
            <strong className="block text-snow">{legalName || SITE_NAME}</strong>
            {details.map((line) => (
              <span key={line} className="block">
                {line}
              </span>
            ))}
          </address>
        )}
      </div>
    </section>
  );
};
