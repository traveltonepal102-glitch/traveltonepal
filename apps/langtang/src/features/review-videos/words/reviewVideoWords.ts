import { defineWords } from "@/lib/i18n/words";

/** The video reviews section's heading (server). German addresses the visitor as "Sie". */
export const REVIEW_VIDEOS_WORDS = defineWords({
  en: {
    eyebrow: "Video reviews",
    title: "Hear it from our trekkers",
    intro: "Filmed by trekkers after their trek and shown as they posted it on YouTube.",
  },
  de: {
    eyebrow: "Video-Bewertungen",
    title: "Unsere Trekker erzählen",
    intro: "Von Trekkern nach ihrem Trek gefilmt und so gezeigt, wie sie es auf YouTube veröffentlicht haben.",
  },
});

/** The player's words (client), kept apart so only these go to the browser. */
export const REVIEW_VIDEO_PLAYER_WORDS = defineWords({
  en: {
    player: (label: string) => `Video review: ${label}`,
    play: "Play the video",
    playLabel: (name: string) => `Play ${name}'s video`,
    consentNote: "It plays from YouTube, which may set cookies.",
    allow: "Allow YouTube videos",
    allowAfter: "and they start by themselves, without sound.",
    soundOn: "Turn sound on",
    soundOff: "Sound off",
    watchOnYouTube: "Watch on YouTube",
    newTab: "(opens a new tab)",
    upNext: "More videos",
    playing: "Playing",
    pick: (number: number, name: string) => `Play video ${number}: ${name}`,
    previous: "Previous videos",
    next: "Next videos",
  },
  de: {
    player: (label: string) => `Video-Bewertung: ${label}`,
    play: "Video abspielen",
    playLabel: (name: string) => `Video von ${name} abspielen`,
    consentNote: "Es wird von YouTube geladen, das Cookies setzen kann.",
    allow: "YouTube-Videos erlauben",
    allowAfter: "Dann starten sie von selbst, ohne Ton.",
    soundOn: "Ton einschalten",
    soundOff: "Ohne Ton",
    watchOnYouTube: "Auf YouTube ansehen",
    newTab: "(öffnet einen neuen Tab)",
    upNext: "Weitere Videos",
    playing: "Läuft",
    pick: (number: number, name: string) => `Video ${number} abspielen: ${name}`,
    previous: "Vorherige Videos",
    next: "Nächste Videos",
  },
});
