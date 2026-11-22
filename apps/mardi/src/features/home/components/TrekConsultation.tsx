import { getWhatsAppUrl } from "@ttn/config/contact";

import { buttonClass } from "@/components/ui/buttonStyles";
import { WhatsAppLogo } from "@/components/ui/WhatsAppLogo";

/**
 * "Want to change the itinerary?" (design: under the day-by-day plan): a green box asking to plan the trek
 * differently, with "Customize my trek" on WhatsApp.
 */
export const TrekConsultation = ({ name }: { name: string }) => (
  <div id="consultation" className="mt-2 flex scroll-mt-18 flex-wrap items-center justify-between gap-3.5 rounded-xl bg-tint px-5 py-4.5">
    <div className="min-w-0 flex-[1_1_320px] [--text-measure:none]">
      {/* A paragraph, not a heading: the page's headings are kept for the trek's own sections. */}
      <p className="m-0 font-bold text-night">Want to change the itinerary?</p>
      <p className="m-0 text-small text-muted">Every trek is private: add a rest day, slow the pace or join another trek. We plan it with you.</p>
    </div>
    <a href={getWhatsAppUrl(`Hello! I would like to change the itinerary of the ${name}.`)} target="_blank" rel="nofollow noopener" className={buttonClass("primary", "small")}>
      <WhatsAppLogo size={16} />
      Customize my trek
    </a>
  </div>
);
