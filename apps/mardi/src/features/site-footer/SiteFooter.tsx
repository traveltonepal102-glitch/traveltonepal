import type { SiteLanguage } from "@ttn/config/siteLanguage";
import { toMenuTreks } from "@ttn/site-data/menuTreks";
import Image from "next/image";
import Link from "next/link";

import { OtherLanguageLabel } from "@/components/shared/OtherLanguageLabel";
import { SocialLinks } from "@/components/shared/SocialLinks";
import { getHomeReviews, getHomeTrekOutline, getTrekCards } from "@/features/home/services/homeRepository";
import { NewsletterBox } from "@/features/newsletter/components/NewsletterBox";
import { getTrekReviewVideos } from "@/features/review-videos/services/reviewVideosRepository";
import { NAV_WORDS } from "@/features/site-header/navWords";
import { getSiteSettings } from "@/features/site-settings/services/siteSettingsRepository";
import { currentLanguage } from "@/lib/i18n/currentLanguage";
import { routesOf } from "@/lib/routes";
import { SITE_NAME } from "@/lib/site";

import { FooterContact } from "./FooterContact";
import { FOOTER_HEADING, FOOTER_LINK, FOOTER_LIST } from "./footerStyles";
import { FOOTER_WORDS } from "./footerWords";

/** A link's `language`: its page's, when it may differ from the page's (a trek not translated yet). */
type FooterColumn = { title: string; links: { label: string; href: string; language?: SiteLanguage }[] };

/**
 * The footer on every page (design: booking style, on night): the logo on a paper plate with what Mardi Trekking is, its
 * social profiles and the newsletter sign-up, the treks with a page (the main trek first), the company's pages, the contact details from Site
 * settings, and the legal line. Details blank in Site settings are left out. The links are the page's language's; a trek
 * not translated yet links to its main language's page and says so.
 */
export const SiteFooter = async () => {
  const language = await currentLanguage();
  const [{ officeAddress, email, phoneDisplay, legalName, licence, social, year }, { trekCard, otherTreks }, trek, reviews] = await Promise.all([
    getSiteSettings(language),
    getTrekCards(),
    getHomeTrekOutline(),
    getHomeReviews(),
  ]);
  const routes = routesOf(language);
  const words = FOOTER_WORDS[language];
  // "Reviews" goes to Home's Google reviews while its main trek shows them, else to its video reviews, else nowhere.
  const hasVideos = trek ? (await getTrekReviewVideos(trek.mainSlug)).length > 0 : false;
  const reviewsAnchor = trek?.showsGoogleReviews && reviews.length > 0 ? "#reviews" : hasVideos ? "#video-reviews" : null;
  const nav = NAV_WORDS[language];
  const legalLinks = [
    { label: words.terms, href: routes.terms },
    { label: words.privacy, href: routes.privacy },
    { label: words.cookies, href: routes.cookies },
    { label: words.impressum, href: routes.impressum },
  ];
  const columns: FooterColumn[] = [
    {
      title: nav.treks,
      links: [...toMenuTreks(trekCard, otherTreks).map((trek) => ({ label: trek.name, href: trek.href, language: trek.language })), { label: nav.allTreks, href: routes.treks }],
    },
    {
      title: words.company,
      links: [
        { label: nav.about, href: routes.about },
        { label: nav.blogs, href: routes.blogs },
        ...(reviewsAnchor ? [{ label: words.reviews, href: `${routes.home}${reviewsAnchor}` }] : []),
        { label: nav.contact, href: routes.contact },
      ],
    },
  ].filter((column) => column.links.length > 0);

  return (
    <footer className="dark-band bg-night pt-12 pb-6 text-on-night-text print:hidden">
      <div className="wrap">
        <div className="grid grid-cols-[minmax(0,1.4fr)_repeat(3,minmax(0,0.8fr))] gap-8 max-[1000px]:grid-cols-2 max-[640px]:grid-cols-1">
          <div>
            <Link href={routes.home} aria-label={nav.home(SITE_NAME)} className="inline-flex rounded-[10px] bg-paper px-3 py-2">
              <Image src="/brand/logo.png" alt={SITE_NAME} width={400} height={111} sizes="159px" className="h-11 w-auto" />
            </Link>
            <p className="mt-3.5 max-w-[34ch] text-small">{words.tagline}</p>
            <SocialLinks
              links={social}
              language={language}
              className="mt-4 gap-2"
              linkClassName="flex size-11 items-center justify-center rounded-full border border-solid border-night-field-line text-on-night-text hover:border-snow hover:text-snow"
            />
            <NewsletterBox />
          </div>
          {columns.map((column) => (
            <nav key={column.title} aria-label={column.title}>
              <p className={FOOTER_HEADING}>{column.title}</p>
              <ul className={FOOTER_LIST}>
                {column.links.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} lang={link.language && link.language !== language ? link.language : undefined} className={FOOTER_LINK}>
                      {link.label}
                    </Link>
                    {link.language && <OtherLanguageLabel itemLanguage={link.language} pageLanguage={language} className="ml-2" />}
                  </li>
                ))}
              </ul>
            </nav>
          ))}
          <FooterContact officeAddress={officeAddress} licence={licence} email={email} phoneDisplay={phoneDisplay} language={language} />
        </div>

        <div className="mt-9 flex flex-wrap justify-between gap-3 border-0 border-t border-solid border-night-line pt-4.5 text-fine text-on-night-muted">
          <p>{`© ${year} ${legalName || SITE_NAME}`}</p>
          <nav aria-label={words.legal}>
            <ul className="flex flex-wrap gap-x-4.5 gap-y-1.5">
              {legalLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="inline-flex min-h-6 items-center text-on-night-muted no-underline hover:text-snow hover:underline hover:underline-offset-3"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </div>
    </footer>
  );
};
