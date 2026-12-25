import { getWhatsAppUrl } from "@ttn/config/contact";
import Link from "next/link";

import { OtherLanguageLabel } from "@/components/shared/OtherLanguageLabel";
import {
  outlineOnDarkButton,
  primaryButton,
} from "@/components/ui/buttonStyles";
import { SiteImage } from "@/components/ui/SiteImage";
import { WhatsAppLogo } from "@/components/ui/WhatsAppLogo";
import { PlanBand } from "@/features/home/components/PlanBand";
import { getGuideLists, getHomePhoto, getTrekCards } from "@/features/home/services/homeRepository";
import { getSiteSettings } from "@/features/site-settings/services/siteSettingsRepository";
import { routesOf } from "@/lib/routes";

import { NOT_FOUND_WORDS } from "../notFoundWords";
import { popularLinks } from "../popularLinks";
import { NotFoundSearch } from "./NotFoundSearch";

/**
 * A page that doesn't exist (no board of its own: the legal boards' charcoal top and cards): what happened, a search of
 * the travel guides, the way back to the trek and to WhatsApp (when a number is in Site settings), the home page's
 * photo, the pages most people look for and the plan band, in the page's language. The route answers a real 404 status.
 */
export const NotFoundPage = async () => {
  // Next.js puts this page into every other page, so it reads only what it shows: all of Home's data here made every
  // save of the main trek, a review or an adventure rebuild the whole website (2026-12-25).
  const [{ language, trekCard }, { allGuides }, photo, { phoneDisplay }] =
    await Promise.all([
      getTrekCards(),
      getGuideLists(),
      getHomePhoto(),
      getSiteSettings(),
    ]);
  const words = NOT_FOUND_WORDS[language];
  const links = popularLinks({ language, trekCard, allGuides });

  return (
    <>
      <main id="main">
        <div className="bg-night text-on-night">
          <div className="wrap flex flex-wrap items-center gap-12 pt-[clamp(40px,6vw,68px)] pb-[clamp(40px,6vw,68px)]">
            <div className="flex flex-[1_1_420px] flex-col gap-4">
              <span className="eyebrow text-rose!">{words.eyebrow}</span>
              <h1 className="text-on-night">{words.heading}</h1>
              <p className="m-0 max-w-140 text-lead text-on-night-muted">
                {words.text}
              </p>
              <NotFoundSearch language={language} />
              <div className="actions mt-1.5">
                <Link href={routesOf(language).home} className={primaryButton}>
                  {words.backToTrek}
                </Link>
                {phoneDisplay && (
                  <a
                    href={getWhatsAppUrl(words.whatsAppMessage)}
                    target="_blank"
                    rel="nofollow noopener"
                    className={outlineOnDarkButton}
                  >
                    <WhatsAppLogo />
                    {words.askOnWhatsApp}
                  </a>
                )}
              </div>
            </div>
            {photo && (
              <div className="flex flex-[1_1_380px] justify-center">
                <div className="relative aspect-4/3 w-[min(100%,480px)] overflow-hidden rounded-md bg-night-raised">
                  <SiteImage
                    image={photo}
                    sizes="(min-width: 900px) 480px, 90vw"
                    className="object-cover"
                  />
                </div>
              </div>
            )}
          </div>
        </div>
        <div aria-hidden="true" className="slab h-10" />
        {links.length > 0 && (
          <section aria-labelledby="not-found-popular-h">
            <div className="wrap flex flex-col gap-4.5 pt-11 pb-20">
              <h2 id="not-found-popular-h" className="text-h3!">
                {words.popularHeading}
              </h2>
              <ul className="m-0 grid list-none grid-cols-[repeat(auto-fit,minmax(min(100%,240px),1fr))] gap-3.5 p-0">
                {links.map((link) => {
                  // A travel guide not translated yet: its words are in its own language, and the card says so.
                  const itemLanguage = link.language ?? language;
                  return (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        className="flex h-full flex-col gap-1 rounded-md border border-solid border-line bg-snow px-5 py-4.5 text-ink no-underline hover:border-rust hover:text-ink"
                      >
                        <span
                          lang={
                            itemLanguage === language ? undefined : itemLanguage
                          }
                          className="contents"
                        >
                          <strong className="font-display text-lg leading-[1.3] font-semibold">
                            {link.title}
                          </strong>
                          <span className="text-[15px] text-muted">
                            {link.text}
                          </span>
                        </span>
                        <OtherLanguageLabel
                          itemLanguage={itemLanguage}
                          pageLanguage={language}
                          className="self-start"
                        />
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
          </section>
        )}
      </main>
      <PlanBand />
    </>
  );
};
