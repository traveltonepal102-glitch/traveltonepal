import { getEmailUrl, getWhatsAppUrl } from "@ttn/config/contact";
import type { SiteLanguage } from "@ttn/config/siteLanguage";
import Image from "next/image";
import Link from "next/link";

import { outlineOnDarkButton, whatsAppButton } from "@/components/ui/buttonStyles";
import { TrailIcon } from "@/components/ui/TrailIcon";
import { WhatsAppLogo } from "@/components/ui/WhatsAppLogo";
import { showsGoogleReviews } from "@/features/home/reviewsSlot";
import { getHomeReviews, getHomeTrekOutline } from "@/features/home/services/homeRepository";
import type { HomeSectionKey } from "@/features/home/types";
import { getSiteSettings } from "@/features/site-settings/services/siteSettingsRepository";
import { currentLanguage } from "@/lib/i18n/currentLanguage";
import { routesOf } from "@/lib/routes";
import type { SiteRoutes } from "@/lib/routes";
import { SITE_NAME } from "@/lib/site";

import { FOOTER_WORDS } from "./footerWords";

/** A link; one with `section` jumps to that part of the home page, so it is shown only while the main trek has that part. */
type FooterLink = { label: string; href: string; section?: HomeSectionKey };

type FooterWords = (typeof FOOTER_WORDS)[SiteLanguage];

/** The footer's columns, at the page language's addresses and in its words. */
const columnsOf = (routes: SiteRoutes, words: FooterWords): { title: string; links: FooterLink[] }[] => [
  {
    title: words.theTrek,
    links: [
      { label: words.itinerary, href: `${routes.home}#itinerary`, section: "itinerary" },
      { label: words.prices, href: `${routes.home}#pricing`, section: "pricing" },
      { label: words.inclusions, href: `${routes.home}#inclusions`, section: "inclusions" },
      { label: words.questions, href: `${routes.home}#faq`, section: "faq" },
    ],
  },
  {
    title: words.company,
    links: [
      { label: words.about, href: routes.about },
      { label: words.contact, href: routes.contact },
      { label: words.blogs, href: routes.blogs },
      { label: words.reviews, href: `${routes.home}#reviews`, section: "reviews" },
    ],
  },
  {
    title: words.usefulLinks,
    links: [
      { label: words.terms, href: routes.terms },
      { label: words.privacy, href: routes.privacy },
      { label: words.impressum, href: routes.impressum },
      { label: words.cookies, href: routes.cookies },
    ],
  },
];

/** The footer: the website's details (those filled in), its links, and the way to ask. */
export const SiteFooter = async () => {
  const [language, trek, reviews] = await Promise.all([currentLanguage(), getHomeTrekOutline(), getHomeReviews()]);
  const { officeAddress, officeHours, legalName, licence, panNumber, social, year } = await getSiteSettings(language);
  const words = FOOTER_WORDS[language];
  // "Reviews" jumps to the Google reviews: left out while the main trek hides them or there are none.
  const hasSection = (section: HomeSectionKey) => (section === "reviews" ? showsGoogleReviews(trek, reviews) : Boolean(trek?.sections.includes(section)));
  const columns = columnsOf(routesOf(language), words).map((column) => ({ ...column, links: column.links.filter((link) => !link.section || hasSection(link.section)) })).filter((column) => column.links.length > 0);
  const legalLine = [`© ${year} ${SITE_NAME}`, legalName, licence && words.licence(licence), panNumber && words.pan(panNumber)].filter(Boolean).join(" · ");

  return (
    <footer className="bg-forest-deep text-[15px] leading-6 text-on-forest-muted print:hidden">
      <div className="wrap flex flex-col gap-9 pt-14 pb-7">
        <div className="flex flex-wrap gap-10">
          <div className="flex flex-[1_1_260px] flex-col gap-3.5">
            <Image src="/brand/logo-footer.png" alt={SITE_NAME} width={1999} height={1884} sizes="150px" className="h-auto w-37.5" />
            <p>{words.tagline}</p>
            {officeAddress && (
              <p className="flex items-start gap-2">
                <TrailIcon name="pin" className="mt-0.75 text-saffron" />
                <span>
                  {officeAddress}
                  <br />
                  {officeHours}
                </span>
              </p>
            )}
          </div>
          {columns.map((column) => (
            <nav key={column.title} aria-label={column.title} className="flex flex-[1_1_150px] flex-col sm:gap-2">
              <span className="text-eyebrow font-semibold tracking-[0.12em] text-saffron uppercase">{column.title}</span>
              {column.links.map((link) => (
                <Link key={link.label} href={link.href} className="py-2 text-on-forest-muted no-underline hover:text-snow sm:py-0.5">
                  {link.label}
                </Link>
              ))}
            </nav>
          ))}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3.5 rounded-[14px] bg-white/6 px-6 py-5">
          <span className="font-display text-[22px] leading-7 font-semibold text-snow">{words.askTitle}</span>
          <span className="flex flex-wrap gap-3">
            <a href={getWhatsAppUrl()} rel="nofollow" className={`${whatsAppButton} min-h-11 rounded-full`}>
              <WhatsAppLogo />
              WhatsApp
            </a>
            <a href={getEmailUrl()} rel="nofollow" className={`${outlineOnDarkButton} min-h-11 rounded-full`}>
              {words.email}
            </a>
          </span>
        </div>

        <div className="flex flex-wrap justify-between gap-3 text-sm leading-5">
          <span>{legalLine}</span>
          {social.length > 0 && (
            <span className="flex flex-wrap gap-4">
              {social.map((link) => (
                <a key={link.label} href={link.href} rel="noopener noreferrer" className="inline-flex min-h-10 items-center text-on-forest-muted hover:text-snow sm:min-h-6">
                  {link.label}
                </a>
              ))}
            </span>
          )}
        </div>
      </div>
    </footer>
  );
};
