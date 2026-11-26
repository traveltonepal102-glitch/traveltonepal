import { getEmailUrl, getWhatsAppUrl } from "@ttn/config/contact";

import { outlineOnDarkButton, whatsAppButton } from "@/components/ui/buttonStyles";
import { TrailIcon } from "@/components/ui/TrailIcon";
import { WhatsAppLogo } from "@/components/ui/WhatsAppLogo";

const PROMISES = ["Persönliche Beratung vom Team vor Ort", "Kostenlose Besprechung des Reiseverlaufs", "Schnelle Antwort per WhatsApp"];

/**
 * Ask the team personally about this trek, on WhatsApp or by email: its own blue band (TrekSections gives it the
 * ground), the question and the promises on the left, the two buttons on the right.
 */
export const TrekConsultation = ({ name }: { name: string }) => (
  <section aria-labelledby="consultation-h" id="consultation" className="grid items-center gap-8 text-on-ocean-muted lg:grid-cols-[minmax(0,1fr)_auto] lg:gap-16">
    <div className="flex flex-col gap-5">
      <div className="flex flex-col gap-2">
        {/* A paragraph, not a heading: the page's headings are kept for the trek's own keyword. */}
        <p id="consultation-h" className="m-0 font-display text-[30px] leading-9 font-bold text-snow max-sm:text-[26px] max-sm:leading-8">
          Hast du Fragen, die du uns persönlich stellen möchtest?
        </p>
        <p className="m-0 text-lg leading-7 max-sm:text-base max-sm:leading-6.5">Schreib uns per WhatsApp oder E-Mail – jemand aus unserem Team antwortet dir persönlich.</p>
      </div>
      <ul className="m-0 flex list-none flex-wrap gap-x-6 gap-y-2.5 p-0 text-[15px] leading-5">
        {PROMISES.map((promise) => (
          <li key={promise} className="inline-flex items-center gap-2">
            <span className="inline-flex size-6 flex-none items-center justify-center rounded-full bg-white/12 text-snow">
              <TrailIcon name="check" size={14} />
            </span>
            {promise}
          </li>
        ))}
      </ul>
    </div>
    <div className="flex flex-wrap gap-3 lg:flex-col lg:items-stretch">
      <a href={getWhatsAppUrl(`Hallo! Ich habe eine Frage zum ${name}.`)} target="_blank" rel="nofollow noopener" className={`${whatsAppButton} min-h-13! px-7! text-[17px]`}>
        <WhatsAppLogo />
        Per WhatsApp schreiben
      </a>
      <a href={getEmailUrl({ subject: `Eine Frage zum ${name}` })} rel="nofollow" className={`${outlineOnDarkButton} min-h-13! px-7! text-[17px]`}>
        <TrailIcon name="mail" />
        E-Mail schreiben
      </a>
    </div>
  </section>
);
