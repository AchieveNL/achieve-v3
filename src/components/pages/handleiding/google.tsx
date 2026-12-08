import type { Guide } from "./GuidePage";

/**
 * Shared parts of the Google guides (Tag Manager, Analytics, Ads, Merchant Center).
 * Achieve uses one Google account for all Google tools: marketing@achieve.nl (Karim, 8 dec 2026).
 * Google shows its menus in the visitor's own language, so the Dutch text uses the Dutch menu names
 * and the translations use the English ones, with a note that names can differ.
 */
export const GOOGLE_ACCOUNT = "marketing@achieve.nl";

export const icons = {
  person: [<circle key="a" cx="12" cy="8" r="4" />, <path key="b" d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6" />],
  globe: [<circle key="a" cx="12" cy="12" r="9" />, <path key="b" d="M3 12h18M12 3c2.5 2.6 3.8 5.6 3.8 9s-1.3 6.4-3.8 9c-2.5-2.6-3.8-5.6-3.8-9S9.5 5.6 12 3z" />],
  doc: [<rect key="a" x="4" y="3" width="16" height="18" rx="3" />, <path key="b" d="M8 8h8M8 12h8M8 16h5" />],
  card: [<rect key="a" x="2" y="5" width="20" height="14" rx="3" />, <path key="b" d="M2 10h20M6 15h4" />],
  clock: [<circle key="a" cx="12" cy="12" r="9" />, <path key="b" d="M12 7v5l3 2" />],
  box: [<path key="a" d="M3 7l9-4 9 4-9 4z" />, <path key="b" d="M3 7v10l9 4 9-4V7M12 11v10" />],
};

export const needAccount: Guide["need"][number] = [
  "Een Google-account van je bedrijf",
  "Bij voorkeur een algemeen adres, zoals info@ of marketing@ van je eigen domein, en niet het privéaccount van een medewerker.",
  <>{icons.person}</>,
];

export const needTime: Guide["need"][number] = [
  "Ongeveer 5 minuten",
  "Meer tijd kost het niet. Doe het op je computer; op je telefoon zijn niet alle instellingen te zien.",
  <>{icons.clock}</>,
];

export const googleBase = {
  id: GOOGLE_ACCOUNT,
  idKind: "mail" as const,
  idLabel: "Het Google-account van Achieve",
  stepsHead: "In drie stappen",
  multiNote:
    "Heb je meer dan één Google-account? Controleer dan rechtsboven of je bent ingelogd met het account van je bedrijf. Google toont de menu's in je eigen taal; heet iets bij jou net anders, kies dan het woord dat er het meest op lijkt.",
};

export const faqPassword: [string, string] = [
  "Moet ik mijn wachtwoord met jullie delen?",
  "Nee, nooit. Wij loggen in met ons eigen Google-account, marketing@achieve.nl. Vraagt iemand namens ons om je wachtwoord, neem dan contact met ons op.",
];
