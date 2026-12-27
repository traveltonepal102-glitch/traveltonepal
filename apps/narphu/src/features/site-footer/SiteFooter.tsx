import { toMenuTreks } from "@ttn/site-data/menuTreks";
import Image from "next/image";
import type { SiteLanguage } from "@ttn/config/siteLanguage";
import Link from "next/link";

import { OtherLanguageLabel } from "@/components/shared/OtherLanguageLabel";

import { showsGoogleReviews } from "@/features/home/reviewsSlot";
import { getGuideLists, getHomeReviews, getHomeTrekOutline, getTrekCards } from "@/features/home/services/homeRepository";
import { NewsletterBox } from "@/features/newsletter/components/NewsletterBox";
import { getSiteSettings } from "@/features/site-settings/services/siteSettingsRepository";
import { currentLanguage } from "@/lib/i18n/currentLanguage";
import { routesOf } from "@/lib/routes";
import { SITE_NAME } from "@/lib/site";

import { NAV_WORDS } from "@/features/site-header/navWords";

import { FooterContact } from "./FooterContact";
import { FOOTER_WORDS } from "./footerWords";
import { FOOTER_HEADING, FOOTER_LINK } from "./footerStyles";
import { MountainRidge } from "./MountainRidge";

/** A link's `language`: its page's, when it may differ from the page's (a trek or blog not translated yet). */
type FooterColumn = { title: string; links: { label: string; href: string; language?: SiteLanguage }[] };

/**
 * The footer (design: Footer): mountain ridges, then on the dark ink ground the logo, a line about the company and the
 * newsletter on the left; the treks, the latest blogs and the company's pages, the office, the ways to reach us and the
 * social links on the right; the legal line and links at the bottom. Details blank in Site settings are left out. The
 * links are the page's language's; a trek or blog not translated yet links to its main language's page and says so.
 */
export const SiteFooter = async () => {
  const language = await currentLanguage();
  const [{ officeAddress, officeHours, email, phoneDisplay, legalName, licence, social, year }, { trekCard, otherTreks }, trek, { latestGuides }, reviews] = await Promise.all([
    getSiteSettings(language),
    getTrekCards(),
    getHomeTrekOutline(),
    getGuideLists(),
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
    { title: words.treks, links: [...toMenuTreks(trekCard, otherTreks).map((trek) => ({ label: trek.name, href: trek.href, language: trek.language })), { label: nav.allTreks, href: routes.treks }] },
    { title: words.planYourTrek, links: latestGuides.slice(0, 5).map((guide) => ({ label: guide.title, href: guide.href, language: guide.language })) },
    {
      title: words.company,
      links: [
        { label: nav.about, href: routes.about },
        // Jumps to the Google reviews: left out while the main trek hides them or there are none.
        ...(showsGoogleReviews(trek, reviews) ? [{ label: words.reviews, href: `${routes.home}#reviews` }] : []),
        { label: nav.blogs, href: routes.blogs },
        { label: nav.contact, href: routes.contact },
      ],
    },
  ].filter((column) => column.links.length > 0);
  const legalLine = [`© ${year} ${legalName || SITE_NAME}`, licence && words.licence(licence)].filter(Boolean).join(" · ");

  return (
    <footer className="text-base leading-6.5 text-on-maroon-muted print:hidden">
      <MountainRidge />
      <div className="bg-ink">
        <div className="wrap flex flex-wrap gap-14 pt-14">
          <div className="flex max-w-120 flex-[1_1_380px] flex-col gap-7">
            <Link href={routes.home} aria-label={nav.home(SITE_NAME)} className="self-start">
              <Image src="/brand/logo-footer.png" alt={SITE_NAME} width={521} height={157} sizes="186px" className="h-14 w-auto" />
            </Link>
            <p>{words.tagline}</p>
            <NewsletterBox />
          </div>

          <div className="flex min-w-0 flex-[999_1_560px] flex-col gap-10">
            <div className="grid gap-8 sm:grid-cols-[repeat(auto-fit,minmax(180px,1fr))]">
              {columns.map((column) => (
                <nav key={column.title} aria-label={column.title}>
                  <h2 className={FOOTER_HEADING}>{column.title}</h2>
                  <ul className="m-0 flex list-none flex-col gap-3.5 p-0">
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
            </div>

            <div className="h-px bg-white/14" />

            <FooterContact language={language} officeAddress={officeAddress} officeHours={officeHours} email={email} phoneDisplay={phoneDisplay} social={social} />
          </div>
        </div>

        <div className="wrap pt-12 pb-8">
          <div className="flex flex-wrap justify-between gap-x-6 gap-y-3 border-0 border-t border-solid border-white/14 pt-6 text-sm leading-5 text-on-ink-muted">
            <p>{legalLine}</p>
            <nav aria-label={words.legal} className="flex flex-wrap gap-x-5 gap-y-1.5">
              {legalLinks.map((link) => (
                <Link key={link.href} href={link.href} className="inline-flex min-h-6 items-center text-on-ink-label no-underline hover:text-saffron">
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>
        </div>
      </div>
    </footer>
  );
};
