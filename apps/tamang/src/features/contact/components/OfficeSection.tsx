import { OfficeMap } from "@/components/shared/OfficeMap";
import { RichText } from "@/components/shared/RichText";
import { getSiteSettings } from "@/features/site-settings/services/siteSettingsRepository";
import { localWords } from "@/lib/i18n/localWords";
import { SITE_NAME } from "@/lib/site";

import { CONTACT_WORDS } from "../contactWords";
import { CONTACT_SECTIONS } from "../sections";
import type { ContactPageContent } from "../types";

type OfficeSectionProps = { page: Pick<ContactPageContent, "faqs" | "faqHeading" | "officeDirections"> };

/**
 * The office map beside "Before you write" (not drawn in the design, kept in its look): the map loads with the page
 * unless the visitor turned "External media" off (OfficeMap), the questions are Pages › Contact's. Each side is left out
 * while empty, and the section with neither.
 */
export const OfficeSection = async ({ page }: OfficeSectionProps) => {
  const [{ officeMap, officeAddress }, { officeSection: words }] = await Promise.all([getSiteSettings(), localWords(CONTACT_WORDS)]);
  const hasMap = Boolean(officeMap.url || officeMap.embedUrl);
  if (!hasMap && page.faqs.length === 0) return null;

  return (
    <section id={CONTACT_SECTIONS.office} aria-label={words.label} className="flex scroll-mt-5 flex-wrap items-start gap-8">
      {hasMap && (
        <div className="flex min-w-0 flex-[1_1_460px] flex-col gap-2">
          <OfficeMap mapsUrl={officeMap.url} embedUrl={officeMap.embedUrl} label={words.map(SITE_NAME)} />
          {(officeAddress || page.officeDirections) && <p className="text-sm text-muted">{[officeAddress, page.officeDirections].filter(Boolean).join(". ")}</p>}
        </div>
      )}
      {page.faqs.length > 0 && (
        <div id={CONTACT_SECTIONS.faq} className="flex min-w-0 flex-[1_1_460px] flex-col gap-3">
          <h2 id="contact-faq-h" className="text-[clamp(26px,3vw,34px)] leading-[1.15]">
            {page.faqHeading || words.faqHeading}
          </h2>
          <div className="flex flex-col border-0 border-t border-solid border-ink">
            {page.faqs.map((faq) => (
              <details key={faq.question} className="group border-0 border-b border-solid border-line">
                <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 font-display text-lg font-semibold [&::-webkit-details-marker]:hidden">
                  {faq.question}
                  <span aria-hidden="true" className="flex size-7 flex-none items-center justify-center rounded-sm border-[1.5px] border-solid border-rust text-lg leading-none text-rust transition-transform group-open:rotate-45">
                    +
                  </span>
                </summary>
                <RichText doc={faq.answer} className="flex flex-col gap-2.5 pb-4 text-muted" />
              </details>
            ))}
          </div>
        </div>
      )}
    </section>
  );
};
