"use client";

import { GuidePage, type Guide } from "./handleiding/GuidePage";
import { faqPassword, googleBase, icons, needAccount, needTime } from "./handleiding/google";

/** Dutch source text; translations in src/i18n/dict/<taal>/HandleidingGA.json. Markup: see handleiding/rich.tsx. */
const guide: Guide = {
  ...googleBase,
  store: "achieve-ga-stappen",
  links: { ga: "https://analytics.google.com/" },
  eyebrow: "Handleiding · Google Analytics",
  brand: "Google Analytics.",
  intro:
    "In Google Analytics zie je hoeveel bezoekers je website heeft, waar ze vandaan komen en wat ze doen. Met deze stappen geef je Achieve veilig toegang. Je deelt geen wachtwoorden en je blijft zelf eigenaar.",
  need: [
    needAccount,
    ["Het adres van je website", "Dat vul je in als je in stap 2 een property aanmaakt.", <>{icons.globe}</>],
    ["Je bedrijfsgegevens", "De naam van je bedrijf, je branche en hoe groot je bedrijf is. Google vraagt erom bij het aanmaken.", <>{icons.doc}</>],
    needTime,
  ],
  stepsIntro:
    "Alles gebeurt op [analytics.google.com](~ga). Bij elke stap staat een knop die Google Analytics opent in een nieuw tabblad. Vink een stap af als hij klaar is; deze pagina onthoudt waar je bent.",
  steps: [
    {
      title: "Log in bij Google Analytics",
      why: "Google Analytics is gratis. Je logt in met het Google-account van je bedrijf.",
      open: { link: "ga", label: "Open Google Analytics" },
      todo: [
        "Ga naar [analytics.google.com](ga).",
        "Log in met het Google-account van je bedrijf.",
        "Zie je al gegevens van je website? Dan heb je Google Analytics al. Ga naar stap 3.",
      ],
      note: {
        text: "**Tip:** weet je niet zeker of er al een account is, bijvoorbeeld van een vorig bureau of je webbouwer? Vraag het ons, dan zoeken we het samen uit.",
      },
    },
    {
      title: "Maak een account en property aan",
      why: "Het account staat op naam van je bedrijf. De property hoort bij je website en verzamelt straks de bezoekersgegevens.",
      skip: "Heb je al een account en property voor je website? Ga naar stap 3.",
      open: { link: "ga", label: "Open Google Analytics" },
      todo: [
        "Klik op **Meting starten**. Zie je die knop niet, ga dan naar **Beheer** en klik op **Maken** › **Account**.",
        "Vul bij **Accountnaam** de naam van je bedrijf in en klik op **Volgende**.",
        "Vul bij **Propertynaam** het adres van je website in, kies tijdzone **Nederland** en valuta **Euro (EUR)**.",
        "Vul je branche en de grootte van je bedrijf in en accepteer de servicevoorwaarden.",
        "Kies als platform **Web**. De meetcode hoef je niet zelf te plaatsen: dat doen wij.",
      ],
    },
    {
      title: "Geef Achieve toegang",
      why: "De laatste stap. Je voegt ons Google-account toe als gebruiker, zonder dat je wachtwoorden deelt. Je kunt de toegang altijd weer intrekken.",
      path: ["Beheer", "Toegangsbeheer voor account"],
      open: { link: "ga", label: "Open Google Analytics" },
      todo: [
        "Klik linksonder op **Beheer** (het tandwiel).",
        "Klik onder **Account** op **Toegangsbeheer voor account**.",
        "Klik rechtsboven op **+** en kies **Gebruikers toevoegen**.",
        "Vul ons e-mailadres in: {ID}",
        "Kies de rol **Beheerder** en klik op **Toevoegen**.",
      ],
      note: { text: "Wil je ons alleen toegang geven tot één website? Kies dan **Toegangsbeheer voor property** in plaats van het account." },
    },
  ],
  faq: [
    ["Blijf ik eigenaar van mijn Google Analytics-account?", "Ja. Het account staat op het Google-account van je bedrijf. Wij krijgen alleen toegang om voor je te werken. Wil je stoppen, dan haal je ons weg via Beheer › Toegangsbeheer voor account."],
    faqPassword,
    ["Waarom de rol Beheerder?", "Als Beheerder kunnen we Google Analytics koppelen aan Google Ads en Search Console, en collega's van Achieve toegang geven, zodat jij dat niet steeds hoeft te doen."],
    ["Ik zie Toegangsbeheer niet.", "Dan ben je waarschijnlijk geen beheerder van het account. Vraag de persoon die het beheert om stap 3 te doen, of om jou beheerder te maken."],
    ["Ik had vroeger Universal Analytics.", "Die oude versie werkt niet meer en verzamelt geen gegevens. Maak in stap 2 een nieuwe property aan; wij richten de metingen opnieuw in."],
  ],
  mailSubject: "Toegang Google Analytics gegeven",
};

export function HandleidingGAContent() {
  return <GuidePage g={guide} />;
}
