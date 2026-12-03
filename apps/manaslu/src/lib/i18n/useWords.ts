"use client";

import type { SiteLanguage } from "@ttn/config/siteLanguage";

import { useLanguage } from "./useLanguage";

/** A client component's words in the page's language (see defineWords); the language comes from the address. */
export const useWords = <Shape>(words: Record<SiteLanguage, Shape>): Shape => words[useLanguage()];
