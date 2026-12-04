import { getWhatsAppUrl } from "@ttn/config/contact";

import { SectionHeading } from "@/components/shared/SectionHeading";
import { whatsAppButton } from "@/components/ui/buttonStyles";
import { SiteImage } from "@/components/ui/SiteImage";
import { TrailIcon } from "@/components/ui/TrailIcon";
import { WhatsAppLogo } from "@/components/ui/WhatsAppLogo";
import { localWords } from "@/lib/i18n/localWords";

import type { HomeAdventures as HomeAdventuresSection } from "../types";
import { CARD_WORDS } from "../words/cardWords";

/**
 * This website's own adventure section (admin › Adventures, each website has its own) in the design's card language:
 * photo cards under a charcoal veil, and the card to ask for your own idea. Hidden while it has no cards.
 */
export const HomeAdventures = async ({ section }: { section: HomeAdventuresSection }) => {
  if (section.cards.length === 0) return null;
  const words = (await localWords(CARD_WORDS)).adventures;
  return (
    <section aria-labelledby="adventures-h" className="bg-paper">
      <div className="wrap flex flex-col gap-7 pb-[clamp(56px,8vw,96px)]">
      <SectionHeading id="adventures-h" eyebrow={section.eyebrow} title={section.heading}>
        {section.intro && <p className="max-w-190">{section.intro}</p>}
      </SectionHeading>
      <div className="grid grid-cols-[repeat(auto-fit,minmax(250px,1fr))] gap-5">
        {section.cards.map((adventure) => (
          <article key={adventure.id} className="relative flex min-h-80 items-end overflow-hidden rounded-md bg-night">
            <SiteImage image={adventure.photo} sizes="(min-width: 1024px) 300px, 100vw" className="object-cover" />
            <div aria-hidden="true" className="absolute inset-0 bg-linear-to-b from-night/10 via-night/75 via-55% to-night/95" />
            <div className="relative flex flex-col gap-1.5 p-5.5">
              <h3 className="text-[21px] leading-6.75 text-on-night">{adventure.title}</h3>
              {adventure.summary && <p className="text-base leading-6 text-on-night-muted">{adventure.summary}</p>}
            </div>
          </article>
        ))}
        <article className="flex min-h-80 flex-col justify-between gap-4 rounded-md border border-solid border-line bg-snow p-6.5">
          <span aria-hidden="true" className="inline-flex size-11 items-center justify-center rounded-sm bg-paper text-rust">
            <TrailIcon name="sun" size={22} />
          </span>
          <h3 className="text-2xl leading-7.5">{section.askTitle}</h3>
          <p className="text-base leading-6.25 text-muted">{section.askText}</p>
          <a href={getWhatsAppUrl(words.whatsAppMessage)} target="_blank" rel="nofollow noopener" className={whatsAppButton}>
            <WhatsAppLogo />
            {words.ask}
          </a>
        </article>
      </div>
      </div>
    </section>
  );
};
