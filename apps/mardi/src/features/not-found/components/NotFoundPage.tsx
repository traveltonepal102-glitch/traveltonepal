import { getEmailUrl, getWhatsAppUrl } from "@ttn/config/contact";
import Link from "next/link";

import { InnerPageBanner } from "@/components/shared/InnerPageBanner";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { buttonClass, outlineButton, primaryButton } from "@/components/ui/buttonStyles";
import { SiteImage } from "@/components/ui/SiteImage";
import { TrailIcon } from "@/components/ui/TrailIcon";
import { WhatsAppLogo } from "@/components/ui/WhatsAppLogo";
import { getHomeData } from "@/features/home/services/homeRepository";
import { trekFacts } from "@/features/home/trekFacts";
import type { HomeTrekCard } from "@/features/home/types";
import { getSiteSettings } from "@/features/site-settings/services/siteSettingsRepository";
import { ROUTES } from "@/lib/routes";

/** A trek as a card (design: `.trekcard`): its photo, name and short facts. */
const TrekLink = ({ trek }: { trek: HomeTrekCard }) => (
  <Link href={trek.href} className="group card flex h-full flex-col overflow-hidden text-text no-underline hover:text-text">
    <span className="relative block aspect-16/10 bg-line">{trek.image && <SiteImage image={{ ...trek.image, alt: "" }} sizes="(min-width: 1001px) 280px, (min-width: 641px) 45vw, 92vw" className="object-cover" />}</span>
    <span className="flex flex-col gap-1 px-4 pt-3.5 pb-4.5">
      <span className="text-h3 font-bold text-night group-hover:underline group-hover:underline-offset-3">{trek.name}</span>
      <span className="text-fine text-muted">{trekFacts(trek)}</span>
    </span>
  </Link>
);

/** A page that doesn't exist: what happened, the way home, the website's treks and how to ask. Details left blank in Site settings are left out. */
export const NotFoundPage = async () => {
  const [{ trekCard, otherTreks }, { phoneDisplay, email }] = await Promise.all([getHomeData(), getSiteSettings()]);
  const treks = [...(trekCard ? [trekCard] : []), ...otherTreks].filter((trek) => trek.hasPage);

  return (
    <main id="main">
      <InnerPageBanner
        crumbs={[{ label: "Page not found" }]}
        label="Error 404"
        title="We can’t find that page"
        intro="The address may be mistyped, or the page may have moved. Everything else on the website is still here."
      >
        <div className="actions mt-5">
          <Link href={ROUTES.home} className={primaryButton}>
            Back to the home page
          </Link>
          <Link href={ROUTES.contact} className={outlineButton}>
            Contact us
          </Link>
        </div>
      </InnerPageBanner>
      <div className="wrap flex flex-col gap-10 pt-10 pb-14">
        {treks.length > 0 && (
          <section aria-labelledby="not-found-treks-h" className="flex flex-col gap-5">
            <SectionHeading id="not-found-treks-h" title="Looking for a trek?" />
            <ul className="grid grid-cols-4 gap-5 max-[1000px]:grid-cols-2 max-[640px]:grid-cols-1">
              {treks.map((trek) => (
                <li key={trek.slug}>
                  <TrekLink trek={trek} />
                </li>
              ))}
            </ul>
          </section>
        )}
        {(phoneDisplay || email) && (
          <aside aria-label="Ask our team" className="card flex flex-wrap items-center justify-between gap-3 border-tint-line bg-tint px-5 py-4.5">
            <p>
              <strong className="font-bold text-night">Can’t find what you were looking for?</strong> <span className="text-muted">Ask us and we will send you the right link.</span>
            </p>
            <p className="flex flex-wrap gap-2">
              {phoneDisplay && (
                <a href={getWhatsAppUrl("Hello! I was looking for a page on your website and could not find it.")} target="_blank" rel="nofollow noopener" className={buttonClass("whatsapp", "small")}>
                  <WhatsAppLogo size={16} />
                  WhatsApp
                </a>
              )}
              {email && (
                <a href={getEmailUrl({ subject: "A page I could not find on your website" })} rel="nofollow" className={buttonClass("outline", "small")}>
                  <TrailIcon name="mail" size={16} />
                  Email
                </a>
              )}
            </p>
          </aside>
        )}
      </div>
    </main>
  );
};
