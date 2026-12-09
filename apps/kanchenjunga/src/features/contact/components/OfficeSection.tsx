import { OfficeMap } from "@/components/shared/OfficeMap";
import { TrailIcon } from "@/components/ui/TrailIcon";
import { getReviewSettings } from "@/features/home/services/reviewSettingsRepository";
import type { SiteSettings } from "@/features/site-settings/types";
import { localWords } from "@/lib/i18n/localWords";
import { ROUTES } from "@/lib/routes";
import { SITE_NAME } from "@/lib/site";

import { CONTACT_WORDS } from "../contactWords";
import { CONTACT_SECTIONS } from "../sections";

const BUTTON = "inline-flex min-h-12 items-center justify-center gap-2.5 self-start rounded-brand bg-white px-6 font-semibold text-rhodo no-underline hover:bg-rhodo-tint hover:text-rhodo-deep";

type OfficeSectionProps = {
  settings: Pick<SiteSettings, "officeAddress" | "officeHours" | "officeMap" | "googleWriteUrl" | "googleProfileUrl">;
  /** "How to find us", typed in Pages › Contact; "" for the page's own words. */
  directions: string;
};

/**
 * The office (design: Contact, "Come and see us"): a charcoal card with the address and hours beside the Google map, and
 * the invitation to review the company only when it has its own review page (admin › Reviews; reviews are shared since
 * 2026-12-09, so they may be another business's). Left out without an address.
 */
export const OfficeSection = async ({ settings, directions }: OfficeSectionProps) => {
  const { officeAddress, officeHours, officeMap, googleWriteUrl, googleProfileUrl } = settings;
  if (!officeAddress) return null;
  const [{ profile }, allWords] = await Promise.all([getReviewSettings(), localWords(CONTACT_WORDS)]);
  const words = allWords.office;
  const canReview = Boolean(profile && (googleWriteUrl || googleProfileUrl));

  return (
    <section id={CONTACT_SECTIONS.office} aria-labelledby="contact-office-h" className="bg-snow py-14 md:py-15">
      <div className="wrap flex flex-col gap-6 lg:flex-row lg:items-stretch">
        <div className="flex flex-col gap-3.5 rounded-lg bg-charcoal p-7 text-white md:p-9 lg:w-105 lg:flex-none">
          <span className="eyebrow eyebrow-peak text-white">{words.eyebrow}</span>
          <h2 id="contact-office-h" className="text-[28px]! leading-9! text-white! md:text-[32px]! md:leading-10!">
            {words.heading}
          </h2>
          <p className="flex items-start gap-2.5 text-[17px] leading-6.5">
            <TrailIcon name="pin" size={22} className="mt-0.5" />
            {officeAddress}
          </p>
          {officeHours && (
            <p className="flex items-start gap-2.5 text-[17px] leading-6.5">
              <TrailIcon name="clock" size={22} className="mt-0.5" />
              {officeHours}
            </p>
          )}
          <p className="text-[15px] leading-6 text-on-charcoal-label">{directions || words.visit}</p>
          {canReview && (
            <p className="text-[15px] leading-6 text-on-charcoal-label">
              {words.reviewLead}{" "}
              <a href={ROUTES.review} target="_blank" rel="nofollow noopener noreferrer" className="font-semibold text-white underline underline-offset-2 hover:text-white">
                {words.review}
              </a>
            </p>
          )}
          {officeMap.url && (
            <a href={officeMap.url} target="_blank" rel="noopener noreferrer" className={`${BUTTON} mt-auto`}>
              <TrailIcon name="route" size={20} />
              {words.directions}
            </a>
          )}
        </div>
        <div className="min-w-0 flex-1">
          <OfficeMap embedUrl={officeMap.embedUrl} label={words.map(SITE_NAME)} />
        </div>
      </div>
    </section>
  );
};
