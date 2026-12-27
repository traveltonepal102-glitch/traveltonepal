import type { TrekListLength, TrekListSeason, TrekListShortcut, TrekListSort } from "./trekList";

/** The fixed words of a region website's Treks page (neutral German: right for "Sie" and "du" websites). */
export type TrekListWords = {
  searchLabel: string;
  placeholder: string;
  search: string;
  clearSearch: string;
  heading: string;
  shortcuts: string;
  allTreks: string;
  shortcut: Record<TrekListShortcut, string>;
  filters: string;
  closeFilters: string;
  clearAll: string;
  removeFilter: (name: string) => string;
  show: (count: number) => string;
  length: string;
  anyLength: string;
  lengths: Record<TrekListLength, string>;
  season: string;
  seasons: Record<TrekListSeason, string>;
  level: string;
  sort: string;
  sorts: Record<TrekListSort, string>;
  /** What follows the number: "treks found". */
  found: (count: number) => string;
  noMatch: string;
  noMatchHint: string;
  facts: { treks: (count: number) => string; days: (range: string) => string; from: (price: string) => string; private: string };
  card: { days: string; highestPoint: string; bestMonths: string; from: string; perPerson: string; onRequest: string; view: string; ask: string; askAbout: (trek: string) => string; message: (trek: string) => string };
  help: { title: string; text: string; whatsApp: string; email: string; message: string };
};

export const TREK_LIST_WORDS = {
  en: {
    searchLabel: "Search treks",
    placeholder: "Search a trek or place",
    search: "Search",
    clearSearch: "Clear the search",
    heading: "All treks",
    shortcuts: "Quick filters",
    allTreks: "All treks",
    shortcut: { popular: "Most popular", short: "Under 10 days", easy: "Easy treks", high: "Above 5,000 m" },
    filters: "Filters",
    closeFilters: "Close filters",
    clearAll: "Clear all",
    removeFilter: (name) => `Remove filter: ${name}`,
    show: (count) => (count === 0 ? "No treks match" : `Show ${count} ${count === 1 ? "trek" : "treks"}`),
    length: "Trek length",
    anyLength: "Any length",
    lengths: { "1": "1 day", "2-5": "2 to 5 days", "6-9": "6 to 9 days", "10-15": "10 to 15 days", "16plus": "16+ days" },
    season: "Season",
    seasons: { spring: "Spring (Mar–May)", autumn: "Autumn (Sep–Nov)", winter: "Winter (Dec–Feb)", monsoon: "Monsoon (Jun–Aug)" },
    level: "Difficulty",
    sort: "Sort by",
    sorts: { recommended: "Recommended", price: "Price: low to high", duration: "Duration: short to long", altitude: "Highest altitude" },
    found: (count) => (count === 1 ? "trek found" : "treks found"),
    noMatch: "No treks match these filters",
    noMatchHint: "Try another place or a shorter word, or remove a filter.",
    facts: { treks: (count) => `${count} ${count === 1 ? "trek" : "treks"}`, days: (range) => `${range} ${range === "1" ? "day" : "days"}`, from: (price) => `From ${price}`, private: "Private, on your dates" },
    card: {
      days: "Length",
      highestPoint: "Highest point",
      bestMonths: "Best months",
      from: "From",
      perPerson: "per person",
      onRequest: "Price on request",
      view: "View trek",
      ask: "Ask",
      askAbout: (trek) => `Ask about ${trek} on WhatsApp`,
      message: (trek) => `Hello! I have a question about this trek: ${trek}.`,
    },
    help: { title: "Not sure which trek?", text: "Tell us your dates and fitness. We suggest the right one.", whatsApp: "Ask on WhatsApp", email: "Email us", message: "Hello! I'm not sure which trek suits me. Can you help me choose?" },
  },
  de: {
    searchLabel: "Treks durchsuchen",
    placeholder: "Trek oder Ort suchen",
    search: "Suchen",
    clearSearch: "Suche löschen",
    heading: "Alle Treks",
    shortcuts: "Schnellfilter",
    allTreks: "Alle Treks",
    shortcut: { popular: "Am beliebtesten", short: "Unter 10 Tagen", easy: "Leichte Treks", high: "Über 5.000 m" },
    filters: "Filter",
    closeFilters: "Filter schließen",
    clearAll: "Zurücksetzen",
    removeFilter: (name) => `Filter entfernen: ${name}`,
    show: (count) => (count === 0 ? "Kein Trek passt" : `${count} ${count === 1 ? "Trek" : "Treks"} zeigen`),
    length: "Dauer",
    anyLength: "Jede Dauer",
    lengths: { "1": "1 Tag", "2-5": "2 bis 5 Tage", "6-9": "6 bis 9 Tage", "10-15": "10 bis 15 Tage", "16plus": "Ab 16 Tagen" },
    season: "Reisezeit",
    seasons: { spring: "Frühling (März–Mai)", autumn: "Herbst (Sep–Nov)", winter: "Winter (Dez–Feb)", monsoon: "Monsun (Jun–Aug)" },
    level: "Schwierigkeit",
    sort: "Sortieren",
    sorts: { recommended: "Empfohlen", price: "Preis: niedrig bis hoch", duration: "Dauer: kurz bis lang", altitude: "Höchster Punkt" },
    found: (count) => (count === 1 ? "Trek gefunden" : "Treks gefunden"),
    noMatch: "Kein Trek passt zu diesen Filtern",
    noMatchHint: "Ein anderer Ort, ein kürzeres Wort oder ein Filter weniger hilft oft weiter.",
    facts: { treks: (count) => `${count} ${count === 1 ? "Trek" : "Treks"}`, days: (range) => `${range} ${range === "1" ? "Tag" : "Tage"}`, from: (price) => `Ab ${price}`, private: "Privat, am Wunschtermin" },
    card: {
      days: "Dauer",
      highestPoint: "Höchster Punkt",
      bestMonths: "Beste Reisezeit",
      from: "ab",
      perPerson: "pro Person",
      onRequest: "Preis auf Anfrage",
      view: "Zum Trek",
      ask: "Fragen",
      askAbout: (trek) => `Auf WhatsApp nach ${trek} fragen`,
      message: (trek) => `Hallo! Ich habe eine Frage zu diesem Trek: ${trek}.`,
    },
    help: { title: "Welcher Trek passt?", text: "Reisedaten und Kondition genügen: Wir schlagen den passenden Trek vor.", whatsApp: "Auf WhatsApp fragen", email: "E-Mail schreiben", message: "Hallo! Ich bin nicht sicher, welcher Trek zu mir passt, und hätte gern Hilfe bei der Auswahl." },
  },
} satisfies Record<"en" | "de", TrekListWords>;

export type TrekListLanguage = keyof typeof TREK_LIST_WORDS;
