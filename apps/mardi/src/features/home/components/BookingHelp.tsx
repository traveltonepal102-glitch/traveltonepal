import { getWhatsAppUrl } from "@ttn/config/contact";

import { TrailIcon } from "@/components/ui/TrailIcon";
import { WhatsAppLogo } from "@/components/ui/WhatsAppLogo";

import { LABEL } from "./contentStyles";

/** The website's phone from Site settings: its digits for the link, as written for the label. */
export type BookingPhone = { digits: string; display: string };

/** `.iconbtn`: a 44px round button. */
const ROUND = "inline-flex size-11 items-center justify-center rounded-full border border-solid";

/**
 * "Instant help · Call or WhatsApp" (design: V2Home booking card, its last row): a round call button and WhatsApp's
 * green disc with its logo. Shown only when Site settings has the phone (WhatsApp goes to that number too).
 */
export const BookingHelp = ({ trekName, phone }: { trekName: string; phone: BookingPhone }) => (
  <div className="mt-4 flex items-center justify-between gap-3 border-0 border-t border-solid border-rule-soft pt-3.5">
    <p className="m-0 leading-[1.25]">
      <span className={`${LABEL} block text-[11px]`}>Instant help</span>
      <span className="text-[15px] font-bold text-night">Call or WhatsApp</span>
    </p>
    <p className="m-0 flex gap-2">
      <a href={`tel:+${phone.digits}`} aria-label={`Call us on ${phone.display}`} className={`${ROUND} border-line bg-snow text-night hover:border-forest hover:text-night`}>
        <TrailIcon name="phone" size={18} />
      </a>
      <a
        href={getWhatsAppUrl(`Hello! I have a question about the ${trekName}.`)}
        target="_blank"
        rel="nofollow noopener"
        aria-label="WhatsApp us"
        className={`${ROUND} border-wa bg-wa text-snow hover:border-wa-deep hover:bg-wa-deep hover:text-snow`}
      >
        <WhatsAppLogo size={20} />
      </a>
    </p>
  </div>
);
