import type { PageId } from "@/i18n/config";

/** One local landing page ("Marketingbureau <plaats>"). All text is Dutch and goes through t(). */
export type LocalPage = {
  page: PageId;
  /** Shown as metadata and used for structured data. */
  title: string;
  description: string;
  areaServed: string[];
  h1: string;
  h1Accent: string;
  intro: string;
  reasons: { title: string; text: string }[];
  casesLead: string;
  cases: { page: PageId; img: string; place: string; name: string; text: string }[];
  faqAccent: string;
  /** Answers may contain one [link] that points to `link`. */
  faq: { q: string; a: string; link?: PageId }[];
};

/** Client work in the region (images are 800px versions). */
const CASES = {
  buru: { page: "CaseBuru", img: "/media/projects/buru-construction-01-800.webp", place: "Rotterdam", name: "Buru Construction", text: "Een nieuw merk met een eigen stier als mascotte, en een website die erbij past." },
  cherries: { page: "CaseCherries", img: "/media/projects/cherries-01-800.webp", place: "Rotterdam", name: "Cherries", text: "Een speelse Shopify-webshop voor trendy telefoonaccessoires." },
  sharkys: { page: "CaseSharkys", img: "/media/cases/sharkys-laptop-800.webp", place: "Capelle aan den IJssel", name: "Sharkys", text: "Een nieuwe website waarop bezoekers in één klik een try-out van 3 dagen claimen." },
  greenteam: { page: "CaseGreenTeam", img: "/media/projects/greenteam-01-800.webp", place: "Capelle aan den IJssel", name: "GreenTeam", text: "Een website met een prijscalculator die direct een eerlijke prijsindicatie geeft." },
  minimasters: { page: "CaseMinimasters", img: "/media/projects/minimasters-playground-22-800.webp", place: "Waddinxveen", name: "Minimasters Playground", text: "Een website en raamstickering, van idee tot oplevering." },
  gromotion: { page: "CaseGromotion", img: "/media/projects/gromotion-01-800.webp", place: "Hendrik-Ido-Ambacht", name: "Gromotion", text: "Een nieuw logo en een frisse website voor een fysiotherapiepraktijk." },
} satisfies Record<string, LocalPage["cases"][number]>;

const ONE_TEAM = {
  title: "Eén team voor merk, website en marketing",
  text: "Per dienst een eigen specialist, en één vast aanspreekpunt. Je hoeft niet zelf drie bureaus aan elkaar te knopen.",
};

