import type { SiteImageSource } from "@ttn/site-data/images";
import { imageFileUrl } from "@ttn/site-data/images";

import { SiteImage } from "@/components/ui/SiteImage";
import { getSiteSettings } from "@/features/site-settings/services/siteSettingsRepository";
import { currentLanguage } from "@/lib/i18n/currentLanguage";

import { ABOUT_WORDS } from "../aboutWords";
import { ABOUT_SECTIONS } from "../sections";

/** `label`: the link's name for screen readers ("Open the PAN certificate (new tab)"). */
type CertificateProps = { image: SiteImageSource; title: string; label: string };

/** A scan that opens full size in a new tab. */
const Certificate = ({ image, title, label }: CertificateProps) => (
  <a href={imageFileUrl(image, 2000)} target="_blank" rel="noopener noreferrer" aria-label={label} className="flex flex-col gap-2 text-small font-bold text-night no-underline hover:text-night hover:underline">
    <span className="card relative block h-40 cursor-zoom-in overflow-hidden">
      <span className="absolute inset-2">
        <SiteImage image={image} sizes="(min-width: 1024px) 340px, 50vw" className="object-contain" />
      </span>
    </span>
    {title}
  </a>
);

/**
 * "Registered, licensed and insured" (design: V2About): the registers and their numbers from Site settings in a bordered
 * table, and the licence scans under it. Blank ones are left out, and with nothing typed so is the section.
 */
export const LicencesSection = async ({ heading }: { heading: { title: string; text: string } }) => {
  const language = await currentLanguage();
  const words = ABOUT_WORDS[language].licences;
  const { legalName, tourismRegistration, licence, panNumber, staffInsurer, memberships, certificate, panCertificate } = await getSiteSettings(language);
  const registers = [
    { label: words.company, value: legalName },
    { label: words.registration, value: tourismRegistration },
    { label: words.licence, value: licence },
    { label: words.pan, value: panNumber },
    { label: words.insurance, value: staffInsurer },
    { label: words.memberships, value: memberships.join(", ") },
  ].filter((register) => register.value);
  const certificates: CertificateProps[] = [
    ...(certificate ? [{ image: certificate, title: words.agencyLicence, label: words.open(words.agencyLicence) }] : []),
    ...(panCertificate ? [{ image: panCertificate, title: words.panCertificate, label: words.open(words.panCertificate) }] : []),
  ];
  if (registers.length === 0 && certificates.length === 0) return null;

  return (
    <section id={ABOUT_SECTIONS.licences} aria-labelledby="licences-h" className="pb-14">
      <div className="wrap grid items-start gap-10 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]">
        <div>
          <h2 id="licences-h" className="section-heading">
            {heading.title || words.heading}
          </h2>
          <p className="mt-2 text-muted">{heading.text || words.text}</p>
        </div>
        <div className="flex min-w-0 flex-col gap-5">
          {registers.length > 0 && (
            <div className="card overflow-hidden">
              <table className="w-full border-collapse text-[15px] leading-normal">
                <thead>
                  <tr>
                    {[words.register, words.number].map((title) => (
                      <th key={title} scope="col" className="border-0 border-b border-solid border-rule bg-shade px-3 py-2.5 text-left text-xs leading-4 font-bold tracking-[0.06em] text-label uppercase">
                        {title}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {registers.map((register) => (
                    <tr key={register.label} className="border-0 border-t border-solid border-rule-soft first:border-t-0">
                      <th scope="row" className="px-3 py-2.75 text-left align-top font-normal">
                        {register.label}
                      </th>
                      <td className="px-3 py-2.75 align-top break-words text-muted">{register.value}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
          {certificates.length > 0 && (
            <div className="grid gap-4 sm:grid-cols-2">
              {certificates.map((item) => (
                <Certificate key={item.title} {...item} />
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
