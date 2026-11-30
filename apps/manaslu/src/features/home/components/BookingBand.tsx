import { getWhatsAppUrl } from "@ttn/config/contact";

import { whatsAppButton } from "@/components/ui/buttonStyles";
import { TrailIcon } from "@/components/ui/TrailIcon";
import { WhatsAppLogo } from "@/components/ui/WhatsAppLogo";
import { localWords } from "@/lib/i18n/localWords";

import { TREK_PAGE_WORDS } from "../words/trekPageWords";

const SECOND_BUTTON = "inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border-[1.5px] border-solid border-white/50 px-5 font-semibold text-snow no-underline hover:bg-white/10 hover:text-snow";

/** The last call to book, as wide as the page. */
export const BookingBand = async ({ name, shortName }: { name: string; shortName: string }) => {
  const words = (await localWords(TREK_PAGE_WORDS)).band;
  return (
    <section aria-labelledby="booking-band-h" id="booking_cta" className="bg-forest-deep text-snow">
      <div className="wrap flex flex-wrap items-center justify-between gap-6 py-12">
        <div className="flex flex-[1_1_420px] flex-col gap-2">
          <span className="text-eyebrow font-semibold tracking-[0.12em] text-saffron uppercase">{words.eyebrow}</span>
          <h2 id="booking-band-h" className="text-snow!">
            {words.title(shortName)}
          </h2>
          <p className="text-on-forest-muted">{words.text}</p>
        </div>
        <div className="actions max-sm:w-full">
          <a href={getWhatsAppUrl(words.whatsAppMessage(name))} rel="nofollow" className={whatsAppButton}>
            <WhatsAppLogo />
            {words.whatsApp}
          </a>
          <a href="#book" className={SECOND_BUTTON}>
            {words.checkDates}
            <TrailIcon name="arrow" />
          </a>
        </div>
      </div>
    </section>
  );
};
