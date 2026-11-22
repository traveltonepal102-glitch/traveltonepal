import { getEmailUrl, getWhatsAppUrl } from "@ttn/config/contact";
import Image from "next/image";
import Link from "next/link";
import { Suspense } from "react";

import { outlineButton, whatsAppButton } from "@/components/ui/buttonStyles";
import { TrailIcon } from "@/components/ui/TrailIcon";
import { WhatsAppLogo } from "@/components/ui/WhatsAppLogo";
import { getHomeData } from "@/features/home/services/homeRepository";
import { trekFacts } from "@/features/home/trekFacts";
import { getSiteSettings } from "@/features/site-settings/services/siteSettingsRepository";
import { ROUTES } from "@/lib/routes";
import { SITE_NAME } from "@/lib/site";

import { HeaderContactLink } from "./HeaderContactLink";
import { MainNav, MainNavStatic } from "./MainNav";
import { MobileMenu } from "./MobileMenu";
import { TopStrip } from "./TopStrip";
import type { NavMenu } from "./types";

const PAGE_LINKS = [
  { href: ROUTES.blogs, label: "Blog" },
  { href: ROUTES.about, label: "About us" },
  { href: ROUTES.contact, label: "Contact" },
] as const;

/**
 * The top of every page (design: booking style): the dark strip, then the header on the paper with the logo, the menu
 * ("Treks" with the main trek first, Blog, About us, Contact) and the WhatsApp number from Site settings. It scrolls away
 * with the page; on a trek page its own section menu is what stays in view. Up to 1000px: the logo, the WhatsApp disc and
 * the menu button, which opens the menu in a panel (MobileMenu) with WhatsApp and email.
 */
export const SiteHeader = async () => {
  const [settings, { trekCard, otherTreks, rating }] = await Promise.all([getSiteSettings(), getHomeData()]);
  const { phoneDisplay, phoneDigits, email, googleProfileUrl, social } = settings;
  const treksMenu: NavMenu = {
    label: "Treks",
    items: [...(trekCard ? [trekCard] : []), ...otherTreks]
      .filter((trek) => trek.hasPage)
      .map((trek) => ({ href: trek.href, title: trek.name, text: trekFacts(trek), image: trek.image })),
  };

  return (
    <div className="print:hidden">
      <TopStrip email={email} phoneDisplay={phoneDisplay} phoneDigits={phoneDigits} rating={rating} googleProfileUrl={googleProfileUrl} social={social} />
      <header className="border-0 border-b border-solid border-line bg-paper">
        <div className="wrap flex h-20 items-center gap-9 max-[1000px]:gap-3">
          <Link href={ROUTES.home} aria-label={`${SITE_NAME}, home`} className="inline-flex flex-none">
            <Image src="/brand/logo.png" alt={SITE_NAME} width={400} height={111} sizes="173px" loading="eager" className="h-12 w-auto" />
          </Link>
          {/* The address of a page built on request (a mistyped one) is known only then: its menu starts unmarked. */}
          <Suspense fallback={<MainNavStatic treks={treksMenu} links={PAGE_LINKS} />}>
            <MainNav treks={treksMenu} links={PAGE_LINKS} />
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
                  href={getEmailUrl({ subject: `Planning a trek with ${SITE_NAME}` })}
                  label="Email"
                  value="Send a message"
                  icon={<TrailIcon name="mail" size={20} />}
                  discClassName="bg-forest text-snow"
                  wordsHiddenClassName="max-[1200px]:sr-only"
                />
              )}
            </div>
            <MobileMenu menus={[treksMenu]} links={PAGE_LINKS}>
              {phoneDisplay && (
                <a href={getWhatsAppUrl()} target="_blank" rel="nofollow noopener" className={`${whatsAppButton} w-full`}>
                  <WhatsAppLogo size={20} />
                  WhatsApp {phoneDisplay}
                </a>
              )}
              {email && (
                <a href={getEmailUrl({ subject: `Planning a trek with ${SITE_NAME}` })} rel="nofollow" className={`${outlineButton} w-full`}>
                  <TrailIcon name="mail" />
                  Email us
                </a>
              )}
            </MobileMenu>
          </div>
        </div>
      </header>
    </div>
  );
};
