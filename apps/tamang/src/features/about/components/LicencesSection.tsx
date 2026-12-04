import type { SiteImageSource } from "@ttn/site-data/images";
import { imageFileUrl } from "@ttn/site-data/images";

import { SiteImage } from "@/components/ui/SiteImage";
import { getSiteSettings } from "@/features/site-settings/services/siteSettingsRepository";
import { localWords } from "@/lib/i18n/localWords";

import { ABOUT_WORDS } from "../aboutWords";
import { ABOUT_SECTIONS } from "../sections";

/** `label`: what a screen reader hears, "Open the PAN certificate (new tab)". */
type CertificateProps = { image: SiteImageSource; title: string; label: string };

/** A scan that opens full size in a new tab. */
const Certificate = ({ image, title, label }: CertificateProps) => (
  <a href={imageFileUrl(image, 2000)} target="_blank" rel="noopener noreferrer" aria-label={label} className="flex flex-col gap-2 text-[15px] font-semibold text-on-night no-underline hover:text-snow">
    <span className="relative block h-40 cursor-zoom-in overflow-hidden rounded-md border border-solid border-night-line bg-snow">
      <span className="absolute inset-2">
        <SiteImage image={image} sizes="(min-width: 800px) 260px, 50vw" className="object-contain" />
      </span>
    </span>
    {title}
  </a>
);

/**
 * "Trust and licences" (design: About, charcoal band): the company's registration, licence, memberships and office
 * from Site settings as a list of terms, and the scans that open full size. Blank ones are left out, and with nothing
 * typed so is the section.
 */
export const LicencesSection = async ({ heading }: { heading: { title: string; text: string } }) => {
  const [settings, { licences: words }] = await Promise.all([getSiteSettings(), localWords(ABOUT_WORDS)]);
  const { legalName, legalForm, tourismRegistration, licence, panNumber, staffInsurer, memberships, officeAddress, certificate, panCertificate } = settings;
  const rows = [
    { term: words.company, value: [legalName, legalForm].filter(Boolean).join(" ") },
    { term: words.licence, value: licence },
    { term: words.registration, value: tourismRegistration },
    { term: words.pan, value: panNumber },
    { term: words.insurance, value: staffInsurer },
    { term: words.memberships, value: memberships.join(", ") },
    { term: words.office, value: officeAddress },
  ].filter((row) => row.value);
  const certificates: CertificateProps[] = [
    ...(certificate ? [{ image: certificate, title: words.agencyLicence, label: words.open(words.agencyLicence) }] : []),
    ...(panCertificate ? [{ image: panCertificate, title: words.panCertificate, label: words.open(words.panCertificate) }] : []),
  ];
  if (rows.length === 0 && certificates.length === 0) return null;

  return (
    <section id={ABOUT_SECTIONS.licences} aria-labelledby="licences-h" className="bg-night text-on-night">
      <div className="wrap grid items-start gap-10 py-16 min-[800px]:grid-cols-2">
        <div className="flex flex-col gap-3.5">
          <p className="eyebrow text-rose">{words.eyebrow}</p>
          <h2 id="licences-h">{heading.title || words.heading}</h2>
          {heading.text && <p className="text-on-night-muted">{heading.text}</p>}
          {certificates.length > 0 && (
            <div className="grid max-w-130 grid-cols-2 gap-4 pt-3">
              {certificates.map((item) => (
                <Certificate key={item.title} {...item} />
              ))}
            </div>
          )}
        </div>
        {rows.length > 0 && (
          <dl className="m-0 flex flex-col border-0 border-t border-solid border-night-line">
            {rows.map((row) => (
              <div key={row.term} className="flex flex-wrap justify-between gap-x-5 gap-y-1 border-0 border-b border-solid border-night-line py-3.5">
                <dt className="text-on-night-muted">{row.term}</dt>
                <dd className="m-0 font-semibold wrap-break-word">{row.value}</dd>
              </div>
            ))}
          </dl>
        )}
      </div>
    </section>
  );
};
