import type { SiteLanguage } from "@ttn/config/siteLanguage";
import { toMenuTreks } from "@ttn/site-data/menuTreks";
import Image from "next/image";
import Link from "next/link";

import { OtherLanguageLabel } from "@/components/shared/OtherLanguageLabel";
import { ABOUT_SECTIONS } from "@/features/about/sections";
import { getGuideLists, getTrekCards } from "@/features/home/services/homeRepository";
import { legalPagesIn } from "@/features/legal/legalPages";
import { NAV_WORDS } from "@/features/site-header/navWords";
import { getSiteSettings } from "@/features/site-settings/services/siteSettingsRepository";
import { routesOf } from "@/lib/routes";
import { SITE_NAME } from "@/lib/site";

import { FooterContact } from "./FooterContact";
import { FOOTER_HEADING, FOOTER_LINK } from "./footerStyles";
import { FOOTER_WORDS } from "./footerWords";

/** `language`: the linked page's, when it may differ from the page's (a trek or blog not translated yet). */
type FooterColumn = { title: string; links: { label: string; href: string; language?: SiteLanguage }[] };

/**
 * The footer (design: Home, footer): the tail stripe on Himalayan night, then the reversed logo and its line, the treks,
 * the latest Langtang guides, the company's pages and where to visit us (from Site settings, each left out while
 * blank) in five columns; the legal line and links at the bottom. In the page's language.
 */
export const SiteFooter = async () => {
  const [{ officeAddress, officeHours, social, year }, { language, trekCard, otherTreks }, { latestGuides }] = await Promise.all([getSiteSettings(), getTrekCards(), getGuideLists()]);
  const routes = routesOf(language);
  const nav = NAV_WORDS[language];
  const words = FOOTER_WORDS[language];
  const columns: FooterColumn[] = [
    {
      title: words.treks,
      links: [
        ...toMenuTreks(trekCard, otherTreks).map((trek) => ({ label: trek.name, href: trek.href, language: trek.language })),
        { label: nav.allTreks, href: routes.treks },
      ],
    },
    {
      title: words.blogs,
      links: [...latestGuides.slice(0, 4).map((guide) => ({ label: guide.title, href: guide.href, language: guide.language })), { label: words.allBlogs, href: routes.blogs }],
    },
    {
      title: words.company,
      links: [
        { label: nav.about, href: routes.about },
        { label: words.team, href: `${routes.about}#${ABOUT_SECTIONS.team}` },
        { label: words.reviews, href: `${routes.home}#reviews` },
        { label: nav.contact, href: routes.contact },
      ],
    },
  ];

  return (
    <footer className="bg-night text-sm leading-normal text-on-night-muted print:hidden">
      <div aria-hidden="true" className="tail-stripe h-1" />
      <div className="wrap grid grid-cols-[minmax(0,1.4fr)_repeat(4,minmax(0,1fr))] gap-8 pt-11 pb-7 max-[1099px]:grid-cols-2 max-[599px]:grid-cols-1">
        <div className="flex flex-col gap-3">
          <Link href={routes.home} aria-label={nav.home(SITE_NAME)} className="self-start">
            <Image src="/brand/logo-reversed.png" alt={SITE_NAME} width={814} height={224} sizes="204px" className="h-14 w-auto" />
          </Link>
          <p className="max-w-60">{words.tagline}</p>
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
        <div className="flex min-w-0 flex-col">
          <h2 className={FOOTER_HEADING}>{words.visitUs}</h2>
          <FooterContact officeAddress={officeAddress} officeHours={officeHours} social={social} />
        </div>
      </div>
      <div className="wrap flex flex-wrap justify-between gap-3 pb-6.5 text-[13px]">
        <p>
          © {year} {SITE_NAME}
        </p>
        <nav aria-label={words.legal} className="flex flex-wrap gap-x-4 gap-y-1">
          {legalPagesIn(language).map((page) => (
            <Link key={page.slug} href={page.path} className="inline-flex min-h-6 items-center text-on-night-muted no-underline hover:text-snow">
              {page.label}
            </Link>
          ))}
        </nav>
      </div>
    </footer>
  );
};
