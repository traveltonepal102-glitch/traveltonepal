import Link from "next/link";

import { outlineButton, primaryButton } from "@/components/ui/buttonStyles";
import { TrailIcon } from "@/components/ui/TrailIcon";
import { useLanguage } from "@/lib/i18n/useLanguage";
import { routesOf } from "@/lib/routes";

import { CONTACT_FORM_WORDS } from "../contactFormWords";
import type { ContactChannel } from "../contactFormWords";

type ContactSentProps = {
  name: string;
  email: string;
  /** Where the message opened. */
  channel: ContactChannel;
  onAgain: () => void;
};

/**
 * After the form (design: Contact, "Message sent"): the message waits in WhatsApp or the email app, so this says to
 * press send there. Announced to screen readers; the focus moves to its heading.
 */
export const ContactSent = ({ name, email, channel, onAgain }: ContactSentProps) => {
  const language = useLanguage();
  const words = CONTACT_FORM_WORDS[language].sent;
  return (
    <div role="status" className="flex min-w-0 flex-[999_1_560px] flex-col gap-3.5 rounded-lg border border-solid border-line bg-paper p-8">
      <span aria-hidden="true" className="flex size-14 items-center justify-center rounded-full bg-panda text-ink">
        <TrailIcon name="check" size={28} />
      </span>
      <h2 tabIndex={-1} ref={(heading) => heading?.focus()} className="outline-none">
        {words.heading(name, words.channels[channel])}
      </h2>
      <p className="text-muted">{words.text(email)}</p>
      <div className="actions">
        <Link href={routesOf(language).home} className={primaryButton}>
          {words.back}
        </Link>
        <button type="button" onClick={onAgain} className={`${outlineButton} cursor-pointer`}>
          {words.again}
        </button>
      </div>
    </div>
  );
};
