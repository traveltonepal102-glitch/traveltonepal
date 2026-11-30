import { getEmailUrl, getWhatsAppUrl } from "@ttn/config/contact";

import { outlineOnDarkButton, whatsAppButton } from "@/components/ui/buttonStyles";
import { TrailIcon } from "@/components/ui/TrailIcon";
import { WhatsAppLogo } from "@/components/ui/WhatsAppLogo";
import { localWords } from "@/lib/i18n/localWords";

import { TREK_PAGE_WORDS } from "../words/trekPageWords";

/** The last call to book, as wide as the page, on deep maroon: WhatsApp or email (both open something). */
export const BookingBand = async ({ name, shortName }: { name: string; shortName: string }) => {
  const words = (await localWords(TREK_PAGE_WORDS)).band;
  return (
    <section aria-labelledby="booking-band-h" id="booking_cta" className="bg-maroon-deep text-snow">
      <div className="wrap flex flex-wrap items-center justify-between gap-6 py-10">
        <div className="flex flex-[1_1_420px] flex-col gap-2.5">
          <span className="eyebrow eyebrow-dash text-saffron">{words.eyebrow}</span>
          <h2 id="booking-band-h" className="text-snow!">
            {words.title(shortName)}
          </h2>
          <p className="m-0 text-on-maroon-muted">{words.text}</p>
        </div>
        <div className="actions max-sm:w-full">
          <a href={getWhatsAppUrl(words.whatsAppMessage(name))} target="_blank" rel="nofollow noopener" className={whatsAppButton}>
            <WhatsAppLogo />
            {words.whatsApp}
          </a>
          <a href={getEmailUrl({ subject: words.emailSubject(name) })} rel="nofollow" className={outlineOnDarkButton}>
            <TrailIcon name="mail" />
            {words.email}
          </a>
        </div>
      </div>
    </section>
  );
};
