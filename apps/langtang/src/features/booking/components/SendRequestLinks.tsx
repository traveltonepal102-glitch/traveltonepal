import { getEmailUrl, getWhatsAppUrl } from "@ttn/config/contact";
import type { MouseEvent } from "react";

import { outlineButton, whatsAppButton } from "@/components/ui/buttonStyles";
import { TrailIcon } from "@/components/ui/TrailIcon";
import { WhatsAppLogo } from "@/components/ui/WhatsAppLogo";

type SendRequestLinksProps = {
  message: string;
  subject: string;
  hasWhatsApp: boolean;
  hasEmail: boolean;
  /** Called before the link opens; false keeps it from opening (the terms not yet accepted). */
  onSend?: () => boolean;
  whatsAppLabel?: string;
  emailLabel?: string;
};

/** "Send on WhatsApp" and "Send by email" with the request filled in; each only when Site settings has that way. */
export const SendRequestLinks = ({ message, subject, hasWhatsApp, hasEmail, onSend, whatsAppLabel = "Send on WhatsApp", emailLabel = "Send by email" }: SendRequestLinksProps) => {
  const guard = (event: MouseEvent) => {
    if (onSend && !onSend()) event.preventDefault();
  };
  return (
    <div className="actions">
      {hasWhatsApp && (
        <a href={getWhatsAppUrl(message)} target="_blank" rel="nofollow noopener" onClick={guard} className={`${whatsAppButton} min-h-13.5`}>
          <WhatsAppLogo />
          {whatsAppLabel}
        </a>
      )}
      {hasEmail && (
        <a href={getEmailUrl({ subject, body: message })} rel="nofollow" onClick={guard} className={`${outlineButton} min-h-13.5`}>
          <TrailIcon name="mail" />
          {emailLabel}
        </a>
      )}
    </div>
  );
};
