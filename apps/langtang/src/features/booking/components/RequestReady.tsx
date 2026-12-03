import Link from "next/link";

import { quietButton } from "@/components/ui/buttonStyles";
import { TrailIcon } from "@/components/ui/TrailIcon";
import { formatUsd } from "@/lib/format";

import { formatBookingDate } from "../bookingDates";
import { BOOKING_SEND_WORDS } from "../bookingSendWords";
import type { BookingFlow } from "../hooks/useBookingFlow";
import { SendRequestLinks } from "./SendRequestLinks";

type RequestReadyProps = { flow: BookingFlow; message: string; subject: string; hasWhatsApp: boolean; hasEmail: boolean; founderName: string };

/**
 * After sending (design: Booking, the confirmation, reworded): nothing is held yet, so it says what was opened and what
 * happens next, with the links again in case WhatsApp or the email app didn't open.
 */
export const RequestReady = ({ flow, message, subject, hasWhatsApp, hasEmail, founderName }: RequestReadyProps) => {
  const { trek, startDate, cost, details, language } = flow;
  const words = BOOKING_SEND_WORDS[language].ready;
  const firstName = details.name.trim().split(/\s+/)[0] ?? "";
  const next = [
    words.send,
    { title: words.confirm(founderName), text: words.confirmText },
    words.passports,
    { title: words.meet, text: words.meetText(formatBookingDate(startDate, language), cost ? formatUsd(cost.balance, language, trek.currency) : "") },
  ];
  return (
    <>
      <div role="status" className="flex flex-col gap-3.5">
        <span aria-hidden="true" className="flex size-16 items-center justify-center rounded-full bg-panda text-ink">
          <TrailIcon name="check" size={32} />
        </span>
        <h2 className="text-[30px]! leading-tight!">{words.heading(firstName)}</h2>
        <p className="text-muted">{words.text(trek.name)}</p>
      </div>
      <h3 className="mt-2 text-[21px]!">{words.next}</h3>
      <ol className="m-0 flex list-none flex-col p-0">
        {next.map((item, index) => (
          <li key={item.title} className="flex gap-3.5 border-0 border-t border-solid border-line py-3">
            <span aria-hidden="true" className="flex size-8 flex-none items-center justify-center rounded-full bg-night font-display font-extrabold text-snow">
              {index + 1}
            </span>
            <span className="flex flex-col">
              <strong>{item.title}</strong>
              <span className="text-[15px] text-muted">{item.text}</span>
            </span>
          </li>
        ))}
      </ol>
      <SendRequestLinks message={message} subject={subject} hasWhatsApp={hasWhatsApp} hasEmail={hasEmail} whatsAppLabel={words.whatsAppAgain} emailLabel={words.emailAgain} />
      <Link href={trek.href} className={`${quietButton} self-start`}>
        <TrailIcon name="arrow" size={16} className="rotate-180" />
        {words.backTo(trek.name)}
      </Link>
    </>
  );
};
