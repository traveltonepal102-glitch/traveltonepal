import { JsonLd } from "@/components/shared/JsonLd";
import { getSiteSettings } from "@/features/site-settings/services/siteSettingsRepository";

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
  const [about, team, { foundedYear }] = await Promise.all([getAboutContent(), listTeam(), getSiteSettings()]);
  const stats: AboutStat[] = [
    ...(about.trekkersGuided ? [{ value: about.trekkersGuided, label: "Trekkers guided" }] : []),
    ...(about.stat ? [about.stat] : []),
    ...(about.trekkingRegions ? [{ value: about.trekkingRegions, label: "Trekking regions" }] : []),
    ...(foundedYear ? [{ value: String(foundedYear), label: "Founded" }] : []),
  ];

  return (
    <main id="main">
      <JsonLd data={aboutJsonLd(about)} />
      <AboutHero top={about.top} stats={stats} />
      <BeliefsSection beliefs={about.beliefs} safetyLine={about.safetyLine} safetyFacts={about.safetyFacts} />
      <StorySection story={about.story} founder={about.founder} />
      {team.length > 0 && <TeamSection team={team} heading={about.headings.team} />}
      <LicencesSection heading={about.headings.licences} />
    </main>
  );
};
