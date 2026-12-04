import { defineWords } from "@/lib/i18n/words";

/**
 * The words of the trek's blocks in the main column (overview, story, suitability, itinerary, cost, guides, team, route
 * map, when to go, useful info, questions).
 */
export const SECTION_WORDS = defineWords({
  en: {
    intro: { eyebrow: "Overview" },
    story: { eyebrow: "Our story", title: "The people who plan your trek", meetTeam: "Meet the team" },
    suitability: { eyebrow: "Is it for you?" },
    itinerary: {
      eyebrow: "Itinerary",
      customizeTitle: "Want a slower or longer version?",
      customizeText: (trekName: string) => `We change the pace and the length of the ${trekName} for families, first-timers and experienced trekkers.`,
      whatsAppMessage: (trekName: string) => `Hello! Could you change the ${trekName} for us?`,
      emailSubject: (trekName: string) => `A different ${trekName}`,
      email: "Email",
    },
    day: {
      /** "01": the number in the day's dot. */
      number: (number: number) => String(number).padStart(2, "0"),
      /** "Day 01", before the day's walking time and altitude. */
      label: (number: number) => `Day ${String(number).padStart(2, "0")}`,
      /** Read between the two places of "Syabrubesi ——— Gatlang". */
      to: "to",
      highPoint: "highest point",
      title: (number: number, title: string) => `Day ${number}: ${title}`,
      night: (place: string) => `Night: ${place}`,
    },
    profile: {
      title: "Where you sleep each night",
      caption: (place: string, altitude: string, day: number) => `Highest point ${place}, ${altitude} on Day ${day}. Altitudes in metres.`,
      label: (points: string) => `Altitude by night: ${points}`,
      point: (day: number, name: string, altitude: string) => `day ${day} ${name} ${altitude}`,
      day: (day: number) => `D${day}`,
    },
    inclusions: {
      eyebrow: "Cost",
      included: "Included",
      excluded: "Not included",
      mealsTitle: "Meals on the trek",
      mealsText: (range: string) =>
        `You pay about ${range} a day for meals, directly to your hosts in the homestays and lodges. You eat what you like, and the money stays in the village.`,
    },
    guides: {
      eyebrow: "Your guides",
      support: [
        { title: "Licensed guide", text: "Ministry of Tourism licence, English-speaking, from the region" },
        { title: "Optional porter", text: "One porter for two trekkers, 15 kg each" },
        { title: "24/7 support", text: "Our Kathmandu office on WhatsApp, Viber and phone every day" },
      ],
      ask: "Female guide or another language? Ask us",
      meet: "Meet the guides and porters",
    },
    team: {
      eyebrow: "Our team",
      title: "The people behind Tamang Heritage Trail",
      text: "We keep the team small on purpose: no call centre. The people below answer your messages and plan your trek.",
      link: "Meet the whole team and our guides",
    },
    map: {
      eyebrow: "Route map",
      pdf: "Download map (PDF)",
      gpx: "GPS track (GPX)",
      frameTitle: (trekName: string) => `Google map of the ${trekName}`,
      mapBy: "Map by Google Maps",
      privacy: "privacy",
      open: "Open in Google Maps",
    },
    months: { eyebrow: "When to go", ratings: { best: "Best", possible: "Possible", avoid: "Not ideal" } },
    info: {
      eyebrow: "Useful info",
      packing: "Packing",
      guardianEyebrow: "How we work",
      guardianTitle: "Good for the villages we stay in",
      guardianText:
        "We keep groups small, pack out what we bring in, and pay our guides, porters and host families fairly, so the Tamang villages stay the places you came to see.",
      guardianLink: "Read how we work",
    },
    faq: { eyebrow: "FAQ" },
  },
  de: {
    intro: { eyebrow: "Überblick" },
    story: { eyebrow: "Unsere Geschichte", title: "Die Menschen, die Ihren Trek planen", meetTeam: "Lernen Sie das Team kennen" },
    suitability: { eyebrow: "Passt der Trek zu Ihnen?" },
    itinerary: {
      eyebrow: "Reiseverlauf",
      customizeTitle: "Lieber langsamer oder länger?",
      customizeText: (trekName: string) => `Wir passen Tempo und Länge des ${trekName} an Familien, Einsteiger und erfahrene Trekker an.`,
      whatsAppMessage: (trekName: string) => `Hallo! Könnten Sie den ${trekName} für uns anpassen?`,
      emailSubject: (trekName: string) => `${trekName} nach Maß`,
      email: "E-Mail",
    },
    day: {
      number: (number: number) => String(number).padStart(2, "0"),
      label: (number: number) => `Tag ${String(number).padStart(2, "0")}`,
      to: "nach",
      highPoint: "höchster Punkt",
      title: (number: number, title: string) => `Tag ${number}: ${title}`,
      night: (place: string) => `Übernachtung: ${place}`,
    },
    profile: {
      title: "Wo Sie jede Nacht schlafen",
      caption: (place: string, altitude: string, day: number) => `Höchster Punkt: ${place}, ${altitude} an Tag ${day}. Höhen in Metern.`,
      label: (points: string) => `Höhe pro Nacht: ${points}`,
      point: (day: number, name: string, altitude: string) => `Tag ${day} ${name} ${altitude}`,
      day: (day: number) => `T${day}`,
    },
    inclusions: {
      eyebrow: "Kosten",
      included: "Inbegriffen",
      excluded: "Nicht inbegriffen",
      mealsTitle: "Mahlzeiten auf dem Trek",
      mealsText: (range: string) =>
        `Für Mahlzeiten zahlen Sie etwa ${range} pro Tag, direkt an Ihre Gastgeber in den Homestays und Lodges. Sie essen, was Sie möchten, und das Geld bleibt im Dorf.`,
    },
    guides: {
      eyebrow: "Ihre Guides",
      support: [
        { title: "Lizenzierter Guide", text: "Lizenz des Tourismusministeriums, spricht Englisch, aus der Region" },
        { title: "Träger auf Wunsch", text: "Ein Träger für zwei Trekker, je 15 kg" },
        { title: "Rund um die Uhr erreichbar", text: "Unser Büro in Kathmandu, jeden Tag per WhatsApp, Viber und Telefon" },
      ],
      ask: "Eine Guidin oder eine andere Sprache? Fragen Sie uns",
      meet: "Lernen Sie Ihre Guides und Träger kennen",
    },
    team: {
      eyebrow: "Unser Team",
      title: "Die Menschen hinter Tamang Heritage Trail",
      text: "Wir halten unser Team bewusst klein: kein Callcenter. Die Menschen hier beantworten Ihre Nachrichten und planen Ihren Trek.",
      link: "Das ganze Team und unsere Guides kennenlernen",
    },
    map: {
      eyebrow: "Routenkarte",
      pdf: "Karte herunterladen (PDF)",
      gpx: "GPS-Track (GPX)",
      frameTitle: (trekName: string) => `Google-Karte: ${trekName}`,
      mapBy: "Karte von Google Maps",
      privacy: "Datenschutz",
      open: "In Google Maps öffnen",
    },
    months: { eyebrow: "Reisezeit", ratings: { best: "Beste Zeit", possible: "Möglich", avoid: "Nicht ideal" } },
    info: {
      eyebrow: "Wissenswertes",
      packing: "Packliste",
      guardianEyebrow: "So arbeiten wir",
      guardianTitle: "Gut für die Dörfer, in denen wir übernachten",
      guardianText:
        "Wir halten die Gruppen klein, nehmen alles wieder mit, was wir mitbringen, und bezahlen unsere Guides, Träger und Gastfamilien fair, damit die Tamang-Dörfer die Orte bleiben, die Sie sehen möchten.",
      guardianLink: "Mehr darüber, wie wir arbeiten",
    },
    faq: { eyebrow: "FAQ" },
  },
});
