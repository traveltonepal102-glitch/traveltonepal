import { defineWords } from "@/lib/i18n/words";

/** The About page's fixed words: headings used while Pages › About leaves one blank, labels, and screen-reader texts. */
export const ABOUT_WORDS = defineWords({
  en: {
    breadcrumb: { home: "Home", page: "About us" },
    stats: { label: "In numbers", travellers: "Travellers guided", regions: "Trekking regions", founded: "Founded" },
    photos: { team: (site: string) => `${site}'s team`, founderOf: (site: string) => `founder of ${site}` },
    /** The brand's own story beside the hero (design: About, the logo box). */
    logo: {
      alt: (site: string) => `${site} logo: a stone roof`,
      story: "Our logo is the black stone roof of a Tamang village house. It stands for shelter, home and heritage: what we want every guest to find on the trail.",
    },
    story: { eyebrow: "Our story", heading: "Our story", goals: "What we set out to do" },
    values: { eyebrow: "Our values", four: "Four things guide how we plan every trip", some: "What guides how we plan every trip" },
    team: { eyebrow: "Our team", heading: "Guides and hosts from the trail" },
    safety: { eyebrow: "Safety first", heading: "How we keep you safe on the trail" },
    licences: {
      eyebrow: "Trust and licences",
      heading: "A registered company with licensed guides",
      company: "Company",
      licence: "Tourism licence",
      registration: "Registered with",
      pan: "Tax number (PAN)",
      insurance: "Staff insurance",
      memberships: "Member of",
      office: "Office",
      agencyLicence: "Trekking agency licence",
      panCertificate: "PAN certificate",
      open: (title: string) => `Open the ${title.toLowerCase()} (new tab)`,
    },
  },
  de: {
    breadcrumb: { home: "Startseite", page: "Über uns" },
    stats: { label: "In Zahlen", travellers: "Begleitete Reisende", regions: "Trekkingregionen", founded: "Gegründet" },
    photos: { team: (site: string) => `Das Team von ${site}`, founderOf: (site: string) => `Gründer von ${site}` },
    logo: {
      alt: (site: string) => `Logo von ${site}: ein Steindach`,
      story: "Unser Logo ist das schwarze Steindach eines Tamang-Dorfhauses. Es steht für Geborgenheit, Heimat und Tradition: für das, was jeder Gast auf dem Trail bei uns finden soll.",
    },
    story: { eyebrow: "Unsere Geschichte", heading: "Unsere Geschichte", goals: "Was wir uns vorgenommen haben" },
    values: { eyebrow: "Unsere Werte", four: "Vier Grundsätze leiten uns bei der Planung jeder Reise", some: "Was uns bei der Planung jeder Reise leitet" },
    team: { eyebrow: "Unser Team", heading: "Guides und Gastgeber direkt vom Trail" },
    safety: { eyebrow: "Sicherheit zuerst", heading: "So sorgen wir unterwegs für Ihre Sicherheit" },
    licences: {
      eyebrow: "Vertrauen und Lizenzen",
      heading: "Ein registriertes Unternehmen mit lizenzierten Guides",
      company: "Unternehmen",
      licence: "Tourismuslizenz",
      registration: "Registriert bei",
      pan: "Steuernummer (PAN)",
      insurance: "Versicherung der Mitarbeiter",
      memberships: "Mitglied bei",
      office: "Büro",
      agencyLicence: "Lizenz als Trekkingagentur",
      panCertificate: "PAN-Bescheinigung",
      open: (title: string) => `${title} öffnen (neuer Tab)`,
    },
  },
});
