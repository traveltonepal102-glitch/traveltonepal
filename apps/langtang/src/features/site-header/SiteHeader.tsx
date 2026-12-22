import Image from "next/image";
import Link from "next/link";

import { EmailLink, ViberLink, WhatsAppLink } from "@/components/shared/ContactLinks";
import { getTrekCards } from "@/features/home/services/homeRepository";
import { trekFacts } from "@/features/home/trekFacts";
import { offeredLanguages, readyLanguages } from "@/features/page-versions/languageVersions";
import { getSiteSettings } from "@/features/site-settings/services/siteSettingsRepository";
import { currentLanguage } from "@/lib/i18n/currentLanguage";
import { routesOf } from "@/lib/routes";
import { SITE_NAME } from "@/lib/site";

import { MobileMenu } from "./MobileMenu";
import { NAV_WORDS } from "./navWords";
import { NavDropdown } from "./NavDropdown";
import { TopStrip } from "./TopStrip";
import type { NavMenu } from "./types";

const NAV_LINK = "inline-flex min-h-11 items-center text-[15px] font-medium whitespace-nowrap text-ink no-underline hover:text-rust";
/** Icon-only below the full menu's width: the words come back with it. */
const HEADER_BUTTON = "min-h-11! px-3.5! max-[1099px]:[&>span]:sr-only";

/**
 * The header (design: canvas "Trek Langtang Website", Home): the night strip with the licence line and the ways to
 * reach us, then the white bar with the logo, the menu ("Treks" opens every trek with a page, the main one first, and
 * "View all treks"; then the pages) and the WhatsApp, Viber and email buttons, over the tail stripe.
 * Below the menu's width (1100px) the buttons show only their icons and the menu button opens the links; below 600px
 * the buttons move into the menu.
 */
export const SiteHeader = async () => {
  const [settings, { trekCard, otherTreks }, language, languages, ready] = await Promise.all([
    getSiteSettings(),
    getTrekCards(),
    currentLanguage(),
    offeredLanguages(),
    readyLanguages(),
  ]);
  const { email, phoneDigits } = settings;
  const routes = routesOf(language);
  const words = NAV_WORDS[language];
  const treksMenu: NavMenu = {
    label: words.treks,
    items: [...(trekCard ? [trekCard] : []), ...otherTreks]
      .filter((trek) => trek.hasPage)
      .map((trek) => ({ href: trek.href, title: trek.name, text: trekFacts(trek, language), image: trek.image, language: trek.language })),
    more: { href: routes.treks, label: words.allTreks },
    heading: words.treksHeading,
  };
  /** The pages after the "Treks" menu (design: the trip page's header, without "Reviews" since 2026-11-28). */
  const navLinks = [
    { href: routes.blogs, label: words.blogs },
    { href: routes.about, label: words.about },
    { href: routes.contact, label: words.contact },
  ];

  return (
    <>
      <TopStrip settings={settings} language={language} languages={languages} readyLanguages={ready} />
      <header className="relative z-30 border-0 border-b border-solid border-line bg-snow">
        <div className="wrap flex min-h-19 items-center justify-between gap-4 py-2">
          <Link href={routes.home} aria-label={words.home(SITE_NAME)} className="inline-flex flex-none">
            <Image src="/brand/logo.png" alt={SITE_NAME} width={849} height={224} sizes="(min-width: 640px) 205px, 167px" loading="eager" className="h-11 w-auto sm:h-13.5" />
          </Link>
          <nav aria-label={words.mainMenu} className="flex items-center gap-6.5 max-[1099px]:hidden">
            <NavDropdown {...treksMenu} />
            {navLinks.map((link) => (
              <Link key={link.href} href={link.href} className={NAV_LINK}>
                {link.label}
              </Link>
            ))}
          </nav>
          <div className="flex items-center gap-2 print:hidden">
            <span className="flex gap-2 max-[599px]:hidden">
              <WhatsAppLink phoneDigits={phoneDigits} className={HEADER_BUTTON}>
                <span>{words.whatsApp}</span>
              </WhatsAppLink>
              <ViberLink phoneDigits={phoneDigits} className={HEADER_BUTTON}>
                <span>{words.viber}</span>
              </ViberLink>
              <EmailLink email={email} className={HEADER_BUTTON}>
                <span>{words.email}</span>
              </EmailLink>
            </span>
            <MobileMenu menus={[treksMenu]} links={navLinks}>
              <WhatsAppLink phoneDigits={phoneDigits} className="flex-[1_1_140px]">
                {words.whatsApp}
              </WhatsAppLink>
              <ViberLink phoneDigits={phoneDigits} className="flex-[1_1_140px]">
                {words.viber}
              </ViberLink>
              <EmailLink email={email} className="flex-[1_1_140px]">
                {words.email}
              </EmailLink>
            </MobileMenu>
          </div>
        </div>
        <div aria-hidden="true" className="tail-stripe h-1" />
      </header>
    </>
  );
};
