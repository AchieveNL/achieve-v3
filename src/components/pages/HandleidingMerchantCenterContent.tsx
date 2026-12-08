"use client";

import { GuidePage, type Guide } from "./handleiding/GuidePage";
import { faqPassword, googleBase, icons, needAccount } from "./handleiding/google";

/** Dutch source text; translations in src/i18n/dict/<taal>/HandleidingMerchantCenter.json. Markup: see handleiding/rich.tsx. */
const guide: Guide = {
  ...googleBase,
  store: "achieve-merchantcenter-stappen",
  links: { mc: "https://merchants.google.com/" },
  eyebrow: "Handleiding · Google Merchant Center",
  brand: "Merchant Center.",
  intro:
    "Via Google Merchant Center komen je producten in Google Shopping en in je Google Ads-campagnes. Met deze stappen zet je Merchant Center klaar en geef je Achieve veilig toegang. Je deelt geen wachtwoorden en je blijft zelf eigenaar.",
  need: [
    needAccount,
    ["Het adres van je webshop", "En als je webshop draait op bijvoorbeeld Shopify of WooCommerce: een inlog voor het beheer, zodat we je producten automatisch kunnen laten inlezen.", <>{icons.globe}</>],
    ["Je bedrijfsgegevens", "Bedrijfsnaam, adres en telefoonnummer zoals op je website. Google controleert of die overeenkomen.", <>{icons.doc}</>],
    ["Je verzend- en retourbeleid", "Verzendkosten, levertijd en retourtermijn. Die moeten ook op je website staan.", <>{icons.box}</>],
  ],
  stepsIntro:
    "Alles gebeurt op [merchants.google.com](~mc). Bij elke stap staat een knop die Merchant Center opent in een nieuw tabblad. Vink een stap af als hij klaar is; deze pagina onthoudt waar je bent.",
  steps: [
    {
      title: "Log in bij Google Merchant Center",
      why: "Merchant Center is gratis. Je logt in met het Google-account van je bedrijf.",
      open: { link: "mc", label: "Open Merchant Center" },
      todo: [
        "Ga naar [merchants.google.com](mc).",
        "Log in met het Google-account van je bedrijf.",
        "Zie je al een Merchant Center-account met de naam van je bedrijf? Ga dan naar stap 3.",
      ],
      note: {
        text: "**Tip:** weet je niet zeker of er al een account is, bijvoorbeeld van een vorig bureau of je webshopbouwer? Vraag het ons, dan zoeken we het samen uit.",
      },
    },
    {
      title: "Maak een Merchant Center-account aan",
      why: "Hier staan straks je producten, met prijzen en voorraad. Het account staat op naam van je bedrijf.",
      skip: "Heb je al een Merchant Center-account? Ga naar stap 3.",
      open: { link: "mc", label: "Open Merchant Center" },
      todo: [
        "Klik op **Aan de slag** of **Aanmelden voor Merchant Center**.",
        "Vul de naam van je bedrijf in, kies land **Nederland** en vul het adres van je webshop in.",
        "Google vraagt je je website te bevestigen. Lukt dat niet meteen, sla het dan over: dat regelen wij als we toegang hebben.",
        "Accepteer de servicevoorwaarden.",
      ],
      note: { text: "Je hoeft nog geen producten toe te voegen. Dat doen wij, via een koppeling met je webshop." },
    },
    {
      title: "Geef Achieve toegang",
      why: "De laatste stap. Je voegt ons Google-account toe als gebruiker, zonder dat je wachtwoorden deelt. Je kunt de toegang altijd weer intrekken.",
      path: ["Instellingen", "Personen en toegang"],
      open: { link: "mc", label: "Open Merchant Center" },
      todo: [
        "Klik links op **Instellingen** (het tandwiel) en kies **Personen en toegang**.",
        "Klik op **Persoon toevoegen**.",
        "Vul ons e-mailadres in: {ID}",
        "Kies **Beheerder** en klik op **Persoon toevoegen** of **Opslaan**.",
      ],
      note: { text: "Stuur ons ook je **Merchant Center-ID**. Dat nummer staat rechtsboven, bij de naam van je bedrijf." },
    },
  ],
  faq: [
    ["Blijf ik eigenaar van mijn Merchant Center-account?", "Ja. Het account staat op het Google-account van je bedrijf. Wij krijgen alleen toegang om voor je te werken. Wil je stoppen, dan haal je ons weg via Instellingen › Personen en toegang."],
    faqPassword,
    ["Moet ik mijn producten zelf toevoegen?", "Nee. Wij koppelen je webshop, zodat je producten, prijzen en voorraad automatisch worden bijgewerkt."],
    ["Ik zie Personen en toegang niet.", "Dan ben je waarschijnlijk geen beheerder van het account. Vraag de persoon die het beheert om stap 3 te doen, of om jou beheerder te maken."],
    ["Moet ik Merchant Center aan Google Ads koppelen?", "Dat doen wij, zodra we toegang hebben tot allebei. Heb je nog geen Google Ads-account, volg dan ook onze handleiding voor Google Ads."],
  ],
  mailSubject: "Toegang Merchant Center gegeven",
};

export function HandleidingMerchantCenterContent() {
  return <GuidePage g={guide} />;
}
