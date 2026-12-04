import { getEmailUrl, getWhatsAppUrl } from "@ttn/config/contact";
import type { ReactNode } from "react";

import { emailButton, viberButton, waButton } from "@/components/ui/buttonStyles";
import { TrailIcon } from "@/components/ui/TrailIcon";
import { WhatsAppLogo } from "@/components/ui/WhatsAppLogo";
import { viberUrl } from "@/lib/viber";

/**
 * The three ways to reach us as buttons (design: the header's clay WhatsApp, then Viber and email outlined in ink), each
 * left out while its detail is blank in Site settings. Every part takes its words and extra classes, as each place sizes them its own way.
 */
type ContactLinkProps = {
  children: ReactNode;
  className?: string;
  /** For a button that shows only its icon (the header below 1100px). */
  ariaLabel?: string;
};

type WhatsAppLinkProps = ContactLinkProps & { phoneDigits: string; message?: string };

/** WhatsApp, in a new tab without "noreferrer": the /whatsapp count reads the page from the Referer. */
export const WhatsAppLink = ({ phoneDigits, message, children, className = "", ariaLabel }: WhatsAppLinkProps) =>
  phoneDigits ? (
    <a href={getWhatsAppUrl(message)} target="_blank" rel="nofollow noopener" aria-label={ariaLabel} className={`${waButton} ${className}`}>
      <WhatsAppLogo />
      {children}
    </a>
  ) : null;

type ViberLinkProps = ContactLinkProps & { phoneDigits: string };

/** Viber's app, with the number from Settings. */
export const ViberLink = ({ phoneDigits, children, className = "", ariaLabel }: ViberLinkProps) => {
  const href = viberUrl(phoneDigits);
  return href ? (
    <a href={href} rel="nofollow" aria-label={ariaLabel} className={`${viberButton} ${className}`}>
      <TrailIcon name="phone" size={18} />
      {children}
    </a>
  ) : null;
};

type EmailLinkProps = ContactLinkProps & { email: string; subject?: string };

/** The email app, in the same tab. */
export const EmailLink = ({ email, subject, children, className = "", ariaLabel }: EmailLinkProps) =>
  email ? (
    <a href={getEmailUrl(subject ? { subject } : undefined)} rel="nofollow" aria-label={ariaLabel} className={`${emailButton} ${className}`}>
      <TrailIcon name="mail" size={18} />
      {children}
    </a>
  ) : null;
