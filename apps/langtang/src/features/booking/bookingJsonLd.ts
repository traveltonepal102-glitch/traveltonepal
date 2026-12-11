import type { SiteLanguage } from "@ttn/config/siteLanguage";

import { breadcrumbJsonLd, webPageJsonLd } from "@/lib/pageJsonLd";
import { routesOf } from "@/lib/routes";

import { BOOKING_SEO_WORDS } from "./bookingSeoWords";

/** The booking page as a WebPage in its language, with its breadcrumb (Home → Book), as the other pages. */
export const bookingJsonLd = (language: SiteLanguage) => {
  const routes = routesOf(language);
  const { title, description, breadcrumb } = BOOKING_SEO_WORDS[language];
  return {
    "@context": "https://schema.org",
    "@graph": [
      webPageJsonLd({ path: routes.book, language, hasBreadcrumb: true, details: { name: title, description } }),
      breadcrumbJsonLd(routes.book, [
        { name: breadcrumb.home, path: routes.home },
        { name: breadcrumb.page, path: routes.book },
      ]),
    ],
  };
};
