import { getEmailUrl, getWhatsAppUrl } from "@ttn/config/contact";
import { toMenuTreks } from "@ttn/site-data/menuTreks";
import Image from "next/image";
import Link from "next/link";

import { SocialIcon } from "@/components/ui/SocialIcon";
import { TrailIcon } from "@/components/ui/TrailIcon";
import { WhatsAppLogo } from "@/components/ui/WhatsAppLogo";
import { getGuideLists, getHomeReviews, getTrekCards } from "@/features/home/services/homeRepository";
import { legalPagesIn } from "@/features/legal/legalPages";
import { NewsletterBox } from "@/features/newsletter/components/NewsletterBox";
import { getSiteSettings } from "@/features/site-settings/services/siteSettingsRepository";
import { NAV_WORDS } from "@/features/site-header/navWords";
import { routesOf } from "@/lib/routes";
import { SITE_NAME } from "@/lib/site";

import { FooterContact } from "./FooterContact";
import { FooterContours } from "./FooterContours";
import { FOOTER_WORDS } from "./footerWords";
import { FOOTER_HEADING, FOOTER_LINK } from "./footerStyles";

/** `isWide`: long link titles (blogs) take the full width on a phone, where short ones sit two side by side. */
type FooterColumn = { title: string; links: { label: string; href: string }[]; isWide?: boolean };

const CTA_BUTTON = "inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-5 text-[15px] font-bold no-underline";

/**
 * The footer (design: canvas "Everest Trek Website", Footer; decided 2026-11-18: its own, not Nar Phu's ridges): on
 * Ocean 950 with the brand's contour lines, a call to plan the trek beside the newsletter; then the brand (logo on its
 * white plate, a line about the company, the licence and the social links), the treks, the latest blogs, the pages and
 * the ways to reach us; a large outlined "Everest Trek" and the legal line at the foot. Details blank in Site settings
 * are left out. Its words and links are the page's language's (a trek or blog not translated yet: its German page);
 * the legal line links the legal pages in their menu order.
 */
