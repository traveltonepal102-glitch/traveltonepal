import type { SiteImageSource } from "@ttn/site-data/images";
import { imageFileUrl } from "@ttn/site-data/images";

import { SiteImage } from "@/components/ui/SiteImage";
import { TrailIcon } from "@/components/ui/TrailIcon";
import { getSiteSettings } from "@/features/site-settings/services/siteSettingsRepository";

import { ABOUT_SECTIONS } from "../sections";

type CertificateProps = { image: SiteImageSource; title: string };

/** A scan that opens full size in a new tab. */
const Certificate = ({ image, title }: CertificateProps) => (
  <a href={imageFileUrl(image, 2000)} target="_blank" rel="noopener noreferrer" aria-label={`Open the ${title.toLowerCase()} (new tab)`} className="flex flex-col gap-2 text-[15px] font-bold text-ink no-underline hover:text-rust">
    <span className="relative block h-44 cursor-zoom-in overflow-hidden rounded-md border border-solid border-line bg-snow">
      <span className="absolute inset-2">
        <SiteImage image={image} sizes="(min-width: 1024px) 260px, 50vw" className="object-contain" />
      </span>
    </span>
    {title}
  </a>
);

/**
 * "Licensed and registered in Nepal" (design: About, licence cards): the numbers from Site settings, each a card with a
 * shield, and the scans that open full size. Blank ones are left out, and with nothing typed so is the section.
 */
export const LicencesSection = async ({ heading }: { heading: { title: string; text: string } }) => {
  const { legalName, legalForm, tourismRegistration, licence, panNumber, staffInsurer, memberships, certificate, panCertificate } = await getSiteSettings();
  const cards = [
    { title: "Company", value: [legalName, legalForm].filter(Boolean).join(" ") },
    { title: "Tourism licence", value: licence && `Licence no. ${licence}` },
    { title: "Registered with", value: tourismRegistration },
    { title: "Tax number (PAN)", value: panNumber },
    { title: "Staff insurance", value: staffInsurer },
    { title: "Memberships", value: memberships.join(", ") },
  ].filter((card) => card.value);
  const certificates: CertificateProps[] = [
    ...(certificate ? [{ image: certificate, title: "Trekking agency licence" }] : []),
    ...(panCertificate ? [{ image: panCertificate, title: "PAN certificate" }] : []),
  ];
  if (cards.length === 0 && certificates.length === 0) return null;

  return (
    <section id={ABOUT_SECTIONS.licences} aria-labelledby="licences-h" className="py-[clamp(48px,7vw,80px)]">
      <div className="wrap flex flex-col gap-6">
        <div className="flex flex-col gap-2">
          <h2 id="licences-h" className="text-[clamp(24px,2.6vw,30px)]!">
            {heading.title || "Licensed and registered in Nepal"}
          </h2>
          {heading.text && <p className="text-muted">{heading.text}</p>}
        </div>
        <dl className="m-0 grid gap-3 sm:grid-cols-[repeat(auto-fit,minmax(min(100%,240px),1fr))]">
          {cards.map((card) => (
            <div key={card.title} className="flex items-center gap-3.5 rounded-md border border-solid border-line bg-snow p-4.5">
              <span aria-hidden="true" className="flex size-12 flex-none items-center justify-center rounded-md bg-mist text-glacier-deep">
                <TrailIcon name="shield" size={24} />
              </span>
              <div className="flex min-w-0 flex-col">
                <dt className="font-bold">{card.title}</dt>
                <dd className="m-0 text-sm wrap-break-word text-muted">{card.value}</dd>
              </div>
            </div>
          ))}
        </dl>
        {certificates.length > 0 && (
          <div className="grid max-w-140 gap-4.5 sm:grid-cols-2">
            {certificates.map((item) => (
              <Certificate key={item.title} {...item} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
};