export const rotterdam: LocalPage = {
  page: "MarketingbureauRotterdam",
  title: "Marketingbureau Rotterdam | Achieve uit Capelle aan den IJssel",
  description:
    "Op zoek naar een marketingbureau in Rotterdam? Achieve zit in Capelle aan den IJssel: merk, website en online marketing onder één dak. Plan je groeigesprek.",
  areaServed: ["Rotterdam", "Capelle aan den IJssel"],
  h1: "Marketingbureau voor Rotterdam,",
  h1Accent: "om de hoek.",
  intro:
    "Achieve zit in Capelle aan den IJssel, vlak bij Rotterdam. Merk, website en online marketing onder één dak, met mensen die je ook gewoon in het echt spreekt.",
  reasons: [
    {
      title: "Aan tafel, niet alleen op een scherm",
      text: "Je groeigesprek kan gewoon bij ons op kantoor in Capelle aan den IJssel, vlak bij Rotterdam. Liever online? Dat kan ook.",
    },
    {
      title: "Gevonden worden in je eigen regio",
      text: "We zorgen dat Rotterdammers je vinden: met je Google Bedrijfsprofiel, lokale zoekwoorden en advertenties die alleen draaien in Rotterdam en omgeving.",
    },
    ONE_TEAM,
  ],
  casesLead: "Een greep uit wat we deden voor ondernemers in en rond Rotterdam.",
  cases: [CASES.buru, CASES.cherries, CASES.sharkys, CASES.greenteam, CASES.minimasters, CASES.gromotion],
  faqAccent: "Rotterdam.",
  faq: [
    {
      q: "Zit Achieve in Rotterdam?",
      a: "Bijna. Ons kantoor staat aan de Cypresbaan 3 in Capelle aan den IJssel, direct naast Rotterdam en goed bereikbaar met auto en openbaar vervoer.",
    },
    {
      q: "Kan ik langskomen voor een kennismaking?",
      a: "Graag. Het groeigesprek kan bij ons aan tafel in Capelle. Liever online? Dat kan ook. [Plan je groeigesprek] en we spreken een moment af.",
      link: "Contact",
    },
    {
      q: "Werken jullie alleen voor bedrijven in Rotterdam?",
      a: "Nee. We werken voor ondernemers in heel Nederland en daarbuiten. Zit je in Rotterdam of omgeving, dan is langskomen wel extra makkelijk.",
    },
    {
      q: "Kunnen jullie zorgen dat ik in Rotterdam beter gevonden word?",
      a: "Ja. We zetten je Google Bedrijfsprofiel goed neer, schrijven pagina's op de zoekwoorden waar Rotterdammers op zoeken en richten je advertenties op Rotterdam en omgeving, zodat je budget niet wegloopt naar de rest van het land.",
    },
    {
      q: "Wat kost een marketingbureau in Rotterdam?",
      a: "Bij Achieve werk je met vaste pakketten en heldere prijzen. Op onze [tarievenpagina] zie je per dienst wat het kost.",
      link: "Tarieven",
    },
  ],
};

export const capelle: LocalPage = {
  page: "MarketingbureauCapelle",
  title: "Marketingbureau Capelle aan den IJssel | Achieve",
  description:
    "Op zoek naar een marketingbureau in Capelle aan den IJssel? Achieve zit aan de Cypresbaan: merk, website en online marketing onder één dak. Plan je groeigesprek.",
  areaServed: ["Capelle aan den IJssel"],
  h1: "Marketingbureau in Capelle aan den IJssel,",
  h1Accent: "in je eigen stad.",
  intro:
    "Achieve is een marketingbureau uit Capelle aan den IJssel, met ons kantoor aan de Cypresbaan. Merk, website en online marketing onder één dak, met mensen die je ook gewoon in het echt spreekt.",
  reasons: [
    {
      title: "Aan tafel in je eigen stad",
      text: "Je groeigesprek voeren we gewoon bij ons op kantoor aan de Cypresbaan in Capelle. Je hoeft er de stad niet voor uit. Liever online? Dat kan ook.",
    },
    {
      title: "Gevonden worden in Capelle",
      text: "We zorgen dat Capellenaren je vinden: met je Google Bedrijfsprofiel, lokale zoekwoorden en advertenties die alleen draaien in Capelle en omgeving.",
    },
    ONE_TEAM,
  ],
  casesLead: "Een greep uit wat we deden voor ondernemers in Capelle en de regio eromheen.",
  cases: [CASES.sharkys, CASES.greenteam, CASES.buru, CASES.cherries, CASES.minimasters, CASES.gromotion],
  faqAccent: "Capelle.",
  faq: [
    {
      q: "Waar zit Achieve in Capelle aan den IJssel?",
      a: "Ons kantoor staat aan de Cypresbaan 3 (2908 LT) in Capelle aan den IJssel, goed bereikbaar met auto en openbaar vervoer.",
    },
    {
      q: "Kan ik langskomen voor een kennismaking?",
      a: "Graag. Het groeigesprek kan bij ons aan tafel aan de Cypresbaan. Liever online? Dat kan ook. [Plan je groeigesprek] en we spreken een moment af.",
      link: "Contact",
    },
    {
      q: "Werken jullie alleen voor bedrijven in Capelle?",
      a: "Nee. We werken voor ondernemers in heel Nederland en daarbuiten, ook in [Rotterdam] en de rest van de regio. Zit je in Capelle, dan ben je wel heel snel bij ons.",
      link: "MarketingbureauRotterdam",
    },
    {
      q: "Kunnen jullie zorgen dat ik in Capelle beter gevonden word?",
      a: "Ja. We zetten je Google Bedrijfsprofiel goed neer, schrijven pagina's op de zoekwoorden waar mensen in Capelle op zoeken en richten je advertenties op Capelle en omgeving, zodat je budget niet wegloopt naar de rest van het land.",
    },
    {
      q: "Wat kost een marketingbureau in Capelle aan den IJssel?",
      a: "Bij Achieve werk je met vaste pakketten en heldere prijzen. Op onze [tarievenpagina] zie je per dienst wat het kost.",
      link: "Tarieven",
    },
  ],
};

