import { getEmailUrl, getWhatsAppUrl } from "@ttn/config/contact";

import { outlineButton, whatsAppButton } from "@/components/ui/buttonStyles";
import { TrailIcon } from "@/components/ui/TrailIcon";
import { WhatsAppLogo } from "@/components/ui/WhatsAppLogo";

const PROMISES = ["One-to-one local advice", "Free itinerary discussion", "Fast reply on WhatsApp"];

/** Ask the team personally about this trek, on WhatsApp or by email: a saffron band, the words beside the buttons on wide screens. */
export const TrekConsultation = ({ name }: { name: string }) => (
  <section aria-labelledby="consultation-h" id="consultation" className="flex flex-col gap-5 text-ink">
    <div className="flex flex-wrap items-center justify-between gap-x-10 gap-y-5">
      <div className="flex min-w-0 flex-[1_1_480px] flex-col gap-1.5">
        {/* A paragraph, not a heading: the page's headings are kept for the trek's own keyword. */}
        <p id="consultation-h" className="m-0 font-display text-[26px] leading-8 font-semibold">
          Any questions you want to ask us personally?
        </p>
        <p className="m-0 text-base leading-6.5">Message us on WhatsApp or by email, and someone from our team answers you personally.</p>
      </div>
      <div className="actions">
        <a href={getWhatsAppUrl(`Hello! I have a question about the ${name}.`)} target="_blank" rel="nofollow noopener" className={whatsAppButton}>
          <WhatsAppLogo />
          Chat on WhatsApp
        </a>
        <a href={getEmailUrl({ subject: `A question about the ${name}` })} rel="nofollow" className={`${outlineButton} border-ink! bg-snow! text-ink! hover:bg-paper!`}>
          <TrailIcon name="mail" />
          Email us
        </a>
      </div>
    </div>
    <ul className="m-0 flex list-none flex-wrap gap-x-5 gap-y-1.5 border-0 border-t border-solid border-ink/20 p-0 pt-4 text-sm leading-5 font-semibold">
      {PROMISES.map((promise) => (
        <li key={promise} className="inline-flex items-center gap-1.5">
          <TrailIcon name="check" size={16} />
          {promise}
        </li>
      ))}
    </ul>
  </section>
);
