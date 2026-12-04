import type { PageId } from "@/i18n/config";

/** Local questions. Answers may contain one [link] that points to `link`. */
export const rotterdamFaq: { q: string; a: string; link?: PageId }[] = [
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
];
