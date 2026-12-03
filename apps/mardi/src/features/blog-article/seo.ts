import { authorJsonLd } from "@ttn/site-data/authorJsonLd";
import { imageFileUrl } from "@ttn/site-data/images";
import { datesJsonLd } from "@ttn/site-data/pageDates";
import { richTextToPlainText } from "@ttn/ui/lib/richText";
import type { Metadata } from "next";

import { organizationId } from "@/features/site-settings/organizationJsonLd";
import { pageMetadata } from "@/lib/pageMetadata";
import { pagePath, routesOf } from "@/lib/routes";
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

/** BlogPosting (with its dates, author and language), the breadcrumb in the page's language (its words and addresses), and its questions. */
export const blogJsonLd = ({ language, slug, title, seo, image, author, faqs }: BlogArticle) => {
  const routes = routesOf(language);
  const words = BLOG_ARTICLE_WORDS[language];
  const url = absoluteUrl(pagePath(slug, language));
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BlogPosting",
        headline: title,
        description: seo.description,
        inLanguage: language,
        image: absoluteUrl(imageFileUrl(image, IMAGE_WIDTH)),
        ...datesJsonLd(seo.dates),
        author: authorJsonLd(author),
        publisher: { "@id": organizationId() },
        mainEntityOfPage: url,
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: words.home, item: absoluteUrl(routes.home) },
          { "@type": "ListItem", position: 2, name: words.blog, item: absoluteUrl(routes.blogs) },
          { "@type": "ListItem", position: 3, name: title, item: url },
        ],
      },
      ...(faqs.length
        ? [{ "@type": "FAQPage", mainEntity: faqs.map((faq) => ({ "@type": "Question", name: faq.question, acceptedAnswer: { "@type": "Answer", text: richTextToPlainText(faq.body) } })) }]
        : []),
    ],
  };
};
