import Image from "next/image";
import Link from "next/link";

import { EmailLink, ViberLink, WhatsAppLink } from "@/components/shared/ContactLinks";
import { getHomeData } from "@/features/home/services/homeRepository";
import { trekFacts } from "@/features/home/trekFacts";
import { getSiteSettings } from "@/features/site-settings/services/siteSettingsRepository";
import { ROUTES } from "@/lib/routes";
import { SITE_NAME } from "@/lib/site";

import { MobileMenu } from "./MobileMenu";
import { NavDropdown } from "./NavDropdown";
import { TopStrip } from "./TopStrip";
import type { NavMenu } from "./types";

const NAV_LINK = "inline-flex min-h-11 items-center text-[15px] font-medium whitespace-nowrap text-ink no-underline hover:text-rust";
/** The pages after the "Treks" menu (design: the trip page's header, without "Reviews" since 2026-11-28). */
const NAV_LINKS = [
  { href: ROUTES.blogs, label: "Langtang guides" },
  { href: ROUTES.about, label: "About us" },
  { href: ROUTES.contact, label: "Contact" },
] as const;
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
  const [settings, { trekCard, otherTreks }] = await Promise.all([getSiteSettings(), getHomeData()]);
  const { email, phoneDigits } = settings;
  const treksMenu: NavMenu = {
    label: "Treks",
    items: [...(trekCard ? [trekCard] : []), ...otherTreks]
      .filter((trek) => trek.hasPage)
      .map((trek) => ({ href: trek.href, title: trek.name, text: trekFacts(trek), image: trek.image })),
    more: { href: ROUTES.treks, label: "View all treks" },
    heading: "Our Langtang treks",
  };

  return (
    <>
      <TopStrip settings={settings} />
      <header className="relative z-30 border-0 border-b border-solid border-line bg-snow">
        <div className="wrap flex min-h-19 items-center justify-between gap-4 py-2">
          <Link href={ROUTES.home} aria-label={`${SITE_NAME}, home`} className="inline-flex flex-none">
            <Image src="/brand/logo.png" alt={SITE_NAME} width={424} height={112} sizes="(min-width: 640px) 204px, 167px" loading="eager" className="h-11 w-auto sm:h-13.5" />
          </Link>
          <nav aria-label="Main" className="flex items-center gap-6.5 max-[1099px]:hidden">
            <NavDropdown {...treksMenu} />
            {NAV_LINKS.map((link) => (
              <Link key={link.href} href={link.href} className={NAV_LINK}>
                {link.label}
              </Link>
            ))}
          </nav>
          <div className="flex items-center gap-2 print:hidden">
            <span className="flex gap-2 max-[599px]:hidden">
              <WhatsAppLink phoneDigits={phoneDigits} className={HEADER_BUTTON}>
                <span>WhatsApp</span>
              </WhatsAppLink>
              <ViberLink phoneDigits={phoneDigits} className={HEADER_BUTTON}>
                <span>Viber</span>
              </ViberLink>
              <EmailLink email={email} className={HEADER_BUTTON}>
                <span>Email</span>
              </EmailLink>
            </span>
            <MobileMenu menus={[treksMenu]} links={NAV_LINKS}>
              <WhatsAppLink phoneDigits={phoneDigits} className="flex-[1_1_140px]">
                WhatsApp
              </WhatsAppLink>
              <ViberLink phoneDigits={phoneDigits} className="flex-[1_1_140px]">
                Viber
              </ViberLink>
              <EmailLink email={email} className="flex-[1_1_140px]">
                Email
              </EmailLink>
            </MobileMenu>
          </div>
        </div>
        <div aria-hidden="true" className="tail-stripe h-1" />
      </header>
    </>
  );
};
