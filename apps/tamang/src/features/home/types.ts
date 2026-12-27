import type { SiteCurrency, SiteLanguage } from "@ttn/config/siteLanguage";
import type { SiteImageSource } from "@ttn/site-data/images";
import type { PageDates } from "@ttn/site-data/pageDates";
import type { MonthRating } from "@ttn/ui/lib/bestMonths";
import type { RichTextDoc } from "@ttn/ui/lib/richText";
import type { TrekListSeason } from "@ttn/ui/lib/trekList";

import type { TrailIconName } from "@/components/ui/TrailIcon";

/** The top of the home page, typed in the admin's Pages › Home. */
export type HomeTop = {
  eyebrow: string;
  heading: string;
  intro: string;
  photo?: SiteImageSource;
  buttonLabel: string;
  /** "" for no second button. */
  secondLabel: string;
};

export type HomePoint = { title: string; text: string };

export type HomeFact = { icon: TrailIconName; label: string; value: string };

/** A cell of the overview's facts grid (design: Main, Overview): "Highest point" / "3,165 m (Nagthali)". */
export type HomeOverviewFact = { label: string; value: string };

export type HomeDay = {
  number: number;
  title: string;
  subtitle: string;
  duration?: string;
  altitudeM: number;
  /** The name of the point altitudeM measures (topPlaceOf), for the altitude chart. */
  topPlace: string;
  /** Where the night is spent ("" when the trek editor left it blank), and at what altitude (the day's own when not set). */
  place: string;
  nightAltitudeM: number;
  isHighPoint: boolean;
  body: RichTextDoc;
  /** The day's photo from the trek editor, beside its text. */
  photo?: SiteImageSource;
};

export type HomeGroupPrice = { label: string; shortLabel: string; priceUsd: number; team: string; isDefault: boolean };

export type HomeFaq = { question: string; body: RichTextDoc; answer: string };

/** A topic of the trek's questions (the trek editor's FAQ groups). */
export type HomeFaqGroup = { title: string; icon: TrailIconName; items: HomeFaq[] };

export type HomePackingGroup = { title: string; items: HomePoint[] };

/**
 * The trek's sections this website shows (canvas "Tamang Heritage Trail Website", Main), in the order the trek editor
 * set: the founder's story, the questions card, the best months (pricing: the price itself is the card beside the
 * sections) and the other treks (similar) included. The highlights sit in the overview and the packing list in "Useful
 * info", so they have no block of their own.
 */
export type HomeSectionKey =
  | "intro"
  | "founder"
  | "consultation"
  | "suitability"
  | "itinerary"
  | "inclusions"
  | "reviews"
  | "guides"
  | "route_map"
  | "pricing"
  | "field_guide"
  | "faq"
  | "similar"
  | "booking_cta";

/** A label on the main photo (the trek editor's "Photo badges"), in the brand's colour or green. */
export type HomeBadge = { label: string; icon: TrailIconName; tone: "brand" | "green" };

/** The facts under the trek's title (design: the title block): each left out while the trek editor leaves it blank. */
export type HomeTrekTop = {
  /** "2026/2027": the season the trek editor says is open. */
  season: string;
  /** "March to May and October to November": the trek's best season ("" when not typed). */
  bestSeason: string;
  /** "Moderate (grade 3 of 5)". */
  grade: string;
  /** "8 days · Kathmandu return". */
  daysText: string;
  /** "4,984 m (Tserko Ri)": the higher of the high point and the optional one. */
  maxAltitude: string;
  /** "Kathmandu → Thulosyabru → Kyanjin Gompa": the start and finish, then the highest night. */
  route: string;
  badges: HomeBadge[];
};

export type HomeTrekGuide = {
  id: string;
  name: string;
  role: string;
  home: string;
  experience: string;
  badge: string;
  certBadge: string;
  quote: string;
  certifications: string;
  languages: string[];
  photo?: SiteImageSource;
};

/** `label`: the short word beside its title in "Useful info" (Food, Lodges, Permits…), from its icon. */
export type HomeFieldTopic = { title: string; label: string; icon: TrailIconName; body: RichTextDoc; note?: string; photo?: SiteImageSource };

