import type { SiteImageSource } from "@ttn/site-data/images";
import { imageFileUrl } from "@ttn/site-data/images";

import { SectionHeading } from "@/components/shared/SectionHeading";
import { TrailIcon } from "@/components/ui/TrailIcon";
import type { TrailIconName } from "@/components/ui/TrailIcon";
import { getSiteSettings } from "@/features/site-settings/services/siteSettingsRepository";
import { currentLanguage } from "@/lib/i18n/currentLanguage";

import { ABOUT_WORDS } from "../aboutWords";
import { ABOUT_SECTIONS } from "../sections";

type LicenceCard = { icon: TrailIconName; label: string; value: string; scan?: { image: SiteImageSource; label: string } };

/** Licences from Site settings on snow, a card each: the number, and the scan (full size, in a new tab) where one is saved. Blank ones are left out, and with nothing typed so is the section. */
export const LicencesSection = async ({ heading }: { heading: { title: string; text: string } }) => {
  const language = await currentLanguage();
  const { legalName, tourismRegistration, licence, panNumber, staffInsurer, memberships, certificate, panCertificate } = await getSiteSettings(language);
  const { licences: words } = ABOUT_WORDS[language];
  const cards: LicenceCard[] = [
    { icon: "shield" as const, label: words.licence, value: licence, scan: certificate && { image: certificate, label: words.viewLicence } },
    { icon: "home" as const, label: words.company, value: legalName },
    { icon: "doc" as const, label: words.registration, value: tourismRegistration },
    { icon: "doc" as const, label: words.pan, value: panNumber, scan: panCertificate && { image: panCertificate, label: words.viewPan } },
    { icon: "users" as const, label: words.insurance, value: staffInsurer },
    { icon: "star" as const, label: words.memberships, value: memberships.join(", ") },
  ].filter((card) => card.value || card.scan);
  if (cards.length === 0) return null;

  return (
    <section id={ABOUT_SECTIONS.licences} aria-labelledby="licences-h" className="bg-snow py-11 md:py-16">
      <div className="wrap">
        <SectionHeading id="licences-h" eyebrow={words.eyebrow} title={heading.title || words.heading}>
          <p className="mt-0.5 text-lg leading-[1.6] text-text">{heading.text || words.text}</p>
        </SectionHeading>
        <ul className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {cards.map((card) => (
            <li key={card.label} className="flex flex-col gap-2.5 rounded-lg border border-solid border-line bg-white p-6">
              <span aria-hidden="true" className="inline-flex size-12 items-center justify-center rounded-brand bg-rhodo-tint text-rhodo">
                <TrailIcon name={card.icon} size={24} />
              </span>
              <p className="mt-1.5 text-[13px] leading-4.5 font-semibold tracking-[0.16em] text-muted uppercase">{card.label}</p>
              {card.value && <p className="text-[22px] leading-7 font-bold break-words text-charcoal">{card.value}</p>}
              {card.scan && (
                <a href={imageFileUrl(card.scan.image, 2000)} target="_blank" rel="noopener noreferrer" className="mt-auto inline-flex min-h-11 items-center gap-2 font-bold no-underline">
                  <TrailIcon name="doc" size={18} />
                  {card.scan.label}
                  <span className="sr-only">{words.newTab}</span>
                </a>
              )}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};
