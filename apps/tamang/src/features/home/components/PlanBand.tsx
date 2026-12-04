import Link from "next/link";

import { WhatsAppLink } from "@/components/shared/ContactLinks";
import { creamButton } from "@/components/ui/buttonStyles";
import { getSiteSettings } from "@/features/site-settings/services/siteSettingsRepository";
import { localWords } from "@/lib/i18n/localWords";
import { localRoutes } from "@/lib/i18n/currentLanguage";
import { defineWords } from "@/lib/i18n/words";

import { SECTION_IDS } from "./sectionIds";

const PLAN_WORDS = defineWords({
  en: {
    eyebrow: "Plan your trip",
    heading: "Tell us your dates. We plan the rest with you.",
    text: "Write to us on WhatsApp, Viber or email. We answer every question in plain words, with a clear price.",
    whatsApp: "WhatsApp us",
    whatsAppMessage: (trekName?: string) => (trekName ? `Hello! I'd like to plan the ${trekName}.` : "Hello! I'd like to plan a trek with you."),
    enquiry: "Send an enquiry",
  },
  de: {
    eyebrow: "Ihre Reise planen",
    heading: "Nennen Sie uns Ihre Reisedaten. Den Rest planen wir gemeinsam mit Ihnen.",
    text: "Schreiben Sie uns auf WhatsApp, Viber oder per E-Mail. Wir beantworten jede Frage verständlich und mit einem klaren Preis.",
    whatsApp: "Auf WhatsApp schreiben",
    whatsAppMessage: (trekName?: string) => (trekName ? `Hallo! Ich möchte den ${trekName} planen.` : "Hallo! Ich möchte mit Ihnen einen Trek planen."),
    enquiry: "Anfrage senden",
  },
});

/**
 * "Plan your trip" (design: the final band on every board, which "Book now" leads to): a charcoal box on the slab
 * ground with WhatsApp (when a number is in Site settings) and the Contact page's enquiry.
 */
export const PlanBand = async ({ trekName }: { trekName?: string }) => {
  const [{ phoneDigits }, words, routes] = await Promise.all([getSiteSettings(), localWords(PLAN_WORDS), localRoutes()]);

  return (
    <section aria-labelledby="plan-h" id={SECTION_IDS.booking_cta} className="slab text-on-night print:hidden">
      <div className="wrap py-4.5">
        <div className="flex flex-wrap items-center justify-between gap-7 rounded-md bg-night p-[clamp(28px,5vw,56px)]">
          <div className="flex max-w-155 flex-col gap-3">
            <span className="eyebrow text-rose!">{words.eyebrow}</span>
            <h2 id="plan-h" className="text-[clamp(28px,3.6vw,42px)]! leading-[1.1]! text-on-night">
              {words.heading}
            </h2>
            <p className="m-0 text-on-night-muted">{words.text}</p>
          </div>
          <div className="flex flex-wrap gap-2.5">
            <WhatsAppLink phoneDigits={phoneDigits} message={words.whatsAppMessage(trekName)}>
              {words.whatsApp}
            </WhatsAppLink>
            <Link href={routes.contact} className={creamButton}>
              {words.enquiry}
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};
