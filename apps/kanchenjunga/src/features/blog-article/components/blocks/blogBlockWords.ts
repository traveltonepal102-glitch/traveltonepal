import type { EmbedProvider } from "@ttn/config/embeds";
import type { MonthRating } from "@ttn/ui/lib/bestMonths";

import { defineWords } from "@/lib/i18n/words";

type EmbedService = Pick<EmbedProvider, "name" | "kind">;

/** "Komoot map", "Komoot-Karte": a frame's kind in German. */
const germanKind = (service: EmbedService) => `${service.name}-${service.kind === "map" ? "Karte" : "Video"}`;

/**
 * The fixed words of a blog's blocks: the labels for screen readers when a block has no heading, the consent screens of
 * videos and frames, files, months, tips and treks. German addresses the visitor as "Sie".
 */
export const BLOG_BLOCK_WORDS = defineWords({
  en: {
    table: "Table",
    tableScrolls: "Table, scrolls sideways",
    costs: "Costs",
    costsScroll: "Costs, scrolls sideways",
    checklist: "Checklist",
    callout: { note: "Good to know", warning: "Take care" },
    emailUs: "Email us",
    replies: "A local expert replies, usually within a few hours.",
    mapOf: (place: string) => `Map of ${place}`,
    opensInTab: "(opens in a new tab)",
    downloads: "(downloads)",
    monthByMonth: "Month by month",
    monthsScroll: "Months, scrolls sideways",
    monthColumns: ["Month", "Verdict", "On the trail", "Crowds"],
    verdict: { best: "Best", possible: "Possible", avoid: "Avoid" } as Record<MonthRating, string>,
    tipFrom: (name: string) => `A tip from ${name}`,
    guideTip: "Guide's tip",
    meetGuides: "Meet the guides",
    daysFrom: (trek: string) => `Days from the ${trek}`,
    keyDays: (trek: string) => `Key days on the ${trek}`,
    day: "Day",
    highPoint: "High point of the trek",
    trekInGuide: "The trek in this guide",
    viewTrek: "View the trek",
    from: "From",
    everyDay: (trek: string) => `See every day of the ${trek}`,
    altitudeOn: (trek: string) => `Altitude on the ${trek}`,
    trailVideo: "Trail video",
    youTubeVideo: (title: string) => `YouTube video: ${title}`,
    playConnects: "Playing it connects to YouTube (Google), which can see your IP address.",
    playVideo: "Play video",
    playVideoLabel: (title: string) => `Play video: ${title}`,
    /** The frame's name and its button ("Content from Komoot", "Load Komoot map"). */
    frame: (service: EmbedService) => (service.kind === "content" ? `Content from ${service.name}` : `${service.name} ${service.kind}`),
    loadFrame: (service: EmbedService) => (service.kind === "content" ? `Load content from ${service.name}` : `Load ${service.name} ${service.kind}`),
    frameConnects: (company: string) => `Loading it connects to ${company}, which can see your IP address and may set cookies.`,
  },
  de: {
    table: "Tabelle",
    tableScrolls: "Tabelle, seitlich scrollbar",
    costs: "Kosten",
    costsScroll: "Kosten, seitlich scrollbar",
    checklist: "Checkliste",
    callout: { note: "Gut zu wissen", warning: "Achtung" },
    emailUs: "E-Mail schreiben",
    replies: "Ein Experte vor Ort antwortet, meist innerhalb weniger Stunden.",
    mapOf: (place: string) => `Karte: ${place}`,
    opensInTab: "(öffnet in neuem Tab)",
    downloads: "(Download)",
    monthByMonth: "Monat für Monat",
    monthsScroll: "Monate, seitlich scrollbar",
    monthColumns: ["Monat", "Bewertung", "Auf dem Trail", "Andrang"],
    verdict: { best: "Beste Zeit", possible: "Möglich", avoid: "Nicht empfohlen" },
    tipFrom: (name: string) => `Ein Tipp von ${name}`,
    guideTip: "Tipp vom Guide",
    meetGuides: "Unsere Guides",
    daysFrom: (trek: string) => `Tage aus dem ${trek}`,
    keyDays: (trek: string) => `Wichtige Tage: ${trek}`,
    day: "Tag",
    highPoint: "Höchster Punkt des Treks",
    trekInGuide: "Der Trek in diesem Artikel",
    viewTrek: "Zum Trek",
    from: "Ab",
    everyDay: (trek: string) => `Alle Tage ansehen: ${trek}`,
    altitudeOn: (trek: string) => `Höhenprofil: ${trek}`,
    trailVideo: "Video vom Trail",
    youTubeVideo: (title: string) => `YouTube-Video: ${title}`,
    playConnects: "Beim Abspielen wird eine Verbindung zu YouTube (Google) hergestellt. Dabei wird Ihre IP-Adresse übermittelt.",
    playVideo: "Video abspielen",
    playVideoLabel: (title: string) => `Video abspielen: ${title}`,
    frame: (service: EmbedService) => (service.kind === "content" ? `Inhalt von ${service.name}` : germanKind(service)),
    loadFrame: (service: EmbedService) => (service.kind === "content" ? `Inhalt von ${service.name} laden` : `${germanKind(service)} laden`),
    frameConnects: (company: string) => `Beim Laden wird eine Verbindung zu ${company} hergestellt. Dabei wird Ihre IP-Adresse übermittelt, und es können Cookies gesetzt werden.`,
  },
});
