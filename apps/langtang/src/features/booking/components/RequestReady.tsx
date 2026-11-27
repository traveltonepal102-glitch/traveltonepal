import Link from "next/link";

import { quietButton } from "@/components/ui/buttonStyles";
import { TrailIcon } from "@/components/ui/TrailIcon";
import { formatStartDate } from "@/features/home/bookingMessage";
import { formatUsd } from "@/lib/format";

import type { BookingFlow } from "../hooks/useBookingFlow";
import { SendRequestLinks } from "./SendRequestLinks";

type RequestReadyProps = { flow: BookingFlow; message: string; subject: string; hasWhatsApp: boolean; hasEmail: boolean; founderName: string };

/**
 * After sending (design: Booking, the confirmation, reworded): nothing is held yet, so it says what was opened and what
 * happens next, with the links again in case WhatsApp or the email app didn't open.
 */
export const RequestReady = ({ flow, message, subject, hasWhatsApp, hasEmail, founderName }: RequestReadyProps) => {
  const { trek, startDate, cost, details } = flow;
  const firstName = details.name.trim().split(/\s+/)[0];
  const who = founderName || "We";
  const next = [
    { title: "Send the message", text: "It opened in WhatsApp or your email app, ready to send. Nothing has been sent until you press send there." },
    { title: `${who} ${founderName ? "confirms" : "confirm"} your date`, text: "On WhatsApp or by email, usually within 24 hours, with your guide and how to pay the deposit." },
    { title: "You send passport details", text: "For every trekker, so we can get the national park permit." },
    {
      title: "Meet us in Kathmandu",
      text: `The day before you start, ${formatStartDate(startDate)}: meet your guide${cost ? ` and pay the balance of ${formatUsd(cost.balance)}` : ""}.`,
    },
  ];
  return (
    <>
      <div role="status" className="flex flex-col gap-3.5">
        <span aria-hidden="true" className="flex size-16 items-center justify-center rounded-full bg-panda text-ink">
          <TrailIcon name="check" size={32} />
        </span>
        <h2 className="text-[30px]! leading-tight!">Your request is ready{firstName ? `, ${firstName}` : ""}</h2>
        <p className="text-muted">
          Your {trek.name} request opened in a new window. Once you send it, your date is ours to confirm: it is held when you have our written confirmation and your deposit is paid.
        </p>
      </div>
      <h3 className="mt-2 text-[21px]!">What happens next</h3>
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
      <SendRequestLinks message={message} subject={subject} hasWhatsApp={hasWhatsApp} hasEmail={hasEmail} whatsAppLabel="Open WhatsApp again" emailLabel="Open the email again" />
      <Link href={trek.href} className={`${quietButton} self-start`}>
        <TrailIcon name="arrow" size={16} className="rotate-180" />
        Back to the {trek.name}
      </Link>
    </>
  );
};
