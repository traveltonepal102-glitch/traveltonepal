import { imageFileUrl } from "@ttn/site-data/images";

import { buttonClass } from "@/components/ui/buttonStyles";
import { SiteImage } from "@/components/ui/SiteImage";
import { TrailIcon } from "@/components/ui/TrailIcon";
import { getSiteSettings } from "@/features/site-settings/services/siteSettingsRepository";
import { currentLanguage } from "@/lib/i18n/currentLanguage";

import { TRUST_WORDS } from "../words/trustWords";
import { SECTION } from "./contentStyles";

/** Registration, licences and memberships from Site settings, with the certificate, in white cards. Only what is typed in; nothing typed, no section. */
export const TrekCredentials = async () => {
  const language = await currentLanguage();
  const words = TRUST_WORDS[language].credentials;
  const { tourismRegistration, licence, panNumber, memberships, foundedYear, certificate } = await getSiteSettings(language);
  const facts = [
    { label: words.registration, value: tourismRegistration },
    { label: words.licence, value: licence },
    { label: words.pan, value: panNumber },
    { label: words.memberships, value: memberships.join(" · ") },
    { label: words.founded, value: foundedYear ? String(foundedYear) : "" },
  ].filter((fact) => fact.value);
  if (facts.length === 0 && !certificate) return null;

  return (
    <section aria-labelledby="credentials-h" id="credentials" className={SECTION}>
      <h2 id="credentials-h" className="section-heading">
        {words.title}
      </h2>
      {facts.length > 0 && (
        <dl className="m-0 mt-3.5 grid grid-cols-[repeat(auto-fit,minmax(170px,1fr))] gap-3">
          {facts.map((fact) => (
            <div key={fact.label} className="card flex flex-col gap-1 px-4 py-3.5">
              <dt className="eyebrow">{fact.label}</dt>
              <dd className="m-0 leading-6 font-bold break-words text-night">{fact.value}</dd>
            </div>
          ))}
        </dl>
      )}
      {certificate && (
        <div className="card mt-3 flex flex-wrap items-center justify-between gap-3.5 p-3.5">
          <div className="flex items-center gap-3.5">
            <span className="relative h-14 w-18 flex-none overflow-hidden rounded-lg bg-tint">
              <SiteImage image={{ ...certificate, alt: "" }} sizes="72px" className="object-cover" />
            </span>
            <strong className="font-bold text-night">{words.certificate}</strong>
          </div>
          <a href={imageFileUrl(certificate, 2000)} target="_blank" rel="noopener noreferrer" className={buttonClass("outline", "small")}>
            <TrailIcon name="doc" size={16} />
            {words.viewCertificate}
          </a>
        </div>
      )}
    </section>
  );
};