export const dordrecht: LocalPage = {
  page: "MarketingbureauDordrecht",
  title: "Marketingbureau Dordrecht | Achieve uit Capelle aan den IJssel",
  description:
    "Op zoek naar een marketingbureau in Dordrecht? Achieve zit via de A16 vlakbij, in Capelle aan den IJssel: merk, website en online marketing onder één dak.",
  areaServed: ["Dordrecht"],
  h1: "Marketingbureau voor Dordrecht,",
  h1Accent: "via de A16.",
  intro:
    "Achieve zit in Capelle aan den IJssel, via de A16 snel bereikbaar vanuit Dordrecht en de rest van de Drechtsteden. Merk, website en online marketing onder één dak, met mensen die je ook gewoon in het echt spreekt.",
  reasons: [
    {
      title: "Aan tafel, niet alleen op een scherm",
      text: "Je groeigesprek kan gewoon bij ons op kantoor in Capelle aan den IJssel, via de A16 snel bereikbaar vanuit Dordrecht. Liever online? Dat kan ook.",
    },
    {
      title: "Gevonden worden in de Drechtsteden",
      text: "We zorgen dat Dordtenaren je vinden: met je Google Bedrijfsprofiel, lokale zoekwoorden en advertenties die alleen draaien in Dordrecht en omgeving.",
    },
    ONE_TEAM,
  ],
  casesLead: "Een greep uit wat we deden voor ondernemers in de Drechtsteden en de rest van de regio.",
  cases: [CASES.gromotion, CASES.buru, CASES.cherries, CASES.sharkys, CASES.greenteam, CASES.minimasters],
  faqAccent: "Dordrecht.",
  faq: [
    {
      q: "Zit Achieve in Dordrecht?",
      a: "Nee. Ons kantoor staat aan de Cypresbaan 3 in Capelle aan den IJssel. Vanuit Dordrecht ben je er via de A16 snel, en een gesprek kan ook gewoon online.",
    },
    {
      q: "Kan ik langskomen voor een kennismaking?",
      a: "Graag. Het groeigesprek kan bij ons aan tafel in Capelle. Liever online? Dat kan ook. [Plan je groeigesprek] en we spreken een moment af.",
      link: "Contact",
    },
    {
      q: "Werken jullie al voor bedrijven in de Drechtsteden?",
      a: "Ja. Voor Gromotion, een fysiotherapiepraktijk in Hendrik-Ido-Ambacht, maakten we een nieuw logo en een frisse website. [Bekijk de case] om te zien hoe dat ging.",
      link: "CaseGromotion",
    },
    {
      q: "Kunnen jullie zorgen dat ik in Dordrecht beter gevonden word?",
      a: "Ja. We zetten je Google Bedrijfsprofiel goed neer, schrijven pagina's op de zoekwoorden waar Dordtenaren op zoeken en richten je advertenties op Dordrecht en omgeving, zodat je budget niet wegloopt naar de rest van het land.",
    },
    {
      q: "Wat kost een marketingbureau in Dordrecht?",
      a: "Bij Achieve werk je met vaste pakketten en heldere prijzen. Op onze [tarievenpagina] zie je per dienst wat het kost.",
      link: "Tarieven",
    },
  ],
};
