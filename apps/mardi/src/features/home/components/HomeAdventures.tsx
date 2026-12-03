import { getWhatsAppUrl } from "@ttn/config/contact";

import { buttonClass } from "@/components/ui/buttonStyles";
import { SiteImage } from "@/components/ui/SiteImage";
import { TrailIcon } from "@/components/ui/TrailIcon";
import { WhatsAppLogo } from "@/components/ui/WhatsAppLogo";
import { localWords } from "@/lib/i18n/localWords";

import type { HomeAdventures as HomeAdventuresSection } from "../types";
import { PAGE_WORDS } from "../words/pageWords";

/**
 * This website's own adventure section (admin › Adventures, each website has its own) as white cards with their photo,
 * and the card to ask for your own idea on WhatsApp. Hidden while it has no cards.
 */
export const HomeAdventures = async ({ section }: { section: HomeAdventuresSection }) => {
  if (section.cards.length === 0) return null;
  const words = (await localWords(PAGE_WORDS)).adventures;
  return (
    <section aria-labelledby="adventures-h" id="adventures" className="wrap scroll-mt-18 pt-12">
      {section.eyebrow && <p className="eyebrow m-0">{section.eyebrow}</p>}
      <h2 id="adventures-h" className="section-heading mt-1">
        {section.heading}
      </h2>
      {section.intro && <p className="m-0 mt-2 text-muted">{section.intro}</p>}
      <ul className="m-0 mt-4.5 grid list-none grid-cols-[repeat(auto-fit,minmax(250px,1fr))] gap-5 p-0">
        {section.cards.map((adventure) => (
          <li key={adventure.id} className="card flex flex-col overflow-hidden">
            <div className="relative aspect-16/10 bg-rule">
              <SiteImage image={adventure.photo} sizes="(min-width: 1001px) 300px, 100vw" className="object-cover" />
            </div>
            <div className="flex flex-col gap-1.5 px-4 pt-3.5 pb-4 [--text-measure:none]">
              <h3 className="text-lg leading-[1.3]">{adventure.title}</h3>
              {adventure.summary && <p className="m-0 text-small text-muted">{adventure.summary}</p>}
            </div>
          </li>
        ))}
        <li className="card flex flex-col items-start gap-2.5 p-4 [--text-measure:none]">
          <span aria-hidden="true" className="icon-box">
            <TrailIcon name="sun" size={20} />
          </span>
          <h3 className="text-lg leading-[1.3]">{section.askTitle}</h3>
          <p className="m-0 text-small text-muted">{section.askText}</p>
          <a href={getWhatsAppUrl(words.whatsAppMessage)} target="_blank" rel="nofollow noopener" className={`${buttonClass("whatsapp", "small")} mt-auto`}>
            <WhatsAppLogo size={16} />
            {words.ask}
          </a>
        </li>
      </ul>
    </section>
  );
};
