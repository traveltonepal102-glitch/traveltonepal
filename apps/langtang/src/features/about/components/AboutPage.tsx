import { JsonLd } from "@/components/shared/JsonLd";
import { getTrekCards } from "@/features/home/services/homeRepository";
import { getSiteSettings } from "@/features/site-settings/services/siteSettingsRepository";
import { currentLanguage } from "@/lib/i18n/currentLanguage";

import { ABOUT_WORDS } from "../aboutWords";
import { aboutJsonLd } from "../seo";
import { getAboutContent, listTeam } from "../services/aboutRepository";
import { AboutCta } from "./AboutCta";
import { AboutHero } from "./AboutHero";
import type { AboutStat } from "./AboutHero";
import { LicencesSection } from "./LicencesSection";
import { PromisesSection } from "./PromisesSection";
import { SafetySection } from "./SafetySection";
import { StorySection } from "./StorySection";
import { TeamSection } from "./TeamSection";

/**
 * About us (design: canvas "Trek Langtang Website", About), from Pages › About, Site settings and the team: the night
 * top with the company's numbers, the founder's story, the four promises, the team, the safety band, the licences and a
 * closing call to the main trek. A section with nothing saved is left out.
 */
export const AboutPage = async () => {
  const [about, team, { foundedYear }, { trekCard }, language] = await Promise.all([getAboutContent(), listTeam(), getSiteSettings(), getTrekCards(), currentLanguage()]);
  const words = ABOUT_WORDS[language].stats;
  const stats: AboutStat[] = [
    ...(about.trekkersGuided ? [{ value: about.trekkersGuided, label: words.travellers }] : []),
    ...(about.trekkingRegions ? [{ value: about.trekkingRegions, label: words.regions }] : []),
    ...(about.stat ? [about.stat] : []),
    ...(foundedYear ? [{ value: String(foundedYear), label: words.founded }] : []),
  ];

  return (
    <main id="main">
      <JsonLd data={aboutJsonLd(about, language)} />
      <AboutHero top={about.top} stats={stats} />
      <StorySection story={about.story} founder={about.founder} />
      <PromisesSection listen={about.listen} honest={about.honest} flexible={about.flexible} openMind={about.openMind} safetyLine={about.safetyLine} />
      {team.length > 0 && <TeamSection team={team} heading={about.headings.team} />}
      <SafetySection safety={about.safety} photo={about.openMind.places[0]?.photo ?? about.flexible.photo} />
      <LicencesSection heading={about.headings.licences} />
      <AboutCta trekName={trekCard?.name} days={trekCard?.days ?? undefined} />
    </main>
  );
};
