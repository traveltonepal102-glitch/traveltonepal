import type { Metadata } from "next";

import { HomePage } from "@/features/home/components/HomePage";
import { homeMetadata } from "@/features/home/seo";
import { getHomeData } from "@/features/home/services/homeRepository";
import { requireInLanguage, withLanguageVersions } from "@/features/page-versions/languageVersions";
import { PageSchemasJsonLd } from "@/features/site-pages/components/PageSchemasJsonLd";

export const generateMetadata = async (): Promise<Metadata> => {
  const { seo, language, isInLanguage } = await getHomeData();
  // Until its main trek is published in the language too, Home there is for visitors only (noindex, no hreflang).
  return withLanguageVersions(homeMetadata(seo, language, isInLanguage), { kind: "home" });
};

/** Home is the main trek: its own structured data blocks and the main trek's (whose own address moves here). */
const Home = async () => {
  // Home in another language shows once its top is published in it (until then: the main Home).
  await requireInLanguage({ kind: "home" });
  const data = await getHomeData();
  return (
    <>
      <HomePage data={data} />
      <PageSchemasJsonLd pages={[{ kind: "page", slug: "home" }, ...(data.trekCard ? [{ kind: "trek" as const, slug: data.trekCard.mainSlug }] : [])]} />
    </>
  );
};

export default Home;
