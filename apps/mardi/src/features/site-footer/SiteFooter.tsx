import Image from "next/image";
import Link from "next/link";

import { SocialLinks } from "@/components/shared/SocialLinks";
import { getHomeData } from "@/features/home/services/homeRepository";
import { NewsletterBox } from "@/features/newsletter/components/NewsletterBox";
import { getSiteSettings } from "@/features/site-settings/services/siteSettingsRepository";
import { ROUTES } from "@/lib/routes";
import { SITE_NAME } from "@/lib/site";

import { FooterContact } from "./FooterContact";
import { FOOTER_HEADING, FOOTER_LINK, FOOTER_LIST } from "./footerStyles";

type FooterColumn = { title: string; links: { label: string; href: string }[] };

const LEGAL_LINKS = [
  { label: "Terms", href: ROUTES.terms },
  { label: "Privacy policy", href: ROUTES.privacy },
  { label: "Cookie settings", href: ROUTES.cookies },
  { label: "Impressum", href: ROUTES.impressum },
];

/**
 * The footer on every page (design: booking style, on night): the logo on a paper plate with what Mardi Trekking is, its
 * social profiles and the newsletter sign-up, the treks with a page (the main trek first), the company's pages, the contact details from Site
 * settings, and the legal line. Details blank in Site settings are left out.
 */
export const SiteFooter = async () => {
  const [{ officeAddress, email, phoneDisplay, legalName, licence, social, year }, { trekCard, otherTreks, reviews }] = await Promise.all([
    getSiteSettings(),
    getHomeData(),
  ]);
  const columns: FooterColumn[] = [
    {
      title: "Treks",
      links: [...(trekCard ? [trekCard] : []), ...otherTreks].filter((trek) => trek.hasPage).map((trek) => ({ label: trek.name, href: trek.href })),
    },
    {
      title: "Company",
      links: [
        { label: "About us", href: ROUTES.about },
        { label: "Blog", href: ROUTES.blogs },
        ...(reviews.length > 0 ? [{ label: "Reviews", href: "/#reviews" }] : []),
        { label: "Contact", href: ROUTES.contact },
      ],
    },
  ].filter((column) => column.links.length > 0);

  return (
    <footer className="dark-band bg-night pt-12 pb-6 text-on-night-text print:hidden">
      <div className="wrap">
        <div className="grid grid-cols-[minmax(0,1.4fr)_repeat(3,minmax(0,0.8fr))] gap-8 max-[1000px]:grid-cols-2 max-[640px]:grid-cols-1">
          <div>
            <Link href={ROUTES.home} aria-label={`${SITE_NAME}, home`} className="inline-flex rounded-[10px] bg-paper px-3 py-2">
              <Image src="/brand/logo.png" alt={SITE_NAME} width={400} height={111} sizes="159px" className="h-11 w-auto" />
            </Link>
            <p className="mt-3.5 max-w-[34ch] text-small">Local Mardi Himal specialists. Private treks from Pokhara, planned with you.</p>
            <SocialLinks
              links={social}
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
                    <Link href={link.href} className={FOOTER_LINK}>
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
          <FooterContact officeAddress={officeAddress} licence={licence} email={email} phoneDisplay={phoneDisplay} />
        </div>

        <div className="mt-9 flex flex-wrap justify-between gap-3 border-0 border-t border-solid border-night-line pt-4.5 text-fine text-on-night-muted">
          <p>{`© ${year} ${legalName || SITE_NAME}`}</p>
          <nav aria-label="Legal">
            <ul className="flex flex-wrap gap-x-4.5 gap-y-1.5">
              {LEGAL_LINKS.map((link) => (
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
