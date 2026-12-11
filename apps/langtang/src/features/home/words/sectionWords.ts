import { defineWords } from "@/lib/i18n/words";

/**
 * The words of the trek's blocks in the left column (introduction, story, suitability, itinerary, inclusions, guides,
 * team, trip map, best months, useful info, questions). German addresses the visitor as "Sie".
 */
export const SECTION_WORDS = defineWords({
  en: {
    intro: { eyebrow: "Introduction" },
    story: { eyebrow: "Our heritage and roots", title: "Why we only trek Langtang", meetTeam: "Meet the team" },
    suitability: { eyebrow: "Trekker suitability guide", pill: "Honest checklist" },
    itinerary: {
      eyebrow: "Step-by-step route",
      customizeTitle: "Want a slower or longer version?",
      customizeText: (trekName: string) => `We change the pace and the length of the ${trekName} for families, first-timers and experienced trekkers.`,
      whatsAppMessage: (trekName: string) => `Hello! Could you change the ${trekName} for us?`,
      emailSubject: (trekName: string) => `A different ${trekName}`,
      email: "Email",
    },
    day: {
      badge: (number: string) => `DAY ${number}`,
      title: (number: number, title: string) => `Day ${number}: ${title}`,
      night: (place: string) => `Night: ${place}.`,
    },
    inclusions: {
      eyebrow: "Inclusions and exclusions",
      included: "Included",
      excluded: "Not included",
      mealsTitle: "Why our packages exclude meals",
      mealsText: (range: string) =>
        `You pay about ${range} a day directly to the teahouse family. You eat what you want, the money stays in the village, and nothing is cooked that nobody eats. Prices rise with altitude because every ingredient is carried in.`,
    },
    guides: {
      eyebrow: "Our guides and porters",
      support: [
        { title: "Licensed guide", text: "Ministry of Tourism licence, English-speaking, from the region" },
        { title: "Optional porter", text: "One porter for two trekkers, 20 kg total" },
        { title: "24/7 support", text: "Our Kathmandu office on WhatsApp, Viber and phone every day" },
      ],
      ask: "Female guide or another language? Ask us",
      meet: "Meet the guides and porters",
    },
    team: {
      eyebrow: "Our team",
      title: "The people behind Trek Langtang",
      text: "We keep the team small on purpose: no call centre. The people below answer your messages and plan your trek.",
      link: "Meet the whole team and our guides",
    },
    map: {
      eyebrow: "Trip map",
      title: (shortName: string) => `${shortName} map`,
      pdf: "Download map (PDF)",
      gpx: "GPS track (GPX)",
      frameTitle: (trekName: string) => `Google map of the ${trekName}`,
      mapBy: "Map by Google Maps",
      privacy: "privacy",
      open: "Open in Google Maps",
      profile: "Altitude profile",
      profileText: "Where you sleep each night, and how high each day goes.",
      fromTrail: "From the trail",
    },
    profile: {
      label: (points: string) => `Altitude profile: ${points}`,
      point: (day: number, name: string, altitude: string) => `day ${day} ${name} ${altitude}`,
      day: (day: number) => `Day ${day}`,
    },
    months: { eyebrow: "When to go", ratings: { best: "Best", possible: "Possible", avoid: "Not ideal" } },
    info: {
      eyebrow: "Useful info",
      packing: "Packing",
      guardianEyebrow: "Active guardianship",
      guardianTitle: "Guarding the First Living Shangri-La",
      guardianText:
        "As a sister company of Travel To Nepal we pack out every piece of waste, protect the red panda and the forest it lives in, and pay our guides and porters fair wages. Meals-not-included is part of this: nothing gets cooked that nobody eats.",
      guardianLink: "Read how we work",
    },
    faq: {
      eyebrow: "FAQ",
      count: (count: number, groups: number) => `${count} ${count === 1 ? "answer" : "answers"}${groups > 1 ? ` in ${groups} groups. Open a group to see its questions.` : "."}`,
      questions: (count: number) => `${count} questions`,
    },
  },
  de: {
    intro: { eyebrow: "Einführung" },
    story: { eyebrow: "Unsere Herkunft und Wurzeln", title: "Warum wir nur in Langtang trekken", meetTeam: "Lernen Sie das Team kennen" },
    suitability: { eyebrow: "Für wen eignet sich der Trek?", pill: "Ehrliche Checkliste" },
    itinerary: {
      eyebrow: "Die Route Schritt für Schritt",
      customizeTitle: "Lieber langsamer oder länger?",
      customizeText: (trekName: string) => `Wir passen Tempo und Länge des ${trekName} an Familien, Einsteiger und erfahrene Trekker an.`,
      whatsAppMessage: (trekName: string) => `Hallo! Könnten Sie den ${trekName} für uns anpassen?`,
      emailSubject: (trekName: string) => `${trekName} nach Maß`,
      email: "E-Mail",
    },
    day: {
      badge: (number: string) => `TAG ${number}`,
      title: (number: number, title: string) => `Tag ${number}: ${title}`,
      night: (place: string) => `Übernachtung: ${place}.`,
    },
    inclusions: {
      eyebrow: "Leistungen",
      included: "Inbegriffen",
      excluded: "Nicht inbegriffen",
      mealsTitle: "Warum unsere Pakete keine Mahlzeiten enthalten",
      mealsText: (range: string) =>
        `Sie zahlen etwa ${range} pro Tag direkt an die Familie des Teehauses. Sie essen, was Sie möchten, das Geld bleibt im Dorf, und es wird nichts gekocht, das niemand isst. Mit der Höhe steigen die Preise, weil jede Zutat hinaufgetragen wird.`,
    },
    guides: {
      eyebrow: "Unsere Guides und Träger",
      support: [
        { title: "Lizenzierter Guide", text: "Lizenz des Tourismusministeriums, spricht Englisch, aus der Region" },
        { title: "Träger auf Wunsch", text: "Ein Träger für zwei Trekker, insgesamt 20 kg" },
        { title: "Rund um die Uhr erreichbar", text: "Unser Büro in Kathmandu, jeden Tag per WhatsApp, Viber und Telefon" },
      ],
      ask: "Eine Guidin oder eine andere Sprache? Fragen Sie uns",
      meet: "Lernen Sie Ihre Guides und Träger kennen",
    },
    team: {
      eyebrow: "Unser Team",
      title: "Die Menschen hinter Trek Langtang",
      text: "Wir halten unser Team bewusst klein: kein Callcenter. Die Menschen hier beantworten Ihre Nachrichten und planen Ihren Trek.",
      link: "Das ganze Team und unsere Guides kennenlernen",
    },
    map: {
      eyebrow: "Karte",
      title: (shortName: string) => `Karte ${shortName}`,
      pdf: "Karte herunterladen (PDF)",
      gpx: "GPS-Track (GPX)",
      frameTitle: (trekName: string) => `Google-Karte: ${trekName}`,
      mapBy: "Karte von Google Maps",
      privacy: "Datenschutz",
      open: "In Google Maps öffnen",
      profile: "Höhenprofil",
      profileText: "Wo Sie jede Nacht schlafen und wie hoch jeder Tag hinaufführt.",
      fromTrail: "Eindrücke vom Trail",
    },
    profile: {
      label: (points: string) => `Höhenprofil: ${points}`,
      point: (day: number, name: string, altitude: string) => `Tag ${day} ${name} ${altitude}`,
      day: (day: number) => `Tag ${day}`,
    },
    months: { eyebrow: "Reisezeit", ratings: { best: "Beste Zeit", possible: "Möglich", avoid: "Nicht ideal" } },
    info: {
      eyebrow: "Wissenswertes",
      packing: "Packliste",
      guardianEyebrow: "Aktiver Naturschutz",
      guardianTitle: "Wir schützen das erste lebendige Shangri-La",
      guardianText:
        "Als Schwesterunternehmen von Travel To Nepal nehmen wir jeden Abfall wieder mit, schützen den Roten Panda und den Wald, in dem er lebt, und zahlen unseren Guides und Trägern faire Löhne. Dass Mahlzeiten nicht inbegriffen sind, gehört dazu: Es wird nichts gekocht, das niemand isst.",
      guardianLink: "So arbeiten wir",
    },
    faq: {
      eyebrow: "FAQ",
      count: (count: number, groups: number) => `${count} ${count === 1 ? "Antwort" : "Antworten"}${groups > 1 ? ` in ${groups} Gruppen. Öffnen Sie eine Gruppe, um ihre Fragen zu sehen.` : "."}`,
      questions: (count: number) => `${count} ${count === 1 ? "Frage" : "Fragen"}`,
    },
  },
});
