import Link from "next/link";

import { outlineButton, primaryButton } from "@/components/ui/buttonStyles";
import { TrailIcon } from "@/components/ui/TrailIcon";
import { ROUTES } from "@/lib/routes";

type ContactSentProps = {
  name: string;
  email: string;
  /** Where the message opened. */
  channel: "WhatsApp" | "your email app";
  onAgain: () => void;
};

/**
 * After the form (design: Contact, "Message sent"): the message waits in WhatsApp or the email app, so this says to
 * press send there. Announced to screen readers; the focus moves to its heading.
 */
export const ContactSent = ({ name, email, channel, onAgain }: ContactSentProps) => (
  <div role="status" className="flex min-w-0 flex-[999_1_560px] flex-col gap-3.5 rounded-lg border border-solid border-line bg-paper p-8">
    <span aria-hidden="true" className="flex size-14 items-center justify-center rounded-full bg-panda text-ink">
      <TrailIcon name="check" size={28} />
    </span>
    <h2 tabIndex={-1} ref={(heading) => heading?.focus()} className="outline-none">
      Thanks, {name}. Your message is ready in {channel}.
    </h2>
    <p className="text-muted">Press send there to reach us. We&apos;ll reply to {email}.</p>
    <div className="actions">
      <Link href={ROUTES.home} className={primaryButton}>
        Back to the trek
      </Link>
      <button type="button" onClick={onAgain} className={`${outlineButton} cursor-pointer`}>
        Send another message
      </button>
    </div>
  </div>
);