export const SiteFooter = async () => {
  const [{ language, trekCard, otherTreks }, { latestGuides }, reviews] = await Promise.all([getTrekCards(), getGuideLists(), getHomeReviews()]);
  const { officeAddress, officeHours, email, phoneDisplay, legalName, licence, social, year } = await getSiteSettings(language);
  const routes = routesOf(language);
  const nav = NAV_WORDS[language];
  const words = FOOTER_WORDS[language];
  const columns: FooterColumn[] = [
    { title: nav.treks, links: [...toMenuTreks(trekCard, otherTreks).map((trek) => ({ label: trek.name, href: trek.href })), { label: nav.allTreks, href: routes.treks }] },
    {
      title: words.company,
      links: [
        { label: nav.about, href: routes.about },
        ...(reviews.length > 0 ? [{ label: words.reviews, href: `${routes.home}#reviews` }] : []),
        { label: nav.blogs, href: routes.blogs },
        { label: nav.contact, href: routes.contact },
      ],
    },
    { title: words.guides, links: latestGuides.slice(0, 4).map((guide) => ({ label: guide.title, href: guide.href })), isWide: true },
  ].filter((column) => column.links.length > 0);

  return (
    <footer className="relative isolate overflow-hidden bg-night text-on-ocean-muted print:hidden">
      <FooterContours />

      <div className="wrap grid gap-10 border-0 border-b border-solid border-white/12 pt-16 pb-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,460px)] lg:items-center lg:gap-16">
        <div className="flex flex-col gap-4">
          <span className="eyebrow eyebrow-dash text-on-ink-label">{words.ctaEyebrow}</span>
          <p className="m-0 max-w-140 font-display text-[clamp(30px,2.4vw+20px,44px)] leading-[1.08] font-extrabold tracking-[-0.02em] text-snow">{words.ctaTitle}</p>
          <div className="actions pt-2">
            {phoneDisplay && (
              <a href={getWhatsAppUrl(nav.planMessage)} target="_blank" rel="nofollow noopener" className={`${CTA_BUTTON} bg-whatsapp text-snow hover:bg-whatsapp-deep hover:text-snow`}>
                <WhatsAppLogo />
                {nav.planTrek}
              </a>
            )}
            {email && (
              <a href={getEmailUrl({ subject: nav.emailSubject(SITE_NAME) })} rel="nofollow" className={`${CTA_BUTTON} border-[1.5px] border-solid border-white/40 text-snow hover:bg-white/10 hover:text-snow`}>
                <TrailIcon name="mail" />
                {nav.emailUs}
              </a>
            )}
          </div>
        </div>
        <div className="rounded-3xl bg-white/5 backdrop-blur-sm empty:hidden">
          <NewsletterBox />
        </div>
      </div>

      <div className="wrap grid grid-cols-2 gap-x-6 gap-y-10 py-14 lg:grid-cols-[minmax(0,1.4fr)_repeat(4,minmax(0,1fr))] lg:gap-8">
        <div className="col-span-2 flex flex-col gap-5 lg:col-span-1">
          <Link href={routes.home} aria-label={nav.home(SITE_NAME)} className="self-start rounded-2xl bg-snow px-4 py-2.5">
            <Image src="/brand/logo-footer.png" alt={SITE_NAME} width={415} height={156} sizes="160px" className="h-14 w-auto" />
          </Link>
          <p className="m-0 max-w-90 text-[15px] leading-6.5">{words.about}</p>
          {licence && (
            <p className="m-0 inline-flex items-center gap-2 self-start rounded-full border border-solid border-white/15 px-3.5 py-1.5 text-[13px] font-semibold text-on-ocean-muted">
              <TrailIcon name="shield" size={15} className="text-glacier" />
              {words.licensed}
            </p>
          )}
          {social.length > 0 && (
            <ul aria-label={words.followUs} className="m-0 flex list-none flex-wrap gap-2 p-0">
              {social.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={link.label}
                    className="inline-flex size-11 items-center justify-center rounded-xl border border-solid border-white/15 bg-white/5 text-on-ocean-muted hover:border-glacier hover:text-snow"
                  >
                    <SocialIcon label={link.label} />
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>
        {columns.map((column) => (
          <nav key={column.title} aria-label={column.title} className={column.isWide ? "col-span-2 sm:col-span-1" : undefined}>
            <h2 className={FOOTER_HEADING}>{column.title}</h2>
            <ul className="m-0 flex list-none flex-col gap-3 p-0">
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
        <FooterContact officeAddress={officeAddress} officeHours={officeHours} email={email} phoneDisplay={phoneDisplay} heading={nav.contact} />
      </div>

      {/* The brand's name written large and outlined: decoration, the logo above says it. */}
      <p aria-hidden="true" className="wrap m-0 max-w-none overflow-hidden font-display text-[clamp(32px,11.2vw,168px)] leading-[0.82] font-extrabold tracking-[-0.04em] whitespace-nowrap text-transparent select-none [-webkit-text-stroke:1.5px_rgb(141_169_196/0.35)]">
        EVEREST TREK
      </p>

      <div className="wrap flex flex-wrap items-center justify-between gap-x-6 gap-y-3 border-0 border-t border-solid border-white/12 py-6 text-sm leading-5 text-on-ink-muted">
        <p className="m-0">
          © {year} {legalName || SITE_NAME}
          {licence && words.licence(licence)}
        </p>
        <nav aria-label={words.legal} className="flex flex-wrap items-center gap-x-5 gap-y-1.5">
          {legalPagesIn(language).map((link) => (
            <Link key={link.path} href={link.path} className="inline-flex min-h-11 items-center text-on-ink-label no-underline hover:text-snow">
              {link.label}
            </Link>
          ))}
          <a href="#top" className="inline-flex min-h-11 items-center gap-1.5 font-semibold text-snow no-underline hover:text-glacier">
            {words.toTop}
            <TrailIcon name="chevron" size={14} className="rotate-180" />
          </a>
        </nav>
      </div>
    </footer>
  );
};
