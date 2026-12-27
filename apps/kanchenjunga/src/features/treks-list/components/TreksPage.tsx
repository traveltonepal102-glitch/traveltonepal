import { getEmailUrl, getWhatsAppUrl } from "@ttn/config/contact";
import { trekListFacts } from "@ttn/ui/lib/trekListFacts";
import { TREK_LIST_WORDS } from "@ttn/ui/lib/trekListWords";
import { TrekListHelp } from "@ttn/ui/trek-list/TrekListHelp";
import { TREK_LIST_ICONS } from "@ttn/ui/trek-list/trekListIcons";
import { TrekListTop } from "@ttn/ui/trek-list/TrekListTop";
import Link from "next/link";
import { Suspense } from "react";

import { Breadcrumbs } from "@/components/shared/Breadcrumbs";
import { JsonLd } from "@/components/shared/JsonLd";
import { primaryButton } from "@/components/ui/buttonStyles";
import { SiteImage } from "@/components/ui/SiteImage";
import { WhatsAppLogo } from "@/components/ui/WhatsAppLogo";
import { getSiteSettings } from "@/features/site-settings/services/siteSettingsRepository";
import { formatPrice } from "@/lib/format";
import { routesOf } from "@/lib/routes";

import { getTreksPage } from "../services/treksPageRepository";
import { toTrekListItems } from "../trekListItems";
import { treksJsonLd } from "../treksJsonLd";
import { TREKS_PAGE } from "../treksPageWords";
import { TREKS_THEME } from "../treksTheme";
import { TreksCard } from "./TreksCard";
import { TreksResults, TreksResultsStatic } from "./TreksResults";
import { TreksSearch, TreksSearchStatic } from "./TreksSearch";

/**
 * The Treks page ("View all treks"), laid out as Travel To Nepal's in this website's colours (decided 2026-12-27): the
 * top from Pages › List pages (its photo, else the main trek's) with the facts and the search, then the filters on the
 * left and every trek with a page on the right, the main one first. The search and filters follow the address's query,
 * which can't be known when the page is built, hence the Suspense with every trek as built. No trek yet: a way to ask us.
 */
export const TreksPage = async () => {
  const [{ language, treks, top }, { phoneDisplay, email }] = await Promise.all([getTreksPage(), getSiteSettings()]);
  const routes = routesOf(language);
  const words = TREKS_PAGE[language];
  const { message, title } = TREK_LIST_WORDS[language].help;
  const items = toTrekListItems(treks);
  const photo = top.cover ?? treks[0]?.image;
  const search = { language, action: routes.treks, icons: { search: TREK_LIST_ICONS.search, close: TREK_LIST_ICONS.close } };
  const results = {
    language,
    items,
    icons: TREK_LIST_ICONS,
    cards: Object.fromEntries(treks.map((trek) => [trek.mainSlug, <TreksCard key={trek.mainSlug} trek={trek} language={language} hasWhatsApp={Boolean(phoneDisplay)} />])),
    help: (
      <TrekListHelp
        language={language}
        whatsApp={phoneDisplay ? { href: getWhatsAppUrl(message), logo: <WhatsAppLogo size={16} /> } : undefined}
        emailHref={email ? getEmailUrl({ subject: title, body: message }) : undefined}
      />
    ),
  };

  return (
    <main id="main" className={TREKS_THEME}>
      <JsonLd data={treksJsonLd(top, treks, language)} />
      <TrekListTop
        breadcrumbs={<Breadcrumbs items={[{ label: words.home, href: routes.home }, { label: words.treks }]} />}
        // Decorative: the title says what the page is.
        photo={photo && <SiteImage image={{ ...photo, alt: "" }} isPriority sizes="100vw" className="object-cover" />}
        eyebrow={top.eyebrow}
        heading={top.heading}
        intro={top.intro}
        facts={trekListFacts(items, language, ({ price, currency }) => formatPrice(price, language, currency))}
        search={
          items.length > 0 && (
            <Suspense fallback={<TreksSearchStatic {...search} />}>
              <TreksSearch {...search} />
            </Suspense>
          )
        }
      />
      {items.length > 0 ? (
        <Suspense fallback={<TreksResultsStatic {...results} />}>
          <TreksResults {...results} />
        </Suspense>
      ) : (
        <div className="wrap flex flex-col items-start gap-4 py-14">
          <h2>{words.emptyHeading}</h2>
          <p>{words.emptyText}</p>
          <Link href={routes.contact} className={primaryButton}>
            {words.contact}
          </Link>
        </div>
      )}
    </main>
  );
};
