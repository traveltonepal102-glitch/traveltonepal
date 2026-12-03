import { defineWords } from "@/lib/i18n/words";

/**
 * The words of the trek's sections on the server (introduction, story, questions band, suitability, itinerary and its
 * days, altitude chart and hero ribbon, guides, inclusions and meals, best months). Messages that open WhatsApp or
 * email are written in the page's language. German, the main language, says "du".
 */
export const SECTION_WORDS = defineWords({
  de: {
    intro: { eyebrow: "Der Trek" },
    founder: { eyebrow: "Unsere Wurzeln", title: "Unsere Geschichte", link: "Unsere Geschichte lesen" },
    consultation: {
      title: "Hast du Fragen, die du uns persönlich stellen möchtest?",
      text: "Schreib uns per WhatsApp oder E-Mail – jemand aus unserem Team antwortet dir persönlich.",
      promises: ["Persönliche Beratung vom Team vor Ort", "Kostenlose Besprechung des Reiseverlaufs", "Schnelle Antwort per WhatsApp"],
      whatsAppMessage: (trekName: string) => `Hallo! Ich habe eine Frage zum ${trekName}.`,
      whatsApp: "Per WhatsApp schreiben",
      emailSubject: (trekName: string) => `Eine Frage zum ${trekName}`,
      email: "E-Mail schreiben",
    },
    suitability: { eyebrow: "Vor der Buchung" },
    itinerary: {
      customTitle: "Die Route nach deinen Wünschen",
      customText: "Du wünschst dir einen zusätzlichen Ruhetag oder ein anderes Ende? Jeder Trek ist privat, daher passen wir ihn gern für deine Gruppe an.",
      whatsAppMessage: (trekName: string) => `Hallo! Ich möchte die Route vom ${trekName} für meine Gruppe anpassen.`,
      button: "Route planen",
    },
    day: {
      badge: "Tag",
      title: (number: number, title: string) => `Tag ${number}: ${title}`,
      highPoint: "Höchster Punkt",
      highestOfTrek: "Höchster Punkt des Treks",
      dayOf: (number: number, count: number) => `Tag ${number} von ${count}`,
      highest: (altitude: string) => `Höchster Punkt ${altitude}`,
      night: (altitude: string) => `Übernachtung ${altitude}`,
    },
    altitudeChart: {
      title: "Höhenprofil nach Tagen",
      highest: (altitude: string, place: string, day: number) => `Höchster Punkt: ${altitude}, ${place} (Tag ${day})`,
      day: "Tag",
      place: "Ort",
      altitude: "Höhe",
      /** Read before a row's number by screen readers ("Tag 3: …"). */
      dayBefore: "Tag ",
      highestPoint: ", der höchste Punkt",
    },
    /** The hero's ribbon, under the line: the first day, the highest point and the last day. */
    ribbon: {
      day: (day: number, altitude: string) => `Tag ${day} · ${altitude}`,
      highest: (place: string, altitude: string, day: number) => `Höchster Punkt: ${place} · ${altitude} · Tag ${day}`,
    },
    guides: { eyebrow: "Dein Team vor Ort", certificates: "Zertifikate: ", languages: "Sprachen: " },
    inclusions: {
      eyebrow: "Ein klarer Preis",
      included: "Im Preis enthalten",
      excluded: "Nicht enthalten",
      count: (count: number) => `${count} ${count === 1 ? "Punkt" : "Punkte"}`,
    },
    meals: {
      title: "Warum die Mahlzeiten nicht im Preis enthalten sind",
      reasons: [
        { title: "Du isst, worauf du Lust hast", text: "In der Höhe ändert sich der Appetit. Bestell, wonach dein Körper verlangt – von Dal Bhat bis zu Suppe oder Porridge." },
        { title: "Das Geld bleibt im Dorf", text: "Du bezahlst die Lodges direkt, so geht das gesamte Essensgeld an die Sherpa-Familien, die sie führen." },
        { title: "Kein Pauschalaufschlag", text: "Verpflegungspakete sind oft teurer als nötig. So zahlst du den echten Menüpreis für das, was du isst." },
        { title: "Deine Ernährungswünsche", text: "Vegetarisch, vegan oder glutenfrei: Bestell vor Ort und bekomm dein Essen so zubereitet, wie du es brauchst." },
      ],
      budget: "Tagesbudget fürs Essen:",
      budgetBefore: "Rechne mit etwa",
      /** The lowest and highest price, already written in the page's language and currency. */
      budgetAmount: (min: string, max: string) => `${min}–${max} pro Tag`,
      budgetAfter: "für drei Mahlzeiten.",
      trailTips: "Unterwegs",
      teahouseNotes: "In den Teehäusern",
    },
    months: { eyebrow: "Reisezeit" },
  },
  en: {
    intro: { eyebrow: "The trek" },
    founder: { eyebrow: "Our roots", title: "Our story", link: "Read our story" },
    consultation: {
      title: "Any questions you want to ask us personally?",
      text: "Message us on WhatsApp or by email, and someone from our team answers you personally.",
      promises: ["One-to-one advice from the local team", "Free itinerary discussion", "Fast reply on WhatsApp"],
      whatsAppMessage: (trekName: string) => `Hello! I have a question about the ${trekName}.`,
      whatsApp: "Chat on WhatsApp",
      emailSubject: (trekName: string) => `A question about the ${trekName}`,
      email: "Email us",
    },
    suitability: { eyebrow: "Before you book" },
    itinerary: {
      customTitle: "Change the route to suit you",
      customText: "Want an extra rest day or a different finish? Every trek is private, so we gladly change it for your group.",
      whatsAppMessage: (trekName: string) => `Hello! I would like to change the ${trekName} route for my group.`,
      button: "Plan my route",
    },
    day: {
      badge: "Day",
      title: (number: number, title: string) => `Day ${number}: ${title}`,
      highPoint: "High point",
      highestOfTrek: "Highest point of the trek",
      dayOf: (number: number, count: number) => `Day ${number} of ${count}`,
      highest: (altitude: string) => `Highest ${altitude}`,
      night: (altitude: string) => `Night ${altitude}`,
    },
    altitudeChart: {
      title: "Altitude by day",
      highest: (altitude: string, place: string, day: number) => `Highest: ${altitude}, ${place} (day ${day})`,
      day: "Day",
      place: "Place",
      altitude: "Altitude",
      dayBefore: "Day ",
      highestPoint: ", the highest point",
    },
    ribbon: {
      day: (day: number, altitude: string) => `Day ${day} · ${altitude}`,
      highest: (place: string, altitude: string, day: number) => `Highest point: ${place} · ${altitude} · Day ${day}`,
    },
    guides: { eyebrow: "Your local team", certificates: "Certificates: ", languages: "Languages: " },
    inclusions: {
      eyebrow: "One clear price",
      included: "Included in the price",
      excluded: "Not included",
      count: (count: number) => `${count} ${count === 1 ? "item" : "items"}`,
    },
    meals: {
      title: "Why meals aren’t in the price",
      reasons: [
        { title: "You eat what you want", text: "Appetite changes with altitude. Order what your body asks for, from dal bhat to soup or porridge." },
        { title: "The money stays in the village", text: "You pay the lodges directly, so all the food money goes to the Sherpa families who run them." },
        { title: "No package markup", text: "Meal packages are often padded. Here you pay the real menu price for what you eat." },
        { title: "Your dietary needs", text: "Vegetarian, vegan or gluten-free: order on the spot and get food made the way you need it." },
      ],
      budget: "Daily food budget:",
      budgetBefore: "plan on about",
      budgetAmount: (min: string, max: string) => `${min}–${max} a day`,
      budgetAfter: "for three meals.",
      trailTips: "On the trail",
      teahouseNotes: "In the teahouses",
    },
    months: { eyebrow: "When to go" },
  },
});
