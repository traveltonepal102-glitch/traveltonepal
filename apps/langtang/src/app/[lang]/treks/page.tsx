import { withLanguageVersions } from "@/features/page-versions/languageVersions";
import { treksMetadata } from "@/features/treks-list/seo";
import { TreksPage } from "@/features/treks-list/components/TreksPage";

/** In every language the website offers (it has no row in Pages); a 404 in one it doesn't. */
const REF = { kind: "list", route: "treks" } as const;

export const generateMetadata = async () => withLanguageVersions(await treksMetadata(), REF);

export default TreksPage;
