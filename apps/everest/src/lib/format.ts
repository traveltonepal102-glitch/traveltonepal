import { formatMoney } from "@ttn/config/siteLanguage";
import type { SiteCurrency, SiteLanguage } from "@ttn/config/siteLanguage";
import { createFormats } from "@ttn/site-data/i18n/formats";

import { MAIN_LANGUAGE } from "./languages";

/**
 * Numbers, days and dates in this website's languages (the shared language base), defaulting to German: "5.106 m" /
 * "5,106 m", "8 Tage" / "8 days", "25. Okt. 2026" / "Oct 25, 2026".
 */
export const { formatAltitude, formatDays, formatDay } = createFormats(MAIN_LANGUAGE);

/**
 * A price in the currency it was typed in (it comes with the price from the database), never converted, as the
 * language writes it: "1.280 €" in German, "€1,280" or "$1,280" in English. Intl's, not the shared base's formatPrice,
 * which would put a plain space before "€" and change every German price on the page.
 */
export const formatPrice = (amount: number, currency: SiteCurrency, language: SiteLanguage = MAIN_LANGUAGE) => formatMoney(amount, currency, language);

/** 4.9 → "4,9" in German, "4.9" in English (a rating). */
export const formatDecimal = (value: number, language: SiteLanguage = MAIN_LANGUAGE) => (language === "de" ? value.toFixed(1).replace(".", ",") : value.toFixed(1));
