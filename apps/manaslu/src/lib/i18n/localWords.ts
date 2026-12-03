import "server-only";
import type { SiteLanguage } from "@ttn/config/siteLanguage";

import { currentLanguage } from "./currentLanguage";

/** A server component's words in the page's language (see defineWords). */
export const localWords = async <Shape>(words: Record<SiteLanguage, Shape>): Promise<Shape> => words[await currentLanguage()];
