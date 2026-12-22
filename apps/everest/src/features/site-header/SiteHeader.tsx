import { getEmailUrl, getWhatsAppUrl } from "@ttn/config/contact";
import Image from "next/image";
import Link from "next/link";

import { LanguageSwitch } from "@/components/shared/LanguageSwitch";
import { outlineButton, quietButton } from "@/components/ui/buttonStyles";
import { TrailIcon } from "@/components/ui/TrailIcon";
import { WhatsAppLogo } from "@/components/ui/WhatsAppLogo";
import { getTrekCards } from "@/features/home/services/homeRepository";
import { trekFacts } from "@/features/home/trekFacts";
import { offeredLanguages, readyLanguages } from "@/features/page-versions/languageVersions";
import { getSiteSettings } from "@/features/site-settings/services/siteSettingsRepository";
import { routesOf } from "@/lib/routes";
import type { SiteRoutes } from "@/lib/routes";
import { SITE_NAME } from "@/lib/site";

import { MobileMenu } from "./MobileMenu";
import { NavDropdown } from "./NavDropdown";
import { NAV_WORDS } from "./navWords";
import { PlanTrekButton } from "./PlanTrekButton";
import type { NavMenu } from "./types";

const NAV_LINK = "inline-flex min-h-11 items-center rounded-full px-3.5 whitespace-nowrap text-ink no-underline hover:bg-ocean-tint hover:text-ocean";
const MENU_CONTACT_LINK = "inline-flex min-h-11 items-center gap-2.5 text-ink no-underline hover:text-ocean";
const pageLinks = (routes: SiteRoutes, words: (typeof NAV_WORDS)["de"]) => [
  { href: routes.blogs, label: words.blogs },
  { href: routes.about, label: words.about },
  { href: routes.contact, label: words.contact },
];

/**
 * The header (design: canvas "Everest Trek Website", Header; decided 2026-11-18: no strip above it): a white bar with
 * the logo, the menu ("Treks" with the main trek first, Blog, Über uns, Kontakt) and the "E-Mail" and "Trek planen"
 * buttons. Below lg: the logo, "Trek planen" and the menu button, which opens the menu in a panel (MobileMenu) with the
 * WhatsApp number and email from Site settings. The language menu sits beside "E-Mail" (in the phone menu below lg), for
 * a website with several languages; the links and the treks are the page's language's (a trek not translated yet links
 * to its German page and says so).
 */
export const SiteHeader = async () => {
  const [{ phoneDisplay, email }, { language, trekCard, otherTreks }, languages, ready] = await Promise.all([getSiteSettings(), getTrekCards(), offeredLanguages(), readyLanguages()]);
  const routes = routesOf(language);
  const words = NAV_WORDS[language];
  const links = pageLinks(routes, words);
  const allTreks = `${routes.home}#other-treks`;
  const otherTreksMenu: NavMenu = {
    label: words.treks,
    items: [...(trekCard ? [trekCard] : []), ...otherTreks].map((other) => ({
      href: other.hasPage ? other.href : allTreks,
      title: other.name,
      text: trekFacts(other, language),
      image: other.image,
      language: other.language,
    })),
    more: { href: allTreks, label: words.allTreks },
  };
  const emailHref = getEmailUrl({ subject: words.emailSubject(SITE_NAME) });

  return (
    <header className="print:hidden">
      <div className="border-0 border-b border-solid border-line bg-snow">
        <div className="wrap flex min-h-21.5 items-center justify-between gap-4">
          {/* Loaded normally (not "eager"): React preloads every eager image, and the logo would compete with the hero photo, the page's LCP image. */}
          <Link href={routes.home} aria-label={words.home(SITE_NAME)} className="inline-flex flex-none">
            <Image src="/brand/logo-header.png" alt={SITE_NAME} width={415} height={156} sizes="(min-width: 640px) 160px, 128px" className="h-12 w-auto sm:h-15" />
          </Link>
          <nav aria-label={words.mainMenu} className="flex items-center gap-1 max-lg:hidden">
            <NavDropdown {...otherTreksMenu} />
            {links.map((link) => (
              <Link key={link.href} href={link.href} className={NAV_LINK}>
                {link.label}
              </Link>
            ))}
          </nav>
          <div className="flex items-center gap-2 sm:gap-2.5">
            <LanguageSwitch current={language} languages={languages} ready={ready} className="max-lg:hidden" />
            {email && (
              <a href={emailHref} rel="nofollow" className={`${quietButton} min-h-11.5 px-5! max-sm:hidden`}>
                <TrailIcon name="mail" />
                {words.email}
              </a>
            )}
            {/* Below 360px it would crowd the logo: the menu has it. */}
            <PlanTrekButton hasWhatsApp={Boolean(phoneDisplay)} language={language} className="min-h-11.5 max-sm:px-3.5! max-[359px]:hidden" />
            <MobileMenu menus={[otherTreksMenu]} links={links}>
              <LanguageSwitch current={language} languages={languages} ready={ready} className="mb-1 self-end" />
              {(phoneDisplay || email) && (
                <p className="mb-1 flex flex-col gap-1 text-[15px]">
                  {phoneDisplay && (
                    <a href={getWhatsAppUrl()} target="_blank" rel="nofollow noopener" className={MENU_CONTACT_LINK}>
                      <span className="inline-flex text-whatsapp">
                        <WhatsAppLogo size={18} />
                      </span>
                      {phoneDisplay}
                    </a>
                  )}
                  {email && (
                    <a href={getEmailUrl()} rel="nofollow" className={MENU_CONTACT_LINK}>
                      <TrailIcon name="mail" size={18} className="text-ocean" />
                      {email}
                    </a>
                  )}
                </p>
              )}
              <PlanTrekButton hasWhatsApp={Boolean(phoneDisplay)} language={language} className="w-full" />
              {email && (
                <a href={emailHref} rel="nofollow" className={`${outlineButton} w-full`}>
                  <TrailIcon name="mail" />
                  {words.emailUs}
                </a>
              )}
            </MobileMenu>
          </div>
        </div>
      </div>
    </header>
  );
};
