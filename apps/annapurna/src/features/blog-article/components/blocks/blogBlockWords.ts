import type { EmbedProvider } from "@ttn/config/embeds";
import type { MonthRating } from "@ttn/ui/lib/bestMonths";

import { defineWords } from "@/lib/i18n/words";

type EmbedService = Pick<EmbedProvider, "name" | "kind">;

/** "Komoot-Karte", "Komoot-Video": a frame's kind in German, keeping the service's name. */
const germanKind = (service: EmbedService) => `${service.name}-${service.kind === "map" ? "Karte" : "Video"}`;

/**
 * The fixed words of a blog's blocks: the labels for screen readers when a block has no heading, the consent screens of
 * videos and frames, files, months, tips, the question box and treks. German addresses the visitor as "Sie".
 */
export const BLOG_BLOCK_WORDS = defineWords({
  de: {
    table: "Tabelle",
    tableScrolls: "Tabelle, seitlich scrollbar",
    costs: "Kosten",
    costsScroll: "Kosten, seitlich scrollbar",
    checklist: "Checkliste",
    callout: { note: "Gut zu wissen", warning: "Achtung" },
    askTeam: "Fragen Sie unser Team",
    teamAnswers: "Ein Trekkingguide aus unserem Team antwortet Ihnen persönlich, meist innerhalb weniger Stunden.",
    emailUs: "E-Mail schreiben",
    mapOf: (place: string) => `Karte: ${place}`,
    opensInTab: "(öffnet in neuem Tab)",
    downloads: "(Download)",
    monthByMonth: "Monat für Monat",
    monthsScroll: "Monate, seitlich scrollbar",
    monthColumns: ["Monat", "Bewertung", "Auf dem Trail", "Andrang"],
    verdict: { best: "Beste Zeit", possible: "Möglich", avoid: "Nicht empfohlen" } as Record<MonthRating, string>,
    tipFrom: (name: string) => `Ein Tipp von ${name}`,
    localTip: "Tipp aus Nepal:",
    meetGuides: "Unsere Trekkingguides",
    daysFrom: (trek: string) => `Tage des Treks: ${trek}`,
    everyDay: (trek: string) => `${trek}: alle Tage ansehen`,
    altitudeOn: (trek: string) => `Höhenprofil: ${trek}`,
    trailVideo: "Video vom Trail",
    youTubeVideo: (title: string) => `YouTube-Video: ${title}`,
    playConnects: "Beim Abspielen wird eine Verbindung zu YouTube (Google) hergestellt. Dabei wird Ihre IP-Adresse übermittelt.",
    playVideo: "Video abspielen",
    playVideoLabel: (title: string) => `Video abspielen: ${title}`,
    /** The frame's name and its button ("Komoot-Karte", "Komoot-Karte laden"). */
    frame: (service: EmbedService) => (service.kind === "content" ? `Inhalt von ${service.name}` : germanKind(service)),
    loadFrame: (service: EmbedService) => (service.kind === "content" ? `Inhalt von ${service.name} laden` : `${germanKind(service)} laden`),
    frameConnects: (company: string) => `Beim Laden wird eine Verbindung zu ${company} hergestellt. Dabei wird Ihre IP-Adresse übermittelt, und es können Cookies gesetzt werden.`,
  },
  en: {
    table: "Table",
    tableScrolls: "Table, scrolls sideways",
    costs: "Costs",
    costsScroll: "Costs, scrolls sideways",
    checklist: "Checklist",
    callout: { note: "Good to know", warning: "Take care" },
    askTeam: "Ask our team",
    teamAnswers: "A trekking guide from our team answers you in person, usually within a few hours.",
    emailUs: "Email us",
    mapOf: (place: string) => `Map of ${place}`,
    opensInTab: "(opens in a new tab)",
    downloads: "(downloads)",
    monthByMonth: "Month by month",
    monthsScroll: "Months, scrolls sideways",
    monthColumns: ["Month", "Verdict", "On the trail", "Crowds"],
    verdict: { best: "Best", possible: "Possible", avoid: "Avoid" },
    tipFrom: (name: string) => `A tip from ${name}`,
    localTip: "Local tip:",
    meetGuides: "Our trekking guides",
    daysFrom: (trek: string) => `Days from the ${trek}`,
    everyDay: (trek: string) => `See every day of the ${trek}`,
    altitudeOn: (trek: string) => `Altitude on the ${trek}`,
    trailVideo: "Trail video",
    youTubeVideo: (title: string) => `YouTube video: ${title}`,
    playConnects: "Playing it connects to YouTube (Google), which can see your IP address.",
    playVideo: "Play video",
    playVideoLabel: (title: string) => `Play video: ${title}`,
    frame: (service: EmbedService) => (service.kind === "content" ? `Content from ${service.name}` : `${service.name} ${service.kind}`),
    loadFrame: (service: EmbedService) => (service.kind === "content" ? `Load content from ${service.name}` : `Load ${service.name} ${service.kind}`),
    frameConnects: (company: string) => `Loading it connects to ${company}, which can see your IP address and may set cookies.`,
  },
});
