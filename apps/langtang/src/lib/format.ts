import { createFormats } from "@ttn/site-data/i18n/formats";

import { MAIN_LANGUAGE } from "./languages";

/**
 * Numbers, days, dates and prices in this website's languages (the shared language base), defaulting to English:
 * "5,106 m" / "5.106 m", "8 days" / "8 Tage", "US$ 1,450" / "1.450 €", "US$ 15–25" / "15–25 €". A price is always
 * the amount typed in its currency, never converted.
 */
export const { formatAltitude, formatDays, formatUsd, formatUsdCode, formatPrice, formatPriceRange, formatDay } = createFormats(MAIN_LANGUAGE);
