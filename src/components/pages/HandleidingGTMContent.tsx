"use client";

import { GuidePage, type Guide } from "./handleiding/GuidePage";
import { faqPassword, googleBase, icons, needAccount, needTime } from "./handleiding/google";

/** Dutch source text; translations in src/i18n/dict/<taal>/HandleidingGTM.json. Markup: see handleiding/rich.tsx. */
const guide: Guide = {
  ...googleBase,
  store: "achieve-gtm-stappen",
  links: { gtm: "https://tagmanager.google.com/" },
  eyebrow: "Handleiding · Google Tag Manager",
  brand: "Tag Manager.",
  intro:
    "Met Google Tag Manager meten we wat er op je website gebeurt, zoals aanvragen en aankopen. Met deze stappen geef je Achieve veilig toegang. Je deelt geen wachtwoorden en je blijft zelf eigenaar.",
  need: [
    needAccount,
    ["Het adres van je website", "Dat vul je in als je in stap 2 een container aanmaakt.", <>{icons.globe}</>],
    ["Toegang tot je website", "Of de gegevens van wie je website beheert. Wij zetten de code van Tag Manager op je site, en daar hebben we soms een inlog voor nodig.", <>{icons.doc}</>],
    needTime,
  ],
  stepsIntro:
    "Alles gebeurt op [tagmanager.google.com](~gtm). Bij elke stap staat een knop die Tag Manager opent in een nieuw tabblad. Vink een stap af als hij klaar is; deze pagina onthoudt waar je bent.",
  steps: [
    {
      title: "Log in bij Google Tag Manager",
      why: "Tag Manager is gratis. Je logt in met het Google-account van je bedrijf.",
      open: { link: "gtm", label: "Open Google Tag Manager" },
      todo: [
        "Ga naar [tagmanager.google.com](gtm).",
        "Log in met het Google-account van je bedrijf.",
        "Zie je al een account met de naam van je bedrijf? Dan heb je Tag Manager al. Ga naar stap 3.",
      ],
      note: {
        text: "**Tip:** weet je niet zeker of er al een account is, bijvoorbeeld van een vorig bureau of je webbouwer? Vraag het ons, dan zoeken we het samen uit.",
      },
    },
    {
      title: "Maak een account en container aan",
      why: "Het account staat op naam van je bedrijf. De container hoort bij je website en bevat straks alle metingen.",
      skip: "Heb je al een account en container? Ga naar stap 3.",
      open: { link: "gtm", label: "Open Google Tag Manager" },
      todo: [
        "Klik op **Account maken**.",
        "Vul bij **Accountnaam** de naam van je bedrijf in en kies land **Nederland**.",
        "Vul bij **Containernaam** het adres van je website in, bijvoorbeeld jouwbedrijf.nl, en kies **Web**.",
        "Klik op **Maken** en accepteer de servicevoorwaarden.",
        "Je ziet nu een venster met code. Dat mag je sluiten: die code zetten wij op je website.",
      ],
    },
    {
      title: "Geef Achieve toegang",
      why: "De laatste stap. Je voegt ons Google-account toe als gebruiker, zonder dat je wachtwoorden deelt. Je kunt de toegang altijd weer intrekken.",
      path: ["Beheer", "Gebruikersbeheer"],
      open: { link: "gtm", label: "Open Google Tag Manager" },
      todo: [
        "Klik bovenaan op **Beheer**.",
        "Klik in de kolom **Account** op **Gebruikersbeheer**.",
        "Klik rechtsboven op **+** en kies **Nieuwe gebruikers toevoegen**.",
        "Vul ons e-mailadres in: {ID}",
        "Zet **Accountrechten** op **Beheerder**.",
        "Zet bij **Containerrechten** je website op **Publiceren** en klik op **Uitnodigen**.",
      ],
      note: { text: "Stuur ons ook je **container-ID**. Dat staat rechtsboven in Tag Manager en begint met **GTM-**." },
    },
  ],
  faq: [
    ["Blijf ik eigenaar van mijn Tag Manager-account?", "Ja. Het account staat op het Google-account van je bedrijf. Wij krijgen alleen toegang om voor je te werken. Wil je stoppen, dan haal je ons weg via Beheer › Gebruikersbeheer."],
    faqPassword,
    ["Waarom Beheerder en Publiceren?", "Met Publiceren kunnen we nieuwe metingen zelf live zetten. Als Beheerder kunnen we ook collega's van Achieve toegang geven, zodat jij dat niet steeds hoeft te doen."],
    ["Ik zie Gebruikersbeheer niet.", "Dan ben je waarschijnlijk geen beheerder van het account. Vraag de persoon die het beheert om stap 3 te doen, of om jou beheerder te maken."],
    ["En de cookiemelding?", "Meten mag pas als een bezoeker toestemming geeft. Wij zorgen dat Tag Manager samenwerkt met de cookiemelding op je website."],
  ],
  mailSubject: "Toegang Google Tag Manager gegeven",
};

export function HandleidingGTMContent() {
  return <GuidePage g={guide} />;
}
