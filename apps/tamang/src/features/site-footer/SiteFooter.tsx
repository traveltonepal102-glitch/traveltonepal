import type { SiteLanguage } from "@ttn/config/siteLanguage";
import Image from "next/image";
import Link from "next/link";

import { OtherLanguageLabel } from "@/components/shared/OtherLanguageLabel";
import { ABOUT_SECTIONS } from "@/features/about/sections";
import { SECTION_IDS } from "@/features/home/components/sectionIds";
import { getGuideLists, getHomeTrekOutline } from "@/features/home/services/homeRepository";
import { legalPagesIn } from "@/features/legal/legalPages";
import { NAV_WORDS } from "@/features/site-header/navWords";
import { getSiteSettings } from "@/features/site-settings/services/siteSettingsRepository";
import { routesOf } from "@/lib/routes";
import { SITE_NAME } from "@/lib/site";
import { currentLanguage } from "@/lib/i18n/currentLanguage";

import { FOOTER_HEADING, FOOTER_LINK } from "./footerStyles";
import { FOOTER_WORDS } from "./footerWords";
import { FooterSocial } from "./FooterSocial";

/** `language`: the linked page's, when it may differ from the page's (a guide not translated yet). */
type FooterColumn = { title: string; links: { label: string; href: string; language?: SiteLanguage }[] };

/**
 * The footer (design: every board): on charcoal, the reversed logo with its line and the social profiles from Site
 * settings, then the trek's parts on the home page, the newest travel guides and the company's pages; the copyright
 * line with the company's name from Site settings and the legal pages at the bottom. In the page's language.
 */
export const SiteFooter = async () => {
  const [{ social, legalName, year }, language, trek, { latestGuides }] = await Promise.all([getSiteSettings(), currentLanguage(), getHomeTrekOutline(), getGuideLists()]);
  const routes = routesOf(language);
  const nav = NAV_WORDS[language];
  const words = FOOTER_WORDS[language];
  // The trek's parts that its page shows (the price card is always there).
  const trekLinks = trek
    ? [
        ...(trek.sections.includes("itinerary") ? [{ label: words.itinerary, href: `${routes.home}#${SECTION_IDS.itinerary}` }] : []),
        { label: words.price, href: `${routes.home}#price` },
        ...(trek.sections.includes("route_map") ? [{ label: words.routeMap, href: `${routes.home}#${SECTION_IDS.route_map}` }] : []),
        ...(trek.sections.includes("faq") ? [{ label: words.faq, href: `${routes.home}#${SECTION_IDS.faq}` }] : []),
      ]
    : [];
  const columns: FooterColumn[] = [
    ...(trekLinks.length > 0 ? [{ title: words.theTrek, links: trekLinks }] : []),
    {
      title: words.guides,
      links: [...latestGuides.slice(0, 2).map((guide) => ({ label: guide.title, href: guide.href, language: guide.language })), { label: words.allGuides, href: routes.blogs }],
    },
    {
      title: words.company,
      links: [
        { label: nav.about, href: routes.about },
        { label: words.team, href: `${routes.about}#${ABOUT_SECTIONS.team}` },
        { label: nav.contact, href: routes.contact },
        { label: words.impressum, href: routes.impressum },
      ],
    },
  ];

  return (
    <footer className="bg-night text-[15px] leading-[1.65] text-on-night-muted print:hidden">
      <div className="wrap grid grid-cols-[minmax(0,1.5fr)_repeat(3,minmax(0,1fr))] gap-8 pt-13 pb-9 max-[1099px]:grid-cols-2 max-[599px]:grid-cols-1">
        <div className="flex flex-col gap-3.5">
          <Link href={routes.home} aria-label={nav.home(SITE_NAME)} className="self-start">
            <Image src="/brand/logo-reversed.png" alt={SITE_NAME} width={960} height={132} sizes="220px" className="block h-auto w-55" />
          </Link>
          <p className="m-0 max-w-75">{words.tagline}</p>
          <FooterSocial social={social} label={words.social} />
        </div>
        {columns.map((column) => (
          <nav key={column.title} aria-label={column.title} className="flex min-w-0 flex-col">
            <h2 className={FOOTER_HEADING}>{column.title}</h2>
            <ul className="m-0 flex list-none flex-col p-0">
              {column.links.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} lang={link.language && link.language !== language ? link.language : undefined} className={`${FOOTER_LINK} gap-2`}>
                    {link.label}
                    {link.language && <OtherLanguageLabel itemLanguage={link.language} pageLanguage={language} className="flex-none" />}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>
      <div className="wrap flex flex-wrap justify-between gap-x-5 gap-y-2 border-0 border-t border-solid border-night-line pt-4.5 pb-5.5 text-[13px]">
        <p className="m-0">{words.copyright(year, SITE_NAME, legalName)}</p>
        <nav aria-label={words.legal} className="flex flex-wrap gap-x-4.5 gap-y-1">
          {legalPagesIn(language).map((page) => (
            <Link key={page.slug} href={page.path} className="inline-flex min-h-6 items-center text-on-night-muted hover:text-snow">
              {page.label}
            </Link>
          ))}
        </nav>
      </div>
    </footer>
  );
};
