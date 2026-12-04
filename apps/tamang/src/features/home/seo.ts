import type { Metadata } from "next";

import type { SiteLanguage } from "@ttn/config/siteLanguage";

import { pageMetadata } from "@/lib/pageMetadata";
import { routesOf } from "@/lib/routes";

import type { HomeSeo } from "./types";

/**
 * The home page's tags: its Google result from Pages › Home. Home is the website's own entry, so "website", not "article".
 * `isListed` false: Home in a language whose main trek isn't published in it yet, shown to visitors but not to Google.
 */
export const homeMetadata = ({ title, description, shareImageBase, isLive }: HomeSeo, language: SiteLanguage, isListed = true): Metadata => ({
  ...pageMetadata({ path: routesOf(language).home, title, description, shareImageBase, isLive, isListed }),
  title: { absolute: title },
});