/** The website's main trek, shown in full on the home page. */
export type HomeTrek = {
  slug: string;
  /** Its main language's address, which other rows refer to it by (its video reviews). */
  mainSlug: string;
  /** False when the trek hides the Google reviews; its video reviews still show in their place. */
  showsGoogleReviews: boolean;
  name: string;
  shortName: string;
  days: number;
  difficulty: string;
  place: string;
  photos: SiteImageSource[];
  facts: HomeFact[];
  /** Up to six facts for the overview's grid, the design's first (toOverviewFacts). */
  overviewFacts: HomeOverviewFact[];
  top: HomeTrekTop;
  sections: HomeSectionKey[];
  pdfMapUrl?: string;
  /** The trek editor's "Trail update" (2026-12-04): a note about the trail now and the day it was checked; null without one. */
  trailUpdate: { text: string; checkedOn: string } | null;
  /** photo: the one chosen in the trek editor for beside the introduction; none = the page's default. */
  intro: { heading: string; body: RichTextDoc; photo?: SiteImageSource };
  highlights: { heading: string; points: HomePoint[] };
  suitability: { heading: string; intro: string; points: HomePoint[] };
  itinerary: { heading: string; intro: RichTextDoc; days: HomeDay[]; showsCustomization: boolean };
  pricing: { heading: string; intro: string; prices: HomeGroupPrice[] };
  /** The currency of the prices and the meal budget (the page's language's once typed in it, else the website's). */
  currency: SiteCurrency;
  guides: { heading: string; intro: string; team: HomeTrekGuide[] };
  inclusions: { heading: string; included: HomePoint[]; excluded: HomePoint[] };
  /** Left out when the trek hides it or says nothing about meals. */
  meals: { budget: { min: number; max: number } | null; trailTips: HomePoint[]; teahouseNotes: HomePoint[] } | null;
  /** `line`: the rich text under the heading (links to other pages), empty when there is none; the same for months and packing. */
  routeMap: { heading: string; line: RichTextDoc; embedUrl: string; openUrl: string; hasTrailLine: boolean; pdfUrl?: string; gpxUrl?: string } | null;
  months: { heading: string; line: RichTextDoc; ratings: MonthRating[] } | null;
  packing: { heading: string; line: RichTextDoc; groups: HomePackingGroup[] };
  fieldGuide: { heading: string; intro: string; topics: HomeFieldTopic[] };
  /** `items`: every question, in order (the FAQPage structured data); `groups`: the same under their topics, for the tabs. */
  faq: { heading: string; items: HomeFaq[]; groups: HomeFaqGroup[] };
  /** "Other treks": the trek editor's "Similar treks" (main slugs, in order) and the heading and line typed there; blank = the page's own words. */
  similar: { heading: string; intro: string; mainSlugs: string[] };
};

export type HomeTrekCard = {
  slug: string;
  name: string;
  summary: string;
  region: string;
  days: number | null;
  difficulty: string;
  maxAltitudeM: number | null;
  season: string;
  /** The seasons ticked in the trek editor, for the Treks page's filter; `season` is its text. */
  seasons: readonly TrekListSeason[];
  priceFromUsd: number | null;
  image?: SiteImageSource;
  hasPage: boolean;
  /** Where its page is: the main trek's is the home page; in its own language (`language`). */
  href: string;
  /** The currency of `priceFromUsd`: its language's once its prices are typed in it, else the website's (2026-11-30). */
  currency: SiteCurrency;
  /** Its address in the main language: references between pages use it. */
  mainSlug: string;
  /** The language of its text and page: the page's own, or the main one while it isn't translated ("auf Englisch"). */
  language: SiteLanguage;
  /** Marked "Popular" in the trek editor: the header's menu shows these first. */
  isPopular: boolean;
  /** Its difficulty as the database names it ("moderate"), for the Treks page's filter; `difficulty` is the page's word. */
  level: string;
};

/** `photo`: the reviewer's own; `photos`: what they posted with the review (the admin's "Photos from the review"). */
export type HomeReview = {
  id: string;
  source: "google" | "tripadvisor";
  name: string;
  when: string;
  rating: number;
  text: string;
  url: string;
  photo?: SiteImageSource;
  photos: SiteImageSource[];
  /** The business it is a review of, when not this website's own (2026-12-09: reviews are shared); null for its own. */
  business: string | null;
};

/** `href`, `mainSlug` and `language` as on HomeTrekCard: a guide not translated yet links to its main language's page. */
export type HomeGuide = {
  slug: string;
  href: string;
  mainSlug: string;
  language: SiteLanguage;
  title: string;
  text: string;
  topic: string;
  tag: string;
  meta: string;
  image?: SiteImageSource;
  isFeatured: boolean;
  regionSlugs: readonly string[];
};

/** What the trek sections say about the company, from Pages › About. */
export type HomeCompany = {
  storyTeaser: string;
  /** The founder's goals' titles (Pages › About), the three tiles under the story. */
  goals: string[];
  founder: { name: string; role: string; photo?: SiteImageSource } | null;
  /** "Why book your trek with us": the heading and the line under it, blank = the page's own words. */
  promisesHeading: string;
  promisesIntro: string;
  promises: HomePoint[];
};

export type HomeAdventure = { id: string; title: string; summary: string; photo: SiteImageSource };

/** The admin's Adventures screen: the section's words and its cards. */
export type HomeAdventures = { eyebrow: string; heading: string; intro: string; askTitle: string; askText: string; cards: HomeAdventure[] };

export type HomeSeo = { title: string; description: string; shareImageBase?: string; isLive: boolean; dates: PageDates | undefined };

export type HomeData = {
  /** The page's language, and whether Home is complete in it (its top and its main trek published in it: then it is on Google). */
  language: SiteLanguage;
  isInLanguage: boolean;
  top: HomeTop;
  trek: HomeTrek | null;
  /** The main trek's card, for the comparison table. */
  trekCard: HomeTrekCard | null;
  otherTreks: HomeTrekCard[];
  reviews: HomeReview[];
  guides: HomeGuide[];
  /** Every published guide, the featured one first, then the newest: a trek page picks its own from them. */
  allGuides: HomeGuide[];
  /** The newest ten, for the menu. */
  latestGuides: HomeGuide[];
  company: HomeCompany;
  adventures: HomeAdventures;
  seo: HomeSeo;
};
