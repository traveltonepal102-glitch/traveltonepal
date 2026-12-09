import type { Metadata } from "next";

import { sitePageMetadata } from "@/features/site-pages/seo";
import { routesOf } from "@/lib/routes";

import { getTreksPage } from "./services/treksPageRepository";

/** The Treks page's Google result and share tags in the page's language, from Pages › List pages (the website's share picture when it has none). */
export const treksMetadata = async (): Promise<Metadata> => {
  const { top, language } = await getTreksPage();
  return sitePageMetadata(top, routesOf(language).treks);
};
