import type { SiteLanguage } from "@ttn/config/siteLanguage";
import { datesJsonLd } from "@ttn/site-data/pageDates";
import { richTextToPlainText } from "@ttn/ui/lib/richText";

import { organizationId } from "@/features/site-settings/organizationJsonLd";
import { routesOf } from "@/lib/routes";
import { breadcrumbJsonLd, webPageJsonLd } from "@/lib/pageJsonLd";

import { CONTACT_WORDS } from "./contactWords";
import type { ContactPageContent } from "./types";

/**
 * ContactPage (with its dates and language) about the company, by its id (its contact points are on every page), the
 * breadcrumb and the FAQ, at the page's language's addresses.
 */
export const contactJsonLd = ({ top, faqs }: ContactPageContent, language: SiteLanguage) => {
  const routes = routesOf(language);
  const { breadcrumb } = CONTACT_WORDS[language];
  return {
    "@context": "https://schema.org",
    "@graph": [
      webPageJsonLd({
        type: "ContactPage",
        path: routes.contact,
        language,
        hasBreadcrumb: true,
        details: { name: top.seo.title, ...datesJsonLd(top.dates) },
        mainEntity: { "@id": organizationId() },
      }),
      breadcrumbJsonLd(routes.contact, [
        { name: breadcrumb.home, path: routes.home },
        { name: breadcrumb.page, path: routes.contact },
      ]),
      ...(faqs.length
        ? [{ "@type": "FAQPage", mainEntity: faqs.map((faq) => ({ "@type": "Question", name: faq.question, acceptedAnswer: { "@type": "Answer", text: richTextToPlainText(faq.answer) } })) }]
        : []),
    ],
  };
};
