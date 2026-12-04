import { JsonLd } from "@/components/shared/JsonLd";
import { PlanBand } from "@/features/home/components/PlanBand";
import { getSiteSettings } from "@/features/site-settings/services/siteSettingsRepository";
import { currentLanguage } from "@/lib/i18n/currentLanguage";

import { ABOUT_WORDS } from "../aboutWords";
import { aboutJsonLd } from "../seo";
import { getAboutContent, listTeam } from "../services/aboutRepository";
import { AboutHero } from "./AboutHero";
import type { AboutStat } from "./AboutHero";
import { LicencesSection } from "./LicencesSection";
import { SafetySection } from "./SafetySection";
import { StorySection } from "./StorySection";
import { TeamSection } from "./TeamSection";
import { ValuesSection } from "./ValuesSection";

/**
 * About us (design: canvas "Tamang Heritage Trail Website", About), from Pages › About, Site settings and the team: the
 * charcoal top beside the logo's story, the founder's story, the four values, the team, the safety band and "Trust and
 * licences". Then the plan band. A section with nothing saved is left out.
 */
export const AboutPage = async () => {
  const [about, team, { foundedYear }, language] = await Promise.all([getAboutContent(), listTeam(), getSiteSettings(), currentLanguage()]);
  const words = ABOUT_WORDS[language].stats;
  const stats: AboutStat[] = [
    ...(about.trekkersGuided ? [{ value: about.trekkersGuided, label: words.travellers }] : []),
    ...(about.trekkingRegions ? [{ value: about.trekkingRegions, label: words.regions }] : []),
    ...(about.stat ? [about.stat] : []),
    ...(foundedYear ? [{ value: String(foundedYear), label: words.founded }] : []),
  ];

  return (
    <>
      <main id="main">
        <JsonLd data={aboutJsonLd(about, team, language)} />
        <AboutHero top={about.top} stats={stats} />
        <StorySection story={about.story} founder={about.founder} photo={about.story.photo ?? about.top.cover} />
        <ValuesSection listen={about.listen} honest={about.honest} flexible={about.flexible} openMind={about.openMind} safetyLine={about.safetyLine} />
        {team.length > 0 && <TeamSection team={team} heading={about.headings.team} />}
        <SafetySection safety={about.safety} photo={about.openMind.places[0]?.photo ?? about.flexible.photo} />
        <LicencesSection heading={about.headings.licences} />
      </main>
      <PlanBand />
    </>
  );
};
