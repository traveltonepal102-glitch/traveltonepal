import { getWhatsAppUrl } from "@ttn/config/contact";
import Image from "next/image";
import Link from "next/link";

import { primaryButton } from "@/components/ui/buttonStyles";
import { WhatsAppLogo } from "@/components/ui/WhatsAppLogo";
import { getHomeData } from "@/features/home/services/homeRepository";
import { trekFacts } from "@/features/home/trekFacts";
import { getSiteSettings } from "@/features/site-settings/services/siteSettingsRepository";
import { ROUTES } from "@/lib/routes";
import { SITE_NAME } from "@/lib/site";

import { MobileMenu } from "./MobileMenu";
import { NavDropdown } from "./NavDropdown";
import type { NavMenu } from "./types";

const NAV_LINK = "inline-flex min-h-11 items-center px-1 text-[15px] font-medium whitespace-nowrap text-ink no-underline hover:text-rust";
const PAGE_LINKS = [
  { href: ROUTES.blogs, label: "Travel guides" },
  { href: ROUTES.about, label: "About us" },
  { href: ROUTES.contact, label: "Contact" },
] as const;

/**
 * The header (design: canvas "Trek Langtang Website", every board's header): a white bar that stays at the top, with the
 * logo, the menu ("Treks" with the main trek first, Travel guides, About us, Contact) and "Book this trek". Below the
 * width the menu needs (1100px): the logo, "Book this trek" and the menu button, which opens the menu and the WhatsApp
 * number in a panel (MobileMenu).
 */
export const SiteHeader = async () => {
  const [{ phoneDisplay }, { trekCard, otherTreks }] = await Promise.all([getSiteSettings(), getHomeData()]);
  const treksMenu: NavMenu = {
    label: "Treks",
    items: [...(trekCard ? [trekCard] : []), ...otherTreks]
      .filter((trek) => trek.hasPage)
      .map((trek) => ({ href: trek.href, title: trek.name, text: trekFacts(trek), image: trek.image })),
    more: { href: ROUTES.treks, label: "View all treks" },
    heading: "Our Langtang treks",
  };

  return (
    <header className="sticky top-0 z-30 border-0 border-b border-solid border-line bg-snow print:static">
      <div className="wrap flex min-h-19 items-center gap-x-2 gap-y-3 py-3 min-[1100px]:gap-x-9">
        <Link href={ROUTES.home} aria-label={`${SITE_NAME}, home`} className="inline-flex flex-none">
          <Image src="/brand/logo.png" alt={SITE_NAME} width={424} height={112} sizes="(min-width: 640px) 197px, 152px" loading="eager" className="h-10 w-auto sm:h-13" />
        </Link>
        <nav aria-label="Main" className="flex flex-auto items-center gap-6.5 max-[1099px]:hidden">
          <NavDropdown {...treksMenu} />
          {PAGE_LINKS.map((link) => (
            <Link key={link.href} href={link.href} className={NAV_LINK}>
              {link.label}
            </Link>
          ))}
        </nav>
        <div className="ml-auto flex items-center gap-2 print:hidden">
          {/* Below 380px it would crowd the logo: the menu has it. */}
          <Link href={ROUTES.book} className={`${primaryButton} min-h-12 whitespace-nowrap max-sm:px-3 max-sm:text-[15px] max-[379px]:hidden`}>
            Book this trek
          </Link>
          <MobileMenu menus={[treksMenu]} links={PAGE_LINKS}>
            {phoneDisplay && (
              <a href={getWhatsAppUrl()} target="_blank" rel="nofollow noopener" className="inline-flex min-h-13 items-center gap-2.5 font-bold text-glacier-deep no-underline hover:text-ink">
                <WhatsAppLogo size={20} />
                WhatsApp {phoneDisplay}
              </a>
            )}
            <Link href={ROUTES.book} className={`${primaryButton} w-full`}>
              Book this trek
            </Link>
          </MobileMenu>
        </div>
      </div>
    </header>
  );
};
