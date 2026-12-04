import { getWhatsAppUrl } from "@ttn/config/contact";
import Image from "next/image";

import { outlineButton, whatsAppButton } from "@/components/ui/buttonStyles";
import { TrailIcon } from "@/components/ui/TrailIcon";
import { WhatsAppLogo } from "@/components/ui/WhatsAppLogo";
import { useWords } from "@/lib/i18n/useWords";

import { CONTACT_FORM_WORDS } from "../contactFormWords";
import type { ContactChannel } from "../contactFormWords";

type ContactSentProps = {
  name: string;
  email: string;
  /** Where the message opened. */
  channel: ContactChannel;
  /** That channel's reply time from Pages › Contact; "" leaves it out. */
  replyTime: string;
  hasWhatsApp: boolean;
  onAgain: () => void;
};

/**
 * After the form (design: Contact, "Thank you, <first name>"): the message waits in WhatsApp or the email app, so this
 * says to press send there, with the reply time; after an email it offers WhatsApp for a faster answer. Announced to
 * screen readers; the focus moves to its heading.
 */
export const ContactSent = ({ name, email, channel, replyTime, hasWhatsApp, onAgain }: ContactSentProps) => {
  const { sent: words } = useWords(CONTACT_FORM_WORDS);
  const offersWhatsApp = channel === "email" && hasWhatsApp;
  return (
    <div role="status" className="flex flex-col items-start gap-3.5">
      <Image src="/brand/roof-mark.png" alt="" width={400} height={131} sizes="80px" className="h-auto w-20" />
      <h2 tabIndex={-1} ref={(heading) => heading?.focus()} className="text-[clamp(26px,3vw,34px)] leading-[1.15] outline-none">
        {words.heading(name.split(" ")[0] || name, words.channels[channel])}
      </h2>
      <p className="text-muted">
        {words.text(email)}
        {offersWhatsApp && ` ${words.faster}`}
      </p>
      {replyTime && (
        <p className="flex items-center gap-2 text-[15px] font-semibold text-ink">
          <TrailIcon name="clock" size={18} className="text-rust" />
          {replyTime}
        </p>
      )}
      <div className="actions pt-1">
        {offersWhatsApp && (
          <a href={getWhatsAppUrl()} target="_blank" rel="nofollow noopener" className={whatsAppButton}>
            <WhatsAppLogo />
            {words.whatsApp}
          </a>
        )}
        <button type="button" onClick={onAgain} className={`${outlineButton} cursor-pointer`}>
          {words.again}
        </button>
      </div>
    </div>
  );
};
