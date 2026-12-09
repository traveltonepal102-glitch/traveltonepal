import { officeHoursAbroad } from "@ttn/site-data/officeHours";

import { OfficeMap } from "@/components/shared/OfficeMap";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { getReviewSettings } from "@/features/home/services/reviewSettingsRepository";
import { getSiteSettings } from "@/features/site-settings/services/siteSettingsRepository";
import { currentLanguage } from "@/lib/i18n/currentLanguage";
import { ROUTES } from "@/lib/routes";
import { SITE_NAME } from "@/lib/site";

import { CONTACT_WORDS } from "../contactWords";
import { CONTACT_SECTIONS } from "../sections";
import type { ContactPageContent } from "../types";

type OfficeSectionProps = { page: Pick<ContactPageContent, "officeDirections" | "timeZones" | "timeNote"> };

/** Where we are, and our hours in the visitor's own time (the places picked in Pages › Contact). */
export const OfficeSection = async ({ page }: OfficeSectionProps) => {
  const language = await currentLanguage();
  const [{ officeAddress, officeMap, schedule, googleWriteUrl }, reviewSettings] = await Promise.all([getSiteSettings(language), getReviewSettings()]);
  // Asks for a review only on the website's own review page (admin › Reviews), never another business's.
  const canReview = Boolean(googleWriteUrl && reviewSettings.profile);
  const { office: words } = CONTACT_WORDS[language];
  const times = officeHoursAbroad(schedule, page.timeZones);

  return (
    <section id={CONTACT_SECTIONS.office} aria-labelledby="contact-office-h" className="bg-cream py-10 md:py-12">
      <div className="wrap flex flex-col gap-8">
        <SectionHeading id="contact-office-h" title={words.heading}>
          {officeAddress && <p>{[officeAddress, page.officeDirections].filter(Boolean).join(". ")}</p>}
        </SectionHeading>
        <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,1.55fr)_minmax(0,1fr)]">
          <OfficeMap mapsUrl={officeMap.url} embedUrl={officeMap.embedUrl} label={words.map(SITE_NAME)} />
          <div className="flex flex-col gap-4">
            {times.length > 0 && (
              <div className="flex flex-col gap-3 rounded-2xl border border-solid border-line bg-snow p-6">
                <h3 className="text-xl! leading-6.5!">{words.hoursHeading}</h3>
                <p className="text-[15px] leading-5.75">{words.nepalTime}</p>
                <table className="w-full border-collapse text-[15px] leading-5.5">
                  <thead>
                    <tr className="text-left">
                      <th scope="col" className="py-2 pr-3 font-semibold text-muted">
                        {words.city}
                      </th>
                      <th scope="col" className="py-2 pr-3 font-semibold text-muted">
                        {words.summer}
                      </th>
                      <th scope="col" className="py-2 font-semibold text-muted">
                        {words.winter}
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {times.map((time) => (
                      <tr key={time.place} className="border-0 border-t border-solid border-line">
                        <th scope="row" className="py-2 pr-3 text-left font-semibold text-ink">
                          {time.place}
                        </th>
                        <td className="py-2 pr-3 whitespace-nowrap">{time.summer}</td>
                        <td className="py-2 whitespace-nowrap">{time.winter}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                <p className="text-sm leading-5 text-muted">{page.timeNote || words.timeNote}</p>
              </div>
            )}
            {canReview && (
              <p className="text-[15px] leading-5.75">
                {words.reviewLead}{" "}
                <a href={ROUTES.review} target="_blank" rel="nofollow noopener noreferrer" className="font-semibold underline underline-offset-2">
                  {words.review}
                </a>
              </p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
