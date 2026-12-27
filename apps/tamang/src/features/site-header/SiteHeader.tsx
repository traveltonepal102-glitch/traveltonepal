import { toMenuTreks } from "@ttn/site-data/menuTreks";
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

const NAV_LINK = "inline-flex min-h-11 items-center text-[15px] font-semibold whitespace-nowrap text-ink no-underline hover:text-rust";
const HEADER_BUTTON = "min-h-11! px-4!";
const MENU_BUTTON = "flex-[1_1_140px]";

/**
 * The header (design: canvas "Tamang Heritage Trail Website", every board): the charcoal strip, then the white bar with
 * the logo, the menu ("The trek" leads home, or opens the treks when the website has several with a page; then the
 * pages) and the WhatsApp, Viber and email buttons, over a hairline. Below 1100px the menu button opens the links and
 * the buttons instead.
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
  const treks = [...(trekCard ? [trekCard] : []), ...otherTreks].filter((trek) => trek.hasPage);
  // A list only when there is more than the main trek to choose from.
  const treksMenu: NavMenu | null =
    treks.length > 1
      ? {
          label: words.treks,
          items: toMenuTreks(trekCard, otherTreks).map((trek) => ({ href: trek.href, title: trek.name, text: trekFacts(trek, language), image: trek.image, language: trek.language })),
          more: { href: routes.treks, label: words.allTreks },
          heading: words.treksHeading,
        }
      : null;
  const navLinks = [
    ...(treksMenu ? [] : [{ href: routes.home, label: words.theTrek }]),
    { href: routes.blogs, label: words.blogs },
    { href: routes.about, label: words.about },
    { href: routes.contact, label: words.contact },
  ];

  return (
    <>
      <TopStrip settings={settings} language={language} languages={languages} readyLanguages={ready} />
      <header className="relative z-30 border-0 border-b border-solid border-line bg-snow">
        <div className="wrap flex min-h-21 items-center justify-between gap-5">
          <Link href={routes.home} aria-label={words.home(SITE_NAME)} className="block flex-none py-3.5">
            <Image src="/brand/logo.png" alt={SITE_NAME} width={960} height={132} sizes="220px" loading="eager" className="block h-auto w-55" />
          </Link>
          <nav aria-label={words.mainMenu} className="flex items-center gap-7 max-[1099px]:hidden">
            {treksMenu && <NavDropdown {...treksMenu} />}
            {navLinks.map((link) => (
              <Link key={link.href} href={link.href} className={NAV_LINK}>
                {link.label}
              </Link>
            ))}
          </nav>
          <div className="flex items-center gap-2 print:hidden">
            <span className="flex gap-2 max-[1099px]:hidden">
              <WhatsAppLink phoneDigits={phoneDigits} className={HEADER_BUTTON}>
                {words.whatsApp}
              </WhatsAppLink>
              <ViberLink phoneDigits={phoneDigits} className={HEADER_BUTTON}>
                {words.viber}
              </ViberLink>
              <EmailLink email={email} className={HEADER_BUTTON}>
                {words.email}
              </EmailLink>
            </span>
            <MobileMenu menus={treksMenu ? [treksMenu] : []} links={navLinks}>
              <WhatsAppLink phoneDigits={phoneDigits} className={MENU_BUTTON}>
                {words.whatsApp}
              </WhatsAppLink>
              <ViberLink phoneDigits={phoneDigits} className={MENU_BUTTON}>
                {words.viber}
              </ViberLink>
              <EmailLink email={email} className={MENU_BUTTON}>
                {words.email}
              </EmailLink>
            </MobileMenu>
          </div>
        </div>
      </header>
    </>
  );
};
