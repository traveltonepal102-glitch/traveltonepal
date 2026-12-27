import { getWhatsAppUrl } from "@ttn/config/contact";
import type { SiteLanguage } from "@ttn/config/siteLanguage";
import { TREK_LIST_WORDS } from "@ttn/ui/lib/trekListWords";
import { TrekListCard } from "@ttn/ui/trek-list/TrekListCard";
import { TREK_CARD_LINK } from "@ttn/ui/trek-list/trekListStyles";
import Link from "next/link";

import { OtherLanguageLabel } from "@/components/shared/OtherLanguageLabel";
import { SiteImage } from "@/components/ui/SiteImage";
import { WhatsAppLogo } from "@/components/ui/WhatsAppLogo";
import type { HomeTrekCard } from "@/features/home/types";
import { formatAltitude, formatDays, formatPrice } from "@/lib/format";

type TreksCardProps = { trek: HomeTrekCard; language: SiteLanguage; /** Whether the website has a WhatsApp number, for "Ask". */ hasWhatsApp: boolean };

/** A trek on the Treks page: the shared card with this website's photo, link and number formats. */
export const TreksCard = ({ trek, language, hasWhatsApp }: TreksCardProps) => (
  <TrekListCard
    language={language}
    name={trek.name}
    title={
      <>
        <Link href={trek.href} lang={trek.language === language ? undefined : trek.language} className={TREK_CARD_LINK}>
          {trek.name}
        </Link>
        <OtherLanguageLabel itemLanguage={trek.language} pageLanguage={language} className="ml-2 align-middle" />
      </>
    }
    photo={trek.image && <SiteImage image={trek.image} sizes="(min-width: 1280px) 480px, (min-width: 1024px) 34vw, (min-width: 768px) 48vw, 100vw" className="object-cover" />}
    region={trek.region}
    badge={trek.badge}
    level={trek.difficulty}
    summary={trek.summary}
    days={trek.days === null ? "" : formatDays(trek.days, language)}
    highestPoint={trek.maxAltitudeM === null ? "" : formatAltitude(trek.maxAltitudeM, language)}
    bestMonths={trek.season}
    price={trek.priceFromUsd === null ? "" : formatPrice(trek.priceFromUsd, language, trek.currency)}
    ask={hasWhatsApp ? { href: getWhatsAppUrl(TREK_LIST_WORDS[language].card.message(trek.name)), logo: <WhatsAppLogo size={18} /> } : undefined}
  />
);
