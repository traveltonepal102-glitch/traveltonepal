import { getEmailUrl, getWhatsAppUrl } from "@ttn/config/contact";
import { toMenuTreks } from "@ttn/site-data/menuTreks";
import Image from "next/image";
import Link from "next/link";
import { Suspense } from "react";

import { LanguageSwitch } from "@/components/shared/LanguageSwitch";
import { outlineButton, whatsAppButton } from "@/components/ui/buttonStyles";
import { TrailIcon } from "@/components/ui/TrailIcon";
import { WhatsAppLogo } from "@/components/ui/WhatsAppLogo";
import { getTrekCards } from "@/features/home/services/homeRepository";
import { getReviewSettings } from "@/features/home/services/reviewSettingsRepository";
import { trekFacts } from "@/features/home/trekFacts";
import { offeredLanguages, readyLanguages } from "@/features/page-versions/languageVersions";
import { getSiteSettings } from "@/features/site-settings/services/siteSettingsRepository";
import { routesOf } from "@/lib/routes";
import { SITE_NAME } from "@/lib/site";

import { HeaderContactLink } from "./HeaderContactLink";
import { MainNav, MainNavStatic } from "./MainNav";
import { MobileMenu } from "./MobileMenu";
import { NAV_WORDS } from "./navWords";
import { TopStrip } from "./TopStrip";
import type { NavMenu } from "./types";

/**
 * The top of every page (design: booking style): the dark strip, then the header on the paper with the logo, the menu
 * ("Treks" with the main trek first, Blog, About us, Contact) and the WhatsApp number from Site settings. It scrolls away
 * with the page; on a trek page its own section menu is what stays in view. Up to 1000px: the logo, the WhatsApp disc and
 * the menu button, which opens the menu in a panel (MobileMenu) with WhatsApp and email. The language menu sits at the
 * end of the strip and in the panel, for a website with several languages; the links and the treks are the page's
 * language's (a trek not translated yet links to its main language's page and says so).
 */
export const SiteHeader = async () => {
  const [{ language, trekCard, otherTreks }, languages, ready, { profile: reviewPage }] = await Promise.all([getTrekCards(), offeredLanguages(), readyLanguages(), getReviewSettings()]);
  const settings = await getSiteSettings(language);
  const { phoneDisplay, phoneDigits, email, social } = settings;
  // The strip says "on Google": only the website's own review page there, and only a Google one.
  const googlePage = reviewPage?.source === "google" ? { url: reviewPage.url, rating: reviewPage.rating?.value ?? null } : null;
  const routes = routesOf(language);
  const words = NAV_WORDS[language];
  const pageLinks = [
    { href: routes.blogs, label: words.blogs },
    { href: routes.about, label: words.about },
    { href: routes.contact, label: words.contact },
  ];
  const treksMenu: NavMenu = {
    label: words.treks,
    items: toMenuTreks(trekCard, otherTreks).map((trek) => ({ href: trek.href, title: trek.name, text: trekFacts(trek, language), image: trek.image, language: trek.language })),
    more: { href: routes.treks, label: words.allTreks },
  };

  // Every trek's address: "Treks" is marked on each trek's page, in the menu or not.
  const trekHrefs = otherTreks.filter((trek) => trek.hasPage).map((trek) => trek.href);

  return (
    <div className="print:hidden">
      <TopStrip
        language={language}
        email={email}
        phoneDisplay={phoneDisplay}
        phoneDigits={phoneDigits}
        googlePage={googlePage}
        social={social}
        languageSwitch={<LanguageSwitch current={language} languages={languages} ready={ready} tone="dark" />}
      />
      <header className="border-0 border-b border-solid border-line bg-paper">
        <div className="wrap flex h-20 items-center gap-9 max-[1000px]:gap-3">
          <Link href={routes.home} aria-label={words.home(SITE_NAME)} className="inline-flex flex-none">
            <Image src="/brand/logo.png" alt={SITE_NAME} width={400} height={111} sizes="173px" loading="eager" className="h-12 w-auto" />
          </Link>
          {/* The address of a page built on request (a mistyped one) is known only then: its menu starts unmarked. */}
          <Suspense fallback={<MainNavStatic label={words.mainMenu} treks={treksMenu} trekHrefs={trekHrefs} links={pageLinks} />}>
            <MainNav label={words.mainMenu} treks={treksMenu} trekHrefs={trekHrefs} links={pageLinks} />
          </Suspense>
          <div className="ml-auto flex items-center gap-3">
            <div className="flex items-center gap-5 max-[1000px]:gap-3">
              {phoneDisplay && (
                <HeaderContactLink
                  href={getWhatsAppUrl()}
                  label="WhatsApp"
                  value={phoneDisplay}
                  icon={<WhatsAppLogo size={22} />}
                  discClassName="bg-wa text-snow"
                  wordsHiddenClassName="max-[1000px]:sr-only"
                  isNewTab
                />
              )}
              {email && (
                <HeaderContactLink
                  href={getEmailUrl({ subject: words.emailSubject(SITE_NAME) })}
                  label={words.email}
                  value={words.sendMessage}
                  icon={<TrailIcon name="mail" size={20} />}
                  discClassName="bg-forest text-snow"
                  wordsHiddenClassName="max-[1200px]:sr-only"
                />
              )}
            </div>
            <MobileMenu menus={[treksMenu]} links={pageLinks} languageSwitch={<LanguageSwitch current={language} languages={languages} ready={ready} />}>
              {phoneDisplay && (
                <a href={getWhatsAppUrl()} target="_blank" rel="nofollow noopener" className={`${whatsAppButton} w-full`}>
                  <WhatsAppLogo size={20} />
                  WhatsApp {phoneDisplay}
                </a>
              )}
              {email && (
                <a href={getEmailUrl({ subject: words.emailSubject(SITE_NAME) })} rel="nofollow" className={`${outlineButton} w-full`}>
                  <TrailIcon name="mail" />
                  {words.emailUs}
                </a>
              )}
            </MobileMenu>
          </div>
        </div>
      </header>
    </div>
  );
};
