"use client";

import { GuidePage, type Guide } from "./handleiding/GuidePage";
import { faqPassword, googleBase, icons, needAccount, needTime } from "./handleiding/google";

/** Dutch source text; translations in src/i18n/dict/<taal>/HandleidingGoogleAds.json. Markup: see handleiding/rich.tsx. */
const guide: Guide = {
  ...googleBase,
  store: "achieve-googleads-stappen",
  links: { ads: "https://ads.google.com/" },
  eyebrow: "Handleiding · Google Ads",
  brand: "Google Ads.",
  intro:
    "Met Google Ads adverteer je in Google, op YouTube en op andere websites. Met deze stappen zet je een advertentieaccount klaar en geef je Achieve veilig toegang. Je deelt geen wachtwoorden en je blijft zelf eigenaar.",
  need: [
    needAccount,
    ["Je bedrijfsgegevens", "Bedrijfsnaam en adres zoals op je facturen, en je btw-nummer. Google zet ze op de facturen.", <>{icons.doc}</>],
    ["Een betaalmethode", "Bijvoorbeeld een creditcard of automatische incasso. Google schrijft de advertentiekosten daar rechtstreeks van af.", <>{icons.card}</>],
    needTime,
  ],
  stepsIntro:
    "Alles gebeurt op [ads.google.com](~ads). Bij elke stap staat een knop die Google Ads opent in een nieuw tabblad. Vink een stap af als hij klaar is; deze pagina onthoudt waar je bent.",
  steps: [
    {
      title: "Log in bij Google Ads",
      why: "Je logt in met het Google-account van je bedrijf. Een account aanmaken is gratis; je betaalt alleen voor je advertenties.",
      open: { link: "ads", label: "Open Google Ads" },
      todo: [
        "Ga naar [ads.google.com](ads).",
        "Log in met het Google-account van je bedrijf.",
        "Zie je al een account met een klant-ID, zoals 123-456-7890? Dan heb je Google Ads al. Ga naar stap 3.",
      ],
      note: {
        text: "**Tip:** weet je niet zeker of er al een account is, bijvoorbeeld van een vorig bureau? Vraag het ons, dan zoeken we het samen uit.",
      },
    },
    {
      title: "Maak een advertentieaccount aan",
      why: "Hier draaien je campagnes en hier betaal je de advertentiekosten. Het account staat op jouw naam.",
      skip: "Adverteer je al met Google Ads? Ga naar stap 3.",
      open: { link: "ads", label: "Open Google Ads" },
      todo: [
        "Klik op **Nu beginnen** of **Nieuw Google Ads-account**.",
        "Google wil je meteen een eerste campagne laten maken. Dat hoeft niet: kies **Overschakelen naar expertmodus** en daarna **Account maken zonder campagne**. De campagnes zetten wij voor je op.",
        "Kies land **Nederland**, tijdzone **Amsterdam** en valuta **Euro (EUR)**, en klik op **Verzenden**.",
        "Vul onder **Facturering** je bedrijfsgegevens en je betaalmethode in.",
      ],
      note: { warn: true, text: "De valuta kun je later **niet meer wijzigen**. Controleer alles goed voordat je bevestigt." },
    },
    {
      title: "Geef Achieve toegang",
      why: "De laatste stap. Je voegt ons Google-account toe als gebruiker, zonder dat je wachtwoorden deelt. Je kunt de toegang altijd weer intrekken.",
      path: ["Beheerder", "Toegang en beveiliging"],
      open: { link: "ads", label: "Open Google Ads" },
      todo: [
        "Klik in het menu links op **Beheerder** (het tandwiel).",
        "Klik op **Toegang en beveiliging**.",
        "Klik op **+** om iemand uit te nodigen.",
        "Vul ons e-mailadres in: {ID}",
        "Kies het toegangsniveau **Beheerder** en klik op **Uitnodiging verzenden**.",
      ],
      note: { text: "Stuur ons ook je **klant-ID**. Dat is het nummer van 10 cijfers rechtsboven in Google Ads, zoals 123-456-7890." },
    },
  ],
  faq: [
    ["Blijf ik eigenaar van mijn Google Ads-account?", "Ja. Het account en de betaalgegevens staan op jouw naam. Wij krijgen alleen toegang om voor je te werken. Wil je stoppen, dan haal je ons weg via Beheerder › Toegang en beveiliging."],
    faqPassword,
    ["Wie betaalt de advertenties?", "De advertentiekosten betaal je rechtstreeks aan Google, via de betaalmethode in jouw account. Zo zie je altijd precies wat er wordt uitgegeven."],
    ["Ik zie Toegang en beveiliging niet.", "Dan heb je waarschijnlijk niet het toegangsniveau Beheerder. Vraag de persoon die het account beheert om stap 3 te doen, of om jou Beheerder te maken."],
    ["Mijn account wordt nog beheerd door een vorig bureau.", "Geen probleem, het account blijft van jou. Vraag het vorige bureau om de koppeling op te heffen, of haal hun toegang zelf weg via Toegang en beveiliging. Lukt dat niet, laat het ons weten; dan kijken we samen naar de beste route."],
  ],
  mailSubject: "Toegang Google Ads gegeven",
};

export function HandleidingGoogleAdsContent() {
  return <GuidePage g={guide} />;
}
