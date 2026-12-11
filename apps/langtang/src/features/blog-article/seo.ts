import { authorJsonLd } from "@ttn/site-data/authorJsonLd";
import { imageFileUrl } from "@ttn/site-data/images";
import { datesJsonLd } from "@ttn/site-data/pageDates";
import { richTextToPlainText } from "@ttn/ui/lib/richText";
import type { Metadata } from "next";

import { organizationId } from "@/features/site-settings/organizationJsonLd";
import { pageMetadata } from "@/lib/pageMetadata";
import { pagePath, routesOf } from "@/lib/routes";
import { breadcrumbJsonLd, nodeRef, pageNodeIds, webPageJsonLd } from "@/lib/pageJsonLd";
import { absoluteUrl } from "@/lib/site";

import { BLOG_ARTICLE_WORDS } from "./blogArticleWords";
import type { BlogArticle } from "./types";

/** Google reads one file of the photo, about this wide. */
const IMAGE_WIDTH = 1200;

/** A blog's tags: its Google result as typed, its canonical address and whether Google may list it. */
export const blogMetadata = ({ language, slug, seo, isHidden, canonicalPath }: BlogArticle): Metadata => {
  const { title, description, shareImageBase, dates, isLive } = seo;
  return {
    ...pageMetadata({ path: canonicalPath ?? pagePath(slug, language), title, description, shareImageBase, dates, isLive, isListed: !isHidden }),
    title: { absolute: title },
  };
};

/**
 * The page ("#webpage") about its BlogPosting ("#article", with its dates, author and language), the breadcrumb in the
 * page's language and its questions.
 */
export const blogJsonLd = ({ language, slug, title, seo, image, author, faqs }: BlogArticle) => {
  const routes = routesOf(language);
  const words = BLOG_ARTICLE_WORDS[language];
  const path = pagePath(slug, language);
  const ids = pageNodeIds(path);
  return {
    "@context": "https://schema.org",
    "@graph": [
      webPageJsonLd({ path, language, hasBreadcrumb: true, mainEntity: nodeRef(ids.article), details: { name: seo.title } }),
      {
        "@type": "BlogPosting",
        "@id": ids.article,
        isPartOf: nodeRef(ids.webpage),
        headline: title,
        description: seo.description,
        inLanguage: language,
        image: absoluteUrl(imageFileUrl(image, IMAGE_WIDTH)),
        ...datesJsonLd(seo.dates),
        author: authorJsonLd(author),
        publisher: { "@id": organizationId() },
        mainEntityOfPage: nodeRef(ids.webpage),
      },
      breadcrumbJsonLd(path, [
        { name: words.home, path: routes.home },
        { name: words.travelGuides, path: routes.blogs },
        { name: title, path },
      ]),
      ...(faqs.length
        ? [{ "@type": "FAQPage", mainEntity: faqs.map((faq) => ({ "@type": "Question", name: faq.question, acceptedAnswer: { "@type": "Answer", text: richTextToPlainText(faq.body) } })) }]
        : []),
    ],
  };
};
