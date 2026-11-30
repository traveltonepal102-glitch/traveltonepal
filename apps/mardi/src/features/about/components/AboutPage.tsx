import { JsonLd } from "@/components/shared/JsonLd";
import { getSiteSettings } from "@/features/site-settings/services/siteSettingsRepository";
import { currentLanguage } from "@/lib/i18n/currentLanguage";
import { routesOf } from "@/lib/routes";

import { ABOUT_WORDS } from "../aboutWords";
import { aboutJsonLd } from "../seo";
import { getAboutContent, listTeam } from "../services/aboutRepository";
import { AboutHero } from "./AboutHero";
import type { AboutStat } from "./AboutHero";
import { BeliefsSection } from "./BeliefsSection";
import { LicencesSection } from "./LicencesSection";
import { StorySection } from "./StorySection";
import { TeamSection } from "./TeamSection";

/**
 * About us, from Pages › About and Site settings (design: V2About): the banner with the numbers beside the photo, what
 * we believe with the safety strip, the founder's story, the team and the licences. A section with nothing saved is left out.
 */
export const AboutPage = async () => {
  const language = await currentLanguage();
  const routes = routesOf(language);
  const words = ABOUT_WORDS[language];
  const [about, team, { foundedYear }] = await Promise.all([getAboutContent(), listTeam(), getSiteSettings(language)]);
  const stats: AboutStat[] = [
    ...(about.trekkersGuided ? [{ value: about.trekkersGuided, label: words.stats.trekkers }] : []),
    ...(about.stat ? [about.stat] : []),
    ...(about.trekkingRegions ? [{ value: about.trekkingRegions, label: words.stats.regions }] : []),
    ...(foundedYear ? [{ value: String(foundedYear), label: words.stats.founded }] : []),
  ];

  return (
    <main id="main">
      <JsonLd data={aboutJsonLd(about, language)} />
      <AboutHero top={about.top} stats={stats} homeHref={routes.home} crumb={words.breadcrumb.page} />
      <BeliefsSection beliefs={about.beliefs} safetyLine={about.safetyLine} safetyFacts={about.safetyFacts} />
      <StorySection story={about.story} founder={about.founder} />
      {team.length > 0 && <TeamSection team={team} heading={about.headings.team} contactHref={routes.contact} />}
      <LicencesSection heading={about.headings.licences} />
    </main>
  );
};
