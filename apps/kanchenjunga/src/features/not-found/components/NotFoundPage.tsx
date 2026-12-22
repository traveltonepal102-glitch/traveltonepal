import { getEmailUrl, getWhatsAppUrl } from "@ttn/config/contact";
import Link from "next/link";

import { primaryButton } from "@/components/ui/buttonStyles";
import { TrailIcon } from "@/components/ui/TrailIcon";
import type { TrailIconName } from "@/components/ui/TrailIcon";
import { WhatsAppLogo } from "@/components/ui/WhatsAppLogo";
import { getTrekCards } from "@/features/home/services/homeRepository";
import { getSiteSettings } from "@/features/site-settings/services/siteSettingsRepository";
import { routesOf } from "@/lib/routes";

import { NOT_FOUND_WORDS } from "../notFoundWords";

const LINE_BUTTON =
  "inline-flex min-h-12 items-center justify-center gap-2.5 rounded-brand border-[1.5px] border-solid border-charcoal px-6 font-semibold text-charcoal no-underline transition-colors hover:bg-charcoal hover:text-white";

type Path = { href: string; label: string; icon: TrailIconName; lang?: string };

/**
 * A page that doesn't exist (design: NotFound): the logo's K with "404", what happened, the way home or to ask, and tiles
 * to the website's treks with a page, its blog and Contact. Details left blank in Site settings are left out.
 */
export const NotFoundPage = async () => {
  const [{ language, trekCard, otherTreks }, { phoneDisplay, email }] = await Promise.all([getTrekCards(), getSiteSettings()]);
  const routes = routesOf(language);
  const words = NOT_FOUND_WORDS[language];
  const treks = [...(trekCard ? [trekCard] : []), ...otherTreks].filter((trek) => trek.hasPage);
  const paths: Path[] = [
    ...treks.map((trek) => ({ href: trek.href, label: trek.name, icon: "mountain" as const, lang: trek.language === language ? undefined : trek.language })),
    { href: routes.blogs, label: words.blogs, icon: "doc" },
    { href: routes.contact, label: words.contact, icon: "mail" },
  ];

  return (
    <main id="main" className="bg-snow">
      <div className="wrap flex flex-col items-center gap-12 py-11 md:py-16 lg:flex-row lg:gap-20">
        <div aria-hidden="true" className="relative flex flex-none justify-center lg:w-95">
          <span className="block aspect-605/855 w-40 bg-[url(/brand/k-mark-red.svg)] bg-contain bg-no-repeat md:w-60 lg:w-75" />
          <span className="absolute -bottom-4.5 left-1/2 -translate-x-1/2 rounded-full bg-charcoal px-4.5 py-2.5 text-xl leading-6 font-bold tracking-[0.2em] text-white">404</span>
        </div>
        <div className="flex w-full min-w-0 flex-col items-start">
          <p className="eyebrow eyebrow-peak">{words.eyebrow}</p>
          <h1 className="mt-4.5">{words.heading}</h1>
          <p className="mt-5 max-w-140 text-[19px] leading-7.5">{words.text}</p>
          <div className="actions mt-7.5 max-sm:w-full">
            <Link href={routes.home} className={primaryButton}>
              <TrailIcon name="home" size={20} />
              {words.home}
            </Link>
            {phoneDisplay ? (
              <a href={getWhatsAppUrl(words.whatsAppMessage)} target="_blank" rel="nofollow noopener" className={LINE_BUTTON}>
                <WhatsAppLogo />
                {words.askOnWhatsApp}
              </a>
            ) : (
              email && (
                <a href={getEmailUrl({ subject: words.emailSubject })} rel="nofollow" className={LINE_BUTTON}>
                  <TrailIcon name="mail" />
                  {words.emailUs}
                </a>
              )
            )}
          </div>
          <ul aria-label={words.paths} className="mt-10 grid w-full gap-3 sm:grid-cols-2 xl:grid-cols-3">
            {paths.map((path) => (
              <li key={path.href}>
                <Link
                  href={path.href}
                  className="flex h-full min-h-19 items-center gap-3 rounded-lg border border-solid border-line bg-white p-4.5 font-bold text-charcoal no-underline transition-[transform,box-shadow] hover:-translate-y-1 hover:text-rhodo hover:shadow-raised motion-reduce:transition-none motion-reduce:hover:translate-y-0"
                >
                  <span aria-hidden="true" className="inline-flex size-10 flex-none items-center justify-center rounded-brand bg-rhodo-tint text-rhodo">
                    <TrailIcon name={path.icon} size={20} />
                  </span>
                  <span lang={path.lang}>{path.label}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </main>
  );
};
