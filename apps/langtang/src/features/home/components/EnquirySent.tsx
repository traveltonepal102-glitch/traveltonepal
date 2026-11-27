"use client";

import { getWhatsAppUrl } from "@ttn/config/contact";
import { useEffect, useRef } from "react";

import { outlineButton, whatsAppButton } from "@/components/ui/buttonStyles";
import { TrailIcon } from "@/components/ui/TrailIcon";
import { WhatsAppLogo } from "@/components/ui/WhatsAppLogo";

type EnquirySentProps = { name: string; message: string; onReset: () => void };

/**
 * The thank-you after the enquiry form (design: Home, "Your enquiry is with us"): the message was opened in WhatsApp or
 * the email app, so it reminds the visitor to press send there, offers WhatsApp again and a fresh form.
 */
export const EnquirySent = ({ name, message, onReset }: EnquirySentProps) => {
  const heading = useRef<HTMLHeadingElement>(null);
  // The form is gone: the focus moves to the thank-you, so keyboard and screen reader users land on it.
  useEffect(() => heading.current?.focus(), []);

  return (
    <div role="status" className="flex flex-[1_1_440px] flex-col gap-3.5 rounded-lg bg-snow p-8 text-ink max-sm:p-5.5">
      <span aria-hidden="true" className="inline-flex size-14 items-center justify-center rounded-full bg-panda text-ink">
        <TrailIcon name="check" size={28} className="stroke-3" />
      </span>
      <h3 ref={heading} tabIndex={-1} className="text-[28px] leading-[1.1] font-extrabold outline-none">
        Thank you, {name}. Your message is ready.
      </h3>
      <p className="text-muted">Press send in WhatsApp or your email app, and our team replies there. Didn&apos;t it open? Message us on WhatsApp now.</p>
      <div className="actions">
        <a href={getWhatsAppUrl(message)} target="_blank" rel="nofollow noopener" className={whatsAppButton}>
          <WhatsAppLogo />
          Message us on WhatsApp
        </a>
        <button type="button" onClick={onReset} className={`${outlineButton} cursor-pointer`}>
          Send another enquiry
        </button>
      </div>
    </div>
  );
};
