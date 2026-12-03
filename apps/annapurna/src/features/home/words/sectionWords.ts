import { defineWords } from "@/lib/i18n/words";

/**
 * The words of the trek's sections on the server, in the column beside the booking card (introduction, story, questions
 * card, suitability, itinerary and its days, altitude chart, guides, inclusions and meals, best months). Messages that
 * open WhatsApp or email are written in the page's language. German addresses the visitor as "Sie".
 */
export const SECTION_WORDS = defineWords({
  de: {
    facts: { label: "Auf einen Blick" },
    intro: { eyebrow: "Der Trek" },
    founder: { eyebrow: "Unsere Wurzeln", title: "Unsere Geschichte", link: "Unsere Geschichte lesen" },
    consultation: {
      title: "Haben Sie Fragen, die Sie uns persönlich stellen möchten?",
      text: "Schreiben Sie uns per WhatsApp oder E-Mail – jemand aus unserem Team antwortet Ihnen persönlich.",
      whatsAppMessage: (trekName: string) => `Hallo! Ich habe eine Frage zum ${trekName}.`,
      whatsApp: "Per WhatsApp schreiben",
      emailSubject: (trekName: string) => `Frage zum ${trekName}`,
      email: "E-Mail schreiben",
      promises: ["Persönliche Beratung vor Ort", "Kostenlose Besprechung des Reiseverlaufs", "Schnelle Antwort per WhatsApp"],
    },
    suitability: { eyebrow: "Vor der Buchung" },
    itinerary: {
      eyebrow: "Tag für Tag",
      customTitle: "Die Route nach Ihren Wünschen",
      customText:
        "Sie wünschen sich einen zusätzlichen Ruhetag oder ein anderes Ende? Jeder Trek ist privat, daher passen wir ihn gern für Ihre Gruppe an. Änderungen am Reiseverlauf vor Trekbeginn sind kostenlos, zusätzliche Tage berechnen wir separat.",
      whatsAppMessage: (trekName: string) => `Hallo! Ich möchte die Route für den ${trekName} an meine Gruppe anpassen.`,
      button: "Route planen",
    },
    day: { badge: "Tag", title: (number: number, title: string) => `Tag ${number}: ${title}`, highPoint: "Höchster Punkt" },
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
    guides: { eyebrow: "Ihr Team vor Ort", certificates: "Zertifikate: ", languages: "Sprachen: " },
    inclusions: { included: "Im Preis enthalten", excluded: "Nicht enthalten" },
    meals: {
      title: "Warum die Mahlzeiten nicht im Preis enthalten sind",
      reasons: [
        { title: "Sie essen, worauf Sie Lust haben", text: "In der Höhe ändert sich der Appetit. Bestellen Sie, wonach Ihr Körper verlangt – von Dal Bhat bis zu Suppe oder Porridge." },
        { title: "Das Geld bleibt im Dorf", text: "Sie bezahlen die Lodges direkt, so geht das gesamte Essensgeld an die Familien, die sie führen." },
        { title: "Kein Pauschalaufschlag", text: "Verpflegungspakete sind oft teurer als nötig. So zahlen Sie den echten Menüpreis für das, was Sie essen." },
        { title: "Ihre Ernährungswünsche", text: "Vegetarisch, vegan oder glutenfrei: Bestellen Sie vor Ort und bekommen Sie Ihr Essen so zubereitet, wie Sie es brauchen." },
      ],
      budget: "Tagesbudget fürs Essen:",
      /** The lowest and highest price, already written in the page's language and currency. */
      budgetText: (min: string, max: string) => `Rechnen Sie mit etwa ${min}–${max} pro Tag für drei Mahlzeiten.`,
      trailTips: "Unterwegs",
      teahouseNotes: "Im Teehaus",
    },
    months: { eyebrow: "Reisezeit" },
  },
  en: {
    facts: { label: "At a glance" },
    intro: { eyebrow: "The trek" },
    founder: { eyebrow: "Our roots", title: "Our story", link: "Read our story" },
    consultation: {
      title: "Any questions you want to ask us personally?",
      text: "Message us on WhatsApp or by email, and someone from our team answers you personally.",
      whatsAppMessage: (trekName: string) => `Hello! I have a question about the ${trekName}.`,
      whatsApp: "Chat on WhatsApp",
      emailSubject: (trekName: string) => `A question about the ${trekName}`,
      email: "Email us",
      promises: ["One-to-one local advice", "Free itinerary discussion", "Fast reply on WhatsApp"],
    },
    suitability: { eyebrow: "Before you book" },
    itinerary: {
      eyebrow: "Day by day",
      customTitle: "Change the route to suit you",
      customText:
        "Want an extra rest day or a different finish? Every trek is private, so we gladly change it for your group. Changes to the itinerary before the trek starts are free; extra days are charged separately.",
      whatsAppMessage: (trekName: string) => `Hello! I would like to change the ${trekName} route for my group.`,
      button: "Plan my route",
    },
    day: { badge: "Day", title: (number: number, title: string) => `Day ${number}: ${title}`, highPoint: "High point" },
    altitudeChart: {
      title: "Altitude by day",
      highest: (altitude: string, place: string, day: number) => `Highest: ${altitude}, ${place} (day ${day})`,
      day: "Day",
      place: "Place",
      altitude: "Altitude",
      dayBefore: "Day ",
      highestPoint: ", the highest point",
    },
    guides: { eyebrow: "Your local team", certificates: "Certificates: ", languages: "Languages: " },
    inclusions: { included: "Included", excluded: "Not included" },
    meals: {
      title: "Why meals aren’t in the price",
      reasons: [
        { title: "You eat what you want", text: "Appetite changes with altitude. Order what your body asks for, from dal bhat to soup or porridge." },
        { title: "The money stays in the village", text: "You pay the lodges directly, so all the food money goes to the families who run them." },
        { title: "No package markup", text: "Meal packages are often padded. Here you pay the real menu price for what you eat." },
        { title: "Your dietary needs", text: "Vegetarian, vegan or gluten-free: order on the spot and get food made the way you need it." },
      ],
      budget: "Daily food budget:",
      budgetText: (min: string, max: string) => `plan on about ${min}–${max} a day for three meals.`,
      trailTips: "On the trail",
      teahouseNotes: "In the teahouses",
    },
    months: { eyebrow: "When to go" },
  },
});
