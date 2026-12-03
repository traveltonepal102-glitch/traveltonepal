import { switchFromPath } from "@ttn/site-data/i18n/languageLinks";

import { getPageVersions } from "@/features/page-versions/services/pageVersionsRepository";
import { switchTarget } from "@/features/page-versions/pageVersions";
import { isWebsiteLanguage } from "@/lib/languages";

/**
 * The language switch (LanguageSwitch): "/language?to=en&from=/ueber-uns" redirects to that page in English, or to the
 * English home page when that page has no English version. The page is only looked up among this website's own
 * addresses, never redirected to, so the route can't send anyone elsewhere. Hidden from Google (robots.txt), like /whatsapp.
 */
export const GET = async (request: Request) => {
  const url = new URL(request.url);
  const to = url.searchParams.get("to");
  const versions = await getPageVersions();
  const target = isWebsiteLanguage(to) && versions.languages.includes(to) ? switchTarget(versions, switchFromPath(request), to) : "/";
  return new Response(null, { status: 307, headers: { Location: target, "Cache-Control": "no-store" } });
};
