import { getWhatsAppUrl } from "@ttn/config/contact";

import { buttonClass } from "@/components/ui/buttonStyles";
import { WhatsAppLogo } from "@/components/ui/WhatsAppLogo";
import { localWords } from "@/lib/i18n/localWords";

import { SECTION_WORDS } from "../words/sectionWords";

/**
 * "Want to change the itinerary?" (design: under the day-by-day plan): a green box asking to plan the trek
 * differently, with "Customize my trek" on WhatsApp.
 */
export const TrekConsultation = async ({ name }: { name: string }) => {
  const words = (await localWords(SECTION_WORDS)).consultation;
  return (
    <div id="consultation" className="mt-2 flex scroll-mt-18 flex-wrap items-center justify-between gap-3.5 rounded-xl bg-tint px-5 py-4.5">
      <div className="min-w-0 flex-[1_1_320px] [--text-measure:none]">
        {/* A paragraph, not a heading: the page's headings are kept for the trek's own sections. */}
        <p className="m-0 font-bold text-night">{words.title}</p>
        <p className="m-0 text-small text-muted">{words.text}</p>
      </div>
      <a href={getWhatsAppUrl(words.whatsAppMessage(name))} target="_blank" rel="nofollow noopener" className={buttonClass("primary", "small")}>
        <WhatsAppLogo size={16} />
        {words.button}
      </a>
    </div>
  );
};
