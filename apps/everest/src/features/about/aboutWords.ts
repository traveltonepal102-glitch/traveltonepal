import { defineWords } from "@/lib/i18n/words";

type Practice = { title: string; points: readonly string[] };

/**
 * The About page's fixed words: headings used while Pages › About leaves one blank, labels, screen-reader texts and the
 * quotation marks around a typed quote. German says "du".
 */
export const ABOUT_WORDS = defineWords({
  de: {
    breadcrumb: { home: "Startseite", page: "Über uns" },
    photos: { team: (site: string) => `Das Team von ${site}`, founderOf: (site: string) => `Gründer von ${site}` },
    quote: (text: string) => `„${text}“`,
    stats: { founded: "Gegründet", regions: "Trekkingregionen", trekkers: "Begleitete Trekker" },
    menu: { label: "Abschnitte dieser Seite", beliefs: "Unsere Werte", story: "Unsere Geschichte", team: "Unser Team", licences: "Lizenzen", responsible: "Verantwortungsvoll reisen" },
    beliefs: "Woran wir glauben",
    listen: { questions: "Was wir dich fragen", example: "Ein Beispiel:" },
    story: { heading: "Unsere Geschichte", founder: (name: string) => `${name}, Gründer` },
    team: { heading: "Die Menschen, die deinen Trek planen und begleiten", text: "Lizenzierte Trekkingguides, die das Khumbu kennen, und ein kleines Büro, das deine Nachrichten beantwortet." },
    licences: {
      heading: "Registriert, lizenziert und versichert",
      text: "Jede der folgenden Nummern kannst du bei der Tourismusbehörde Nepal (Department of Tourism) überprüfen.",
      company: "Unternehmen",
      registration: "Registrierung bei der Tourismusbehörde",
      licence: "Tourismuslizenz",
      pan: "Steuernummer (PAN)",
      insurance: "Versicherung der Mitarbeiter",
      memberships: "Mitgliedschaften",
      agencyLicence: "Lizenz als Trekkingagentur",
      panCertificate: "PAN-Bescheinigung",
      open: (title: string) => `${title} öffnen (neuer Tab)`,
      impressum: "Impressum",
      terms: "AGB",
      privacy: "Datenschutzerklärung",
    },
    responsible: {
      heading: "Gut für die Menschen und Orte, die du besuchst",
      text: "Vom Trekking leben viele Bergfamilien. Wir sorgen dafür, dass Geld und Respekt dort ankommen, wo sie hingehören.",
      practices: [
        { title: "Fair zu Trägern", points: ["Gewichtsgrenze für jede Last", "Warme Kleidung und gute Schuhe", "Versicherung und faire Bezahlung"] },
        { title: "Das Geld bleibt vor Ort", points: ["Sherpa-Guides aus dem Khumbu", "Familiengeführte Teehäuser", "Mahlzeiten unterwegs gekauft"] },
        { title: "Keine Spuren hinterlassen", points: ["Keine Einweg-Plastikflaschen", "Jeder Müll wird mitgenommen", "Auf markierten Wegen bleiben"] },
        { title: "Respekt vor der Kultur", points: ["Einweisung in Sitten und Bräuche vorab", "Angemessene Kleidung bei Klöstern", "Vor dem Fotografieren fragen"] },
      ] as readonly Practice[],
    },
  },
  en: {
    breadcrumb: { home: "Home", page: "About us" },
    photos: { team: (site: string) => `${site}'s team`, founderOf: (site: string) => `founder of ${site}` },
    quote: (text: string) => `“${text}”`,
    stats: { founded: "Founded", regions: "Trekking regions", trekkers: "Trekkers guided" },
    menu: { label: "Sections of this page", beliefs: "What we believe", story: "Our story", team: "Our team", licences: "Licences", responsible: "Responsible travel" },
    beliefs: "What we believe",
    listen: { questions: "Questions we ask you", example: "For example:" },
    story: { heading: "Our story", founder: (name: string) => `${name}, founder` },
    team: { heading: "The people who plan and lead your trek", text: "Licensed trekking guides who know the Khumbu, and a small office that answers your messages." },
    licences: {
      heading: "Registered, licensed and insured",
      text: "You can check every number below with the Nepal Department of Tourism.",
      company: "Company",
      registration: "Department of Tourism registration",
      licence: "Tourism licence",
      pan: "Tax number (PAN)",
      insurance: "Staff insurance",
      memberships: "Memberships",
      agencyLicence: "Trekking agency licence",
      panCertificate: "PAN certificate",
      open: (title: string) => `Open the ${title.toLowerCase()} (new tab)`,
      impressum: "Impressum",
      terms: "Terms and conditions",
      privacy: "Privacy policy",
    },
    responsible: {
      heading: "Good for the people and places you visit",
      text: "Trekking keeps many mountain families going. We make sure the money and the respect go where they should.",
      practices: [
        { title: "Fair to porters", points: ["Weight limits on every load", "Warm gear and proper boots", "Insurance and fair pay"] },
        { title: "Money stays local", points: ["Sherpa guides from the Khumbu", "Family-run teahouses", "Meals bought on the trail"] },
        { title: "Leave no trace", points: ["No single-use plastic bottles", "All rubbish carried out", "Stay on marked trails"] },
        { title: "Respect local culture", points: ["Briefing on customs before you go", "Dress well near monasteries", "Ask before taking photos"] },
      ],
    },
  },
});
