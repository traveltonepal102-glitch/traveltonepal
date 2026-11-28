import Image from "next/image";
import Link from "next/link";

import { ABOUT_SECTIONS } from "@/features/about/sections";
import { getHomeData } from "@/features/home/services/homeRepository";
import { getSiteSettings } from "@/features/site-settings/services/siteSettingsRepository";
import { ROUTES, pagePath } from "@/lib/routes";
import { SITE_NAME } from "@/lib/site";

import { FooterContact } from "./FooterContact";
import { FOOTER_HEADING, FOOTER_LINK } from "./footerStyles";

type FooterColumn = { title: string; links: { label: string; href: string }[] };

const LEGAL_LINKS = [
  { label: "Booking terms", href: ROUTES.terms },
  { label: "Privacy", href: ROUTES.privacy },
  { label: "Cookies", href: ROUTES.cookies },
  { label: "Impressum", href: ROUTES.impressum },
];

const COMPANY_LINKS = [
  { label: "About us", href: ROUTES.about },
  { label: "Meet our team", href: `${ROUTES.about}#${ABOUT_SECTIONS.team}` },
  { label: "Trek reviews", href: `${ROUTES.home}#reviews` },
  { label: "Contact", href: ROUTES.contact },
];

/**
 * The footer (design: Home, footer): the tail stripe on Himalayan night, then the reversed logo and its line, the treks,
 * the latest Langtang guides, the company's pages and where to visit us (from Site settings, each left out while
 * blank) in five columns; the legal line and links at the bottom.
 */
export const SiteFooter = async () => {
  const [{ officeAddress, officeHours, social, legalName, year }, { trekCard, otherTreks, latestGuides }] = await Promise.all([getSiteSettings(), getHomeData()]);
  const columns: FooterColumn[] = [
    {
      title: "Treks",
      links: [
        ...[...(trekCard ? [trekCard] : []), ...otherTreks].filter((trek) => trek.hasPage).map((trek) => ({ label: trek.name, href: trek.href })),
        { label: "View all treks", href: ROUTES.treks },
      ],
    },
    {
      title: "Langtang guides",
      links: [...latestGuides.slice(0, 4).map((guide) => ({ label: guide.title, href: pagePath(guide.slug) })), { label: "All travel guides", href: ROUTES.blogs }],
    },
    { title: "Company", links: COMPANY_LINKS },
  ];

  return (
    <footer className="bg-night text-sm leading-normal text-on-night-muted print:hidden">
      <div aria-hidden="true" className="tail-stripe h-1" />
      <div className="wrap grid grid-cols-[minmax(0,1.4fr)_repeat(4,minmax(0,1fr))] gap-8 pt-11 pb-7 max-[1099px]:grid-cols-2 max-[599px]:grid-cols-1">
        <div className="flex flex-col gap-3">
          <Link href={ROUTES.home} aria-label={`${SITE_NAME}, home`} className="self-start">
            <Image src="/brand/logo-reversed.png" alt={SITE_NAME} width={410} height={112} sizes="205px" className="h-14 w-auto" />
          </Link>
          <p className="max-w-60">Local hands, safe trails, real Langtang.</p>
        </div>
        {columns.map((column) => (
          <nav key={column.title} aria-label={column.title} className="flex min-w-0 flex-col">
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
        <div className="flex min-w-0 flex-col">
          <h2 className={FOOTER_HEADING}>Visit us</h2>
          <FooterContact officeAddress={officeAddress} officeHours={officeHours} social={social} />
        </div>
      </div>
      <div className="wrap flex flex-wrap justify-between gap-3 pb-6.5 text-[13px]">
        <p>
          © {year} {legalName || SITE_NAME} · A sister company of Travel To Nepal
        </p>
        <nav aria-label="Legal" className="flex flex-wrap gap-x-4 gap-y-1">
          {LEGAL_LINKS.map((link) => (
            <Link key={link.href} href={link.href} className="inline-flex min-h-6 items-center text-on-night-muted no-underline hover:text-snow">
              {link.label}
            </Link>
          ))}
        </nav>
      </div>
    </footer>
  );
};
