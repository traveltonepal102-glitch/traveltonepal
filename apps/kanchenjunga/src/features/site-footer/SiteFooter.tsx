import type { SiteLanguage } from "@ttn/config/siteLanguage";
import { toMenuTreks } from "@ttn/site-data/menuTreks";
import Link from "next/link";

import { BrandLogo } from "@/components/shared/BrandLogo";
import { OtherLanguageLabel } from "@/components/shared/OtherLanguageLabel";
import { SocialIcon } from "@/components/ui/SocialIcon";
import { showsGoogleReviews } from "@/features/home/reviewsSlot";
import { getHomeReviews, getHomeTrekOutline, getTrekCards } from "@/features/home/services/homeRepository";
import { NAV_WORDS } from "@/features/site-header/navWords";
import { getSiteSettings } from "@/features/site-settings/services/siteSettingsRepository";
import { currentLanguage } from "@/lib/i18n/currentLanguage";
import { routesOf } from "@/lib/routes";
import { SITE_NAME } from "@/lib/site";

import { FooterContact } from "./FooterContact";
import { FOOTER_HEADING, FOOTER_LINK } from "./footerStyles";
import { FOOTER_WORDS } from "./footerWords";

/** A link's `language`: its page's, when it may differ from the page's (a trek not translated yet). */
type FooterColumn = { title: string; links: { label: string; href: string; language?: SiteLanguage }[] };

/**
 * The footer (design: Footer): on charcoal, the white primary logo with its tagline, a line about the company and the
 * social profiles on the left; the treks, the company's pages and the ways to reach us on the right; the legal line and
 * links at the bottom. Details blank in Site settings are left out. The links are the page's language's; a trek not
 * translated yet links to its main language's page and says so.
 */
export const SiteFooter = async () => {
  const language = await currentLanguage();
  const [{ officeAddress, officeHours, email, phoneDisplay, legalName, licence, social, year }, { trekCard, otherTreks }, trek, reviews] = await Promise.all([
    getSiteSettings(language),
    getTrekCards(),
    getHomeTrekOutline(),
    getHomeReviews(),
  ]);
  const routes = routesOf(language);
  const words = FOOTER_WORDS[language];
  const nav = NAV_WORDS[language];
  const legalLinks = [
    { label: words.terms, href: routes.terms },
    { label: words.privacy, href: routes.privacy },
    { label: words.impressum, href: routes.impressum },
    { label: words.cookies, href: routes.cookies },
  ];
  const columns: FooterColumn[] = [
    { title: words.treks, links: [...toMenuTreks(trekCard, otherTreks).map((other) => ({ label: other.name, href: other.href, language: other.language })), { label: nav.allTreks, href: routes.treks }] },
    {
      title: words.company,
      links: [
        { label: nav.blogs, href: routes.blogs },
        { label: nav.about, href: routes.about },
        // Jumps to the Google reviews: left out while the main trek hides them or there are none.
        ...(showsGoogleReviews(trek, reviews) ? [{ label: words.reviews, href: `${routes.home}#reviews` }] : []),
        { label: nav.contact, href: routes.contact },
      ],
    },
  ].filter((column) => column.links.length > 0);
  const legalLine = [`© ${year} ${SITE_NAME}`, legalName, licence && words.licence(licence)].filter(Boolean).join(" · ");

  return (
    <footer className="bg-charcoal pt-18 text-base leading-6.5 text-white print:hidden">
      <div className="wrap flex flex-wrap gap-x-14 gap-y-12">
        <div className="flex max-w-95 min-w-0 flex-[1_1_300px] flex-col">
          <Link href={routes.home} aria-label={nav.home(SITE_NAME)} className="self-start no-underline">
            <BrandLogo tone="white" tagline={words.logoLine} className="w-72 max-w-full" />
          </Link>
          <p className="mt-6.5 leading-7 text-white/78">{words.tagline}</p>
          {social.length > 0 && (
            <ul aria-label={words.follow} className="m-0 mt-5.5 flex list-none flex-wrap gap-2.5 p-0">
              {social.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={link.label}
                    className="inline-flex size-11 items-center justify-center rounded-full border border-solid border-white/30 text-white hover:border-white hover:bg-white/10 hover:text-white"
                  >
                    <SocialIcon label={link.label} />
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="grid min-w-0 flex-[999_1_560px] gap-8 sm:grid-cols-3">
          {columns.map((column) => (
            <nav key={column.title} aria-label={column.title}>
              <h2 className={FOOTER_HEADING}>{column.title}</h2>
              <ul className="m-0 flex list-none flex-col gap-3 p-0">
                {column.links.map((link) => (
                  <li key={link.href} className="flex flex-wrap items-center gap-2">
                    <Link href={link.href} lang={link.language && link.language !== language ? link.language : undefined} className={FOOTER_LINK}>
                      {link.label}
                    </Link>
                    {link.language && <OtherLanguageLabel itemLanguage={link.language} pageLanguage={language} />}
                  </li>
                ))}
              </ul>
            </nav>
          ))}
          <FooterContact language={language} officeAddress={officeAddress} officeHours={officeHours} email={email} phoneDisplay={phoneDisplay} />
        </div>
      </div>

      <div className="wrap mt-16">
        <div className="flex flex-wrap justify-between gap-x-6 gap-y-3 border-0 border-t border-solid border-white/16 py-6.5 text-sm leading-5 text-on-charcoal-muted">
          <p>{legalLine}</p>
          <nav aria-label={words.legal} className="flex flex-wrap gap-x-5 gap-y-1.5">
            {legalLinks.map((link) => (
              <Link key={link.href} href={link.href} className="inline-flex min-h-6 items-center text-on-charcoal-label no-underline hover:text-white">
                {link.label}
              </Link>
            ))}
          </nav>
        </div>
      </div>
    </footer>
  );
};
