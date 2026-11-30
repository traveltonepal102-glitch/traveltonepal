import { JsonLd } from "@/components/shared/JsonLd";
import { PageSectionLinks } from "@/components/shared/PageSectionLinks";
import { ScrollRevealBar } from "@/components/shared/ScrollRevealBar";
import { getSiteSettings } from "@/features/site-settings/services/siteSettingsRepository";
import { currentLanguage } from "@/lib/i18n/currentLanguage";

import { ABOUT_WORDS } from "../aboutWords";
import { ABOUT_SECTIONS } from "../sections";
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
import { ResponsibleSection } from "./ResponsibleSection";
import { SafetySection } from "./SafetySection";
import { StorySection } from "./StorySection";
import { TeamSection } from "./TeamSection";

/**
 * About us, from Pages › About: the title band, what we believe, the safety rule, the founder's story, the team, licences and
 * responsible travel, in plain sections on white and stone. A section with nothing saved is left out.
 */
export const AboutPage = async () => {
  const [about, team, { foundedYear }, language] = await Promise.all([getAboutContent(), listTeam(), getSiteSettings(), currentLanguage()]);
  const { stats: statWords, menu } = ABOUT_WORDS[language];
  const stats: AboutStat[] = [
    ...(foundedYear ? [{ value: String(foundedYear), label: statWords.founded }] : []),
    ...(about.trekkingRegions ? [{ value: about.trekkingRegions, label: statWords.regions }] : []),
    ...(about.trekkersGuided ? [{ value: about.trekkersGuided, label: statWords.trekkers }] : []),
    ...(about.stat ? [about.stat] : []),
  ];
  const links = [
    { id: ABOUT_SECTIONS.beliefs, label: menu.beliefs },
    { id: ABOUT_SECTIONS.story, label: menu.story },
    ...(team.length > 0 ? [{ id: ABOUT_SECTIONS.team, label: menu.team }] : []),
    { id: ABOUT_SECTIONS.licences, label: menu.licences },
    { id: ABOUT_SECTIONS.responsible, label: menu.responsible },
  ];

  return (
    <main id="main">
      <JsonLd data={aboutJsonLd(about, language)} />
      <AboutHero top={about.top} stats={stats} />
      <ScrollRevealBar>
        <section aria-label={menu.label} className="border-0 border-b border-solid border-line bg-white/97 shadow-card backdrop-blur-sm">
          <div className="wrap">
            <PageSectionLinks links={links} />
          </div>
        </section>
      </ScrollRevealBar>
      <BeliefsOverview listen={about.listen} honest={about.honest} flexible={about.flexible} openMind={about.openMind} safetyLine={about.safetyLine} />
      <ListenSection listen={about.listen} />
      <HonestSection honest={about.honest} />
      <FlexibleSection flexible={about.flexible} />
      <OpenMindSection openMind={about.openMind} />
      <SafetySection safety={about.safety} />
      <StorySection story={about.story} founder={about.founder} />
      {team.length > 0 && <TeamSection team={team} heading={about.headings.team} />}
      <LicencesSection heading={about.headings.licences} />
      <ResponsibleSection />
    </main>
  );
};
