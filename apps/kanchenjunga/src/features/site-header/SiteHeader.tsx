import { getEmailUrl, getWhatsAppUrl } from "@ttn/config/contact";
import Link from "next/link";

import { BrandLogo } from "@/components/shared/BrandLogo";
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

const NAV_LINK = "inline-flex min-h-11 items-center rounded-full px-3.5 whitespace-nowrap font-semibold text-charcoal no-underline hover:bg-rhodo-tint hover:text-rhodo";
const MENU_CONTACT_LINK = "inline-flex min-h-11 items-center gap-2.5 text-charcoal no-underline hover:text-rhodo";
const pageLinks = (routes: SiteRoutes, words: (typeof NAV_WORDS)["en"]) => [
  { href: routes.blogs, label: words.blogs },
  { href: routes.about, label: words.about },
  { href: routes.contact, label: words.contact },
];

/**
 * The header (design: canvas "Trek Kanchenjunga Website", Header; Everest Trek's pattern): one white bar with the logo
 * (TREK over the red wordmark), the menu ("Treks" with the main trek first, Plan your trip, About us, Contact) and the
 * "Email" and "Plan my trek" buttons. Below lg: the logo, "Plan my trek" and the menu button, which opens the menu in a
 * panel (MobileMenu) with the WhatsApp number and email from Site settings. The language menu sits beside "Email" (in the
 * phone menu below lg), for a website with several languages; the links and the treks are the page's language's (a trek
 * not translated yet links to its main language's page and says so).
 */
export const SiteHeader = async () => {
  const [{ phoneDisplay, email }, { language, trekCard, otherTreks }, languages, ready] = await Promise.all([getSiteSettings(), getTrekCards(), offeredLanguages(), readyLanguages()]);
  const routes = routesOf(language);
  const words = NAV_WORDS[language];
  const links = pageLinks(routes, words);
  const allTreks = `${routes.home}#other-treks`;
  const treksMenu: NavMenu = {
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
    <header className="relative z-30 border-0 border-b border-solid border-line bg-white print:hidden">
      <div className="wrap flex min-h-21.5 items-center justify-between gap-3 sm:gap-4">
        <Link href={routes.home} aria-label={words.home(SITE_NAME)} className="inline-flex flex-none py-3 no-underline">
          <BrandLogo className="w-36 sm:w-50" />
        </Link>
        <nav aria-label={words.mainMenu} className="flex items-center gap-1 max-lg:hidden">
          <NavDropdown {...treksMenu} />
          {links.map((link) => (
            <Link key={link.href} href={link.href} className={NAV_LINK}>
              {link.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-2 sm:gap-2.5">
          <LanguageSwitch current={language} languages={languages} ready={ready} className="max-lg:hidden" />
          {email && (
            <a href={emailHref} rel="nofollow" className={`${quietButton} max-sm:hidden`}>
              <TrailIcon name="mail" size={18} />
              {words.email}
            </a>
          )}
          {/* Below 360px it would crowd the logo: the menu has it. */}
          <PlanTrekButton hasWhatsApp={Boolean(phoneDisplay)} className="max-sm:px-3.5! max-[359px]:hidden" />
          <MobileMenu menus={[treksMenu]} links={links}>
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
                    <TrailIcon name="mail" size={18} className="text-rhodo" />
                    {email}
                  </a>
                )}
              </p>
            )}
            <PlanTrekButton hasWhatsApp={Boolean(phoneDisplay)} className="w-full" />
            {email && (
              <a href={emailHref} rel="nofollow" className={`${outlineButton} w-full`}>
                <TrailIcon name="mail" />
                {words.emailUs}
              </a>
            )}
          </MobileMenu>
        </div>
      </div>
    </header>
  );
};
