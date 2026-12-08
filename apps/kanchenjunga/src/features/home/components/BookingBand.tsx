import { getEmailUrl, getWhatsAppUrl } from "@ttn/config/contact";
import Image from "next/image";

import { TrailIcon } from "@/components/ui/TrailIcon";
import { WhatsAppLogo } from "@/components/ui/WhatsAppLogo";
import { localWords } from "@/lib/i18n/localWords";

import { outlineOnRedButton, whiteOnRedButton } from "../onRedButtons";
import { TREK_PAGE_WORDS } from "../words/trekPageWords";

/**
 * The plan band (design: Main, the red band before the footer): the logo's K in white, the call to talk to the team and
 * the ways to do it, WhatsApp first (both open something).
 */
export const BookingBand = async ({ name, shortName }: { name: string; shortName: string }) => {
  const words = (await localWords(TREK_PAGE_WORDS)).band;
  return (
    <section aria-labelledby="booking-band-h" id="booking_cta" className="bg-rhodo text-white">
      <div className="wrap flex flex-wrap items-center gap-x-12 gap-y-6 py-14 max-md:py-11">
        <Image src="/brand/k-mark-white.svg" alt="" width={605} height={855} unoptimized className="w-37.5 flex-none max-md:w-24" />
        <div className="flex min-w-0 flex-[1_1_420px] flex-col gap-3.5">
          <span className="eyebrow text-white">{words.eyebrow}</span>
          <h2 id="booking-band-h" className="text-[40px]! leading-11.5! text-white! max-md:text-[30px]! max-md:leading-9!">
            {words.title(shortName)}
          </h2>
          <p className="m-0 mt-1 text-[17px] leading-7 text-on-rhodo-muted">{words.text}</p>
        </div>
        <div className="flex flex-none flex-col gap-3 max-sm:w-full">
          <a href={getWhatsAppUrl(words.whatsAppMessage(name))} target="_blank" rel="nofollow noopener" className={whiteOnRedButton}>
            <WhatsAppLogo />
            {words.whatsApp}
          </a>
          <a href={getEmailUrl({ subject: words.emailSubject(name) })} rel="nofollow" className={outlineOnRedButton}>
            <TrailIcon name="mail" />
            {words.email}
          </a>
        </div>
      </div>
    </section>
  );
};
