"use client";

import type { SiteLanguage } from "@ttn/config/siteLanguage";
import { usePathname } from "next/navigation";

import { languageOfPath } from "../languages";
import { routesOf } from "../routes";

/** The page's language in a client component, from the address the browser shows ("/en/…" is English, anything else German). */
export const useLanguage = (): SiteLanguage => languageOfPath(usePathname());

/** The website's addresses in the page's language, for a client component's links. */
export const useRoutes = () => routesOf(useLanguage());
