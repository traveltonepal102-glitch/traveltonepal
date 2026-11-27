import Image from "next/image";
import Link from "next/link";

import { getHomeData } from "@/features/home/services/homeRepository";
import { getSiteSettings } from "@/features/site-settings/services/siteSettingsRepository";
import { ROUTES, pagePath } from "@/lib/routes";
import { SITE_NAME } from "@/lib/site";

import { FooterContact } from "./FooterContact";
import { FOOTER_HEADING, FOOTER_LINK } from "./footerStyles";

type FooterColumn = { title: string; links: { label: string; href: string }[] };

const LEGAL_LINKS = [
  { label: "Terms", href: ROUTES.terms },
  { label: "Privacy", href: ROUTES.privacy },
  { label: "Cookies", href: ROUTES.cookies },
  { label: "Impressum", href: ROUTES.impressum },
];

/**
 * The footer (design: Home, footer): the tail-stripe band, then on Himalayan night the reversed logo, a line about the
 * company and the ways to reach us (from Site settings, each left out while blank); the treks, the latest travel guides
 * and the company's pages in columns; the legal line and links at the bottom.
 */
export const SiteFooter = async () => {
  const [{ officeAddress, officeHours, email, phoneDisplay, legalName, licence, social, year }, { trekCard, otherTreks, latestGuides }] = await Promise.all([
    getSiteSettings(),
    getHomeData(),
  ]);
  const columns: FooterColumn[] = [
    {
      title: "Treks",
      links: [
        ...[...(trekCard ? [trekCard] : []), ...otherTreks].filter((trek) => trek.hasPage).map((trek) => ({ label: trek.name, href: trek.href })),
        { label: "View all treks", href: ROUTES.treks },
      ],
    },
    {
      title: "Travel guides",
      links: [...latestGuides.slice(0, 3).map((guide) => ({ label: guide.title, href: pagePath(guide.slug) })), ...(latestGuides.length > 0 ? [{ label: "All travel guides", href: ROUTES.blogs }] : [])],
    },
    {
      title: "Company",
      links: [
        { label: "About us", href: ROUTES.about },
        { label: "Contact", href: ROUTES.contact },
        { label: "Book this trek", href: ROUTES.book },
      ],
    },
  ].filter((column) => column.links.length > 0);
  const legalLine = [`© ${year} ${legalName || SITE_NAME}`, licence && `Licence no. ${licence}`].filter(Boolean).join(" · ");

  return (
    <footer className="bg-night text-[15px] leading-normal text-on-night-muted print:hidden">
      <div aria-hidden="true" className="tail-stripe" />
      <div className="wrap flex flex-col gap-10 pt-14 pb-7">
        <div className="flex flex-wrap gap-x-14 gap-y-9">
          <div className="flex max-w-90 flex-[1_1_280px] flex-col gap-3.5">
            <Link href={ROUTES.home} aria-label={`${SITE_NAME}, home`} className="self-start">
              <Image src="/brand/logo-reversed.png" alt={SITE_NAME} width={410} height={112} sizes="205px" className="h-14 w-auto" />
            </Link>
            <p>Local hands, safe trails, real Himalaya. A sister company of Travel To Nepal.</p>
            <FooterContact officeAddress={officeAddress} officeHours={officeHours} email={email} phoneDisplay={phoneDisplay} social={social} />
          </div>
          {columns.map((column) => (
            <nav key={column.title} aria-label={column.title} className="flex flex-[1_1_160px] flex-col">
              <h2 className={FOOTER_HEADING}>{column.title}</h2>
              <ul className="m-0 flex list-none flex-col p-0">
                {column.links.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className={FOOTER_LINK}>
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
        <div className="flex flex-wrap justify-between gap-x-6 gap-y-2 border-0 border-t border-solid border-night-line pt-5 text-[13px]">
          <p>{legalLine}</p>
          <nav aria-label="Legal" className="flex flex-wrap gap-x-4.5 gap-y-1">
            {LEGAL_LINKS.map((link) => (
              <Link key={link.href} href={link.href} className="inline-flex min-h-6 items-center text-on-night-muted no-underline hover:text-snow">
                {link.label}
              </Link>
            ))}
          </nav>
        </div>
      </div>
    </footer>
  );
};
