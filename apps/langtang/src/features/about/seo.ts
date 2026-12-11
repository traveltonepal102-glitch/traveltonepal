import type { SiteLanguage } from "@ttn/config/siteLanguage";
import { datesJsonLd } from "@ttn/site-data/pageDates";

import { organizationId } from "@/features/site-settings/organizationJsonLd";
import { routesOf } from "@/lib/routes";
import { breadcrumbJsonLd, webPageJsonLd } from "@/lib/pageJsonLd";

import { ABOUT_WORDS } from "./aboutWords";
import type { AboutContent } from "./types";

/** AboutPage (with its dates and language) about the company, by its id, with its founder, and the breadcrumb, at the page's language's addresses. */
export const aboutJsonLd = ({ top, founder }: AboutContent, language: SiteLanguage) => {
  const routes = routesOf(language);
  const { breadcrumb } = ABOUT_WORDS[language];
  return {
    "@context": "https://schema.org",
    "@graph": [
      webPageJsonLd({
        type: "AboutPage",
        path: routes.about,
        language,
        hasBreadcrumb: true,
        details: { name: top.seo.title, ...datesJsonLd(top.dates) },
        mainEntity: {
          "@id": organizationId(),
          ...(founder ? { founder: { "@type": "Person", name: founder.name, ...(founder.role ? { jobTitle: founder.role } : {}) } } : {}),
        },
      }),
      breadcrumbJsonLd(routes.about, [
        { name: breadcrumb.home, path: routes.home },
        { name: breadcrumb.page, path: routes.about },
      ]),
    ],
  };
};
