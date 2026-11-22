import type { TitledText } from "@ttn/site-data/aboutRows";
import type { SiteImageSource } from "@ttn/site-data/images";
import type { RichTextDoc } from "@ttn/ui/lib/richText";

import type { SitePageTop } from "@/features/site-pages/types";

/** The founder, an office author picked in Pages › About (name and job title come from Authors). */
export type Founder = { name: string; role: string };

export type TeamGroup = "office" | "guides";

/** One of the four beliefs, by which it is (each has its own icon). */
export type AboutBelief = TitledText & { id: "listen" | "honest" | "flexible" | "openMind" };

/** One card in "The people who plan and lead your trek". `years`: years guiding, 0 when not typed. */
export type TeamMember = { id: string; name: string; role: string; place: string; years: number; languages: readonly string[]; group: TeamGroup; photo?: SiteImageSource };

/** The About page as saved in the admin's Pages › About, as the page shows it (design: V2About). */
export type AboutContent = {
  top: SitePageTop;
  /** Hero stat, e.g. "50+"; "" leaves the stat out. */
  trekkersGuided: string;
  /** Hero stat typed in Pages › About for this website, e.g. "3"; "" leaves the stat out. */
  trekkingRegions: string;
  stat?: { value: string; label: string };
  /** The rule the four beliefs rest on, e.g. "All four rest on one rule:" and "your safety comes first." */
  safetyLine: { lead: string; text: string };
  /** The four beliefs' cards (listen, honest, flexible, open mind), those with a title. */
  beliefs: AboutBelief[];
  /** The safety facts on the dark strip under the beliefs. */
  safetyFacts: TitledText[];
  story: {
    heading: string;
    body: RichTextDoc;
    quote: string;
    /** Under the founder's name, e.g. "From Tanahun, near the Annapurna region". */
    origin: string;
    photo?: SiteImageSource;
    goals: TitledText[];
  };
  founder?: Founder;
  headings: Record<"team" | "licences", { title: string; text: string }>;
};
