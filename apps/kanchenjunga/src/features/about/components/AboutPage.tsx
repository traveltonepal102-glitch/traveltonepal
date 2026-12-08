import { JsonLd } from "@/components/shared/JsonLd";
import { getSiteSettings } from "@/features/site-settings/services/siteSettingsRepository";
import { currentLanguage } from "@/lib/i18n/currentLanguage";

import { ABOUT_WORDS } from "../aboutWords";
import { aboutJsonLd } from "../seo";
import { getAboutContent, listTeam } from "../services/aboutRepository";
import { AboutHero } from "./AboutHero";
import type { AboutStat } from "./AboutHero";
import { BeliefsOverview } from "./BeliefsOverview";
import { FlexibleSection } from "./FlexibleSection";
import { HonestSection } from "./HonestSection";
import { LicencesSection } from "./LicencesSection";
import { ListenSection } from "./ListenSection";
import { OpenMindSection } from "./OpenMindSection";
import { SafetySection } from "./SafetySection";
import { StorySection } from "./StorySection";
import { TeamSection } from "./TeamSection";
import { VoiceSection } from "./VoiceSection";

/**
 * About us, from Pages › About (design: About): the top with the company's numbers, the four beliefs and a section for
 * each, the safety band, the founder's story and "Our voice", the team and the licences. A section with nothing saved is left out.
 */
export const AboutPage = async () => {
  const [about, team, { foundedYear, licence, phoneDisplay }, language] = await Promise.all([getAboutContent(), listTeam(), getSiteSettings(), currentLanguage()]);
  const words = ABOUT_WORDS[language];
  const stats: AboutStat[] = [
    ...(foundedYear ? [{ value: String(foundedYear), label: words.stats.founded }] : []),
    ...(about.trekkingRegions ? [{ value: about.trekkingRegions, label: words.stats.regions }] : []),
    ...(about.trekkersGuided ? [{ value: about.trekkersGuided, label: words.stats.trekkers }] : []),
    ...(about.stat ? [about.stat] : []),
    ...(licence ? [{ value: licence, label: words.stats.licence }] : []),
  ];
  const hasStory = Boolean(about.story.heading || about.story.body.content.length > 0 || about.founder);

  return (
    <main id="main">
      <JsonLd data={aboutJsonLd(about, language)} />
      <AboutHero top={about.top} stats={stats} language={language} hasStory={hasStory} hasWhatsApp={Boolean(phoneDisplay)} />
      <BeliefsOverview listen={about.listen} honest={about.honest} flexible={about.flexible} openMind={about.openMind} />
      <ListenSection listen={about.listen} />
      <HonestSection honest={about.honest} />
      <FlexibleSection flexible={about.flexible} />
      <OpenMindSection openMind={about.openMind} />
      <SafetySection safety={about.safety} safetyLine={about.safetyLine} />
      <StorySection story={about.story} founder={about.founder} />
      <VoiceSection voice={about.story.voice} />
      {team.length > 0 && <TeamSection team={team} heading={about.headings.team} />}
      <LicencesSection heading={about.headings.licences} />
    </main>
  );
};
