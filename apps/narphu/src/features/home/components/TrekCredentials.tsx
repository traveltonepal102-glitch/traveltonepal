import { imageFileUrl } from "@ttn/site-data/images";

import { SectionHeading } from "@/components/shared/SectionHeading";
import { SiteImage } from "@/components/ui/SiteImage";
import { TrailIcon } from "@/components/ui/TrailIcon";
import { getSiteSettings } from "@/features/site-settings/services/siteSettingsRepository";
import { currentLanguage } from "@/lib/i18n/currentLanguage";
import { localWords } from "@/lib/i18n/localWords";

import { TREK_PAGE_WORDS } from "../words/trekPageWords";

/** Registration, licences and memberships from Site settings, with the certificate. Only what is typed in; nothing typed, no section. */
export const TrekCredentials = async () => {
  const [{ tourismRegistration, licence, panNumber, memberships, foundedYear, certificate }, { credentials: words }] = await Promise.all([currentLanguage().then(getSiteSettings), localWords(TREK_PAGE_WORDS)]);
  const facts = [
    { label: words.registration, value: tourismRegistration },
    { label: words.licence, value: licence },
    { label: words.pan, value: panNumber },
    { label: words.memberships, value: memberships.join(" · ") },
    { label: words.founded, value: foundedYear ? String(foundedYear) : "" },
  ].filter((fact) => fact.value);
  if (facts.length === 0 && !certificate) return null;

  return (
    <section aria-labelledby="credentials-h" id="credentials" className="flex flex-col gap-8">
      <SectionHeading id="credentials-h" eyebrow={words.eyebrow} title={words.title} />
      {facts.length > 0 && (
        <dl className="grid grid-cols-[repeat(auto-fit,minmax(200px,1fr))] gap-3">
          {facts.map((fact) => (
            <div key={fact.label} className="rounded-[20px] border border-solid border-line bg-snow px-5 py-4">
              <dt className="text-eyebrow font-semibold tracking-[0.06em] text-muted uppercase">{fact.label}</dt>
              <dd className="leading-5.5 font-semibold break-words text-ink">{fact.value}</dd>
            </div>
          ))}
        </dl>
      )}
      {certificate && (
        <div className="flex flex-wrap items-center justify-between gap-4 rounded-[20px] border border-solid border-line bg-snow p-4">
          <div className="flex items-center gap-3.5">
            <span className="relative h-16 w-20 flex-none overflow-hidden rounded-[10px] bg-maroon-tint">
              <SiteImage image={{ ...certificate, alt: "" }} sizes="80px" className="object-cover" />
            </span>
            <strong className="font-semibold text-ink">{words.certificate}</strong>
          </div>
          <a href={imageFileUrl(certificate, 2000)} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-1.5 font-semibold">
            <TrailIcon name="doc" />
            {words.viewCertificate}
          </a>
        </div>
      )}
    </section>
  );
};
