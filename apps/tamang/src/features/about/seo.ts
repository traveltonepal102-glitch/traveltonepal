import type { SiteLanguage } from "@ttn/config/siteLanguage";
import { datesJsonLd } from "@ttn/site-data/pageDates";

import { organizationId } from "@/features/site-settings/organizationJsonLd";
import { routesOf } from "@/lib/routes";
import { absoluteUrl } from "@/lib/site";

import { ABOUT_WORDS } from "./aboutWords";
import type { AboutContent, TeamMember } from "./types";

/**
 * AboutPage (with its dates and language) about the company, by its id, with its founder and the team the page shows,
 * and the breadcrumb, at the page's language's addresses.
 */
export const aboutJsonLd = ({ top, founder }: AboutContent, team: readonly TeamMember[], language: SiteLanguage) => {
  const routes = routesOf(language);
  const { breadcrumb } = ABOUT_WORDS[language];
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "AboutPage",
        url: absoluteUrl(routes.about),
        name: top.seo.title,
        inLanguage: language,
        ...datesJsonLd(top.dates),
        mainEntity: {
          "@id": organizationId(),
          ...(founder ? { founder: { "@type": "Person", name: founder.name, ...(founder.role ? { jobTitle: founder.role } : {}) } } : {}),
          ...(team.length ? { employee: team.map((member) => ({ "@type": "Person", name: member.name, ...(member.role ? { jobTitle: member.role } : {}) })) } : {}),
        },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: breadcrumb.home, item: absoluteUrl(routes.home) },
          { "@type": "ListItem", position: 2, name: breadcrumb.page, item: absoluteUrl(routes.about) },
        ],
      },
    ],
  };
};
