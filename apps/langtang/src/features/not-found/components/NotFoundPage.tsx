import Image from "next/image";
import Link from "next/link";

import { OtherLanguageLabel } from "@/components/shared/OtherLanguageLabel";
import { outlineButton, primaryButton } from "@/components/ui/buttonStyles";
import { SiteImage } from "@/components/ui/SiteImage";
import { WhatsAppLogo } from "@/components/ui/WhatsAppLogo";
import { getGuideLists, getHomePhoto, getTrekCards } from "@/features/home/services/homeRepository";
import { getSiteSettings } from "@/features/site-settings/services/siteSettingsRepository";
import { whatsAppUrl } from "@/lib/contactLinks";
import { routesOf } from "@/lib/routes";

import { NOT_FOUND_WORDS } from "../notFoundWords";
import { popularLinks } from "../popularLinks";
import { NotFoundSearch } from "./NotFoundSearch";

/**
 * A page that doesn't exist (design: 404 page): what happened, a search of the travel guides, the way back to the trek
 * and to WhatsApp (when a number is in Site settings), the home page's photo with the red panda, and the pages most
 * people look for, in the page's language. The route answers a real 404 status.
 */
export const NotFoundPage = async () => {
  // Next.js puts this page into every other page, so it reads only what it shows: all of Home's data here made every
  // save of the main trek, a review or an adventure rebuild the whole website (2026-12-25).
  const [{ language, trekCard }, { allGuides }, photo, { phoneDisplay }] = await Promise.all([getTrekCards(), getGuideLists(), getHomePhoto(), getSiteSettings()]);
  const words = NOT_FOUND_WORDS[language];
  const links = popularLinks({ language, trekCard, allGuides });

  return (
    <main id="main">
      <div className="wrap flex flex-wrap items-center gap-12 pt-[clamp(48px,8vw,110px)] pb-[clamp(56px,8vw,110px)]">
        <div className="flex flex-[1_1_420px] flex-col gap-4.5">
          <span className="eyebrow">{words.eyebrow}</span>
          <h1 className="text-[clamp(40px,5.6vw,68px)]! leading-[1.02]!">{words.heading}</h1>
          <p className="max-w-130 text-[19px] text-muted">{words.text}</p>
          <NotFoundSearch language={language} />
          <div className="actions mt-1.5">
            <Link href={routesOf(language).home} className={`${primaryButton} min-h-13`}>
              {words.backToTrek}
            </Link>
            {phoneDisplay && (
              <a href={whatsAppUrl(words.whatsAppMessage)} target="_blank" rel="nofollow noopener" className={`${outlineButton} min-h-13`}>
                <WhatsAppLogo />
                {words.askOnWhatsApp}
              </a>
            )}
          </div>
        </div>
        {photo && (
          <div className="flex flex-[1_1_380px] justify-center">
            <div className="relative w-[min(100%,420px)]">
              <div className="relative aspect-square overflow-hidden rounded-[50%_50%_50%_8px]">
                <SiteImage image={photo} sizes="(min-width: 900px) 420px, 90vw" className="object-cover" />
              </div>
              <span className="absolute -right-1.5 bottom-4.5 flex size-23 items-center justify-center rounded-full border border-solid border-line bg-snow shadow-float">
                <Image src="/brand/red-panda.png" alt="" width={116} height={128} sizes="58px" className="h-14.5 w-auto" />
              </span>
            </div>
          </div>
        )}
      </div>
      {links.length > 0 && (
        <section aria-labelledby="not-found-popular-h" className="border-0 border-t border-solid border-line bg-snow">
          <div className="wrap flex flex-col gap-4.5 pt-10 pb-12">
            <h2 id="not-found-popular-h" className="text-2xl!">
              {words.popularHeading}
            </h2>
            <ul className="m-0 grid list-none grid-cols-[repeat(auto-fit,minmax(min(100%,240px),1fr))] gap-3.5 p-0">
              {links.map((link) => {
                // A travel guide not translated yet: its words are in its own language, and the card says so.
                const itemLanguage = link.language ?? language;
                return (
                  <li key={link.href}>
                    <Link href={link.href} className="flex h-full flex-col gap-1 rounded-md border border-solid border-line bg-paper px-5 py-4.5 text-ink no-underline hover:border-rust hover:text-ink">
                      <span lang={itemLanguage === language ? undefined : itemLanguage} className="contents">
                        <strong className="font-display text-lg">{link.title}</strong>
                        <span className="text-[15px] text-muted">{link.text}</span>
                      </span>
                      <OtherLanguageLabel itemLanguage={itemLanguage} pageLanguage={language} className="self-start" />
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        </section>
      )}
    </main>
  );
};
