import type { Metadata } from "next";
import { notFound } from "next/navigation";
import type { ComponentType } from "react";
import { CaseADirectContent } from "@/components/cases/CaseADirectContent";
import { CaseBouwvergunningDirectContent } from "@/components/cases/CaseBouwvergunningDirectContent";
import { CaseBeddenenzoContent } from "@/components/cases/CaseBeddenenzoContent";
import { CaseMinimastersContent } from "@/components/cases/CaseMinimastersContent";
import { CaseRCpeptidesContent } from "@/components/cases/CaseRCpeptidesContent";
import { CaseRonVanDamContent } from "@/components/cases/CaseRonVanDamContent";
import { CaseSharkysContent } from "@/components/cases/CaseSharkysContent";
import { CaseSushiTodayContent } from "@/components/cases/CaseSushiTodayContent";
import { CaseZorggroepHaarlemmermeerContent } from "@/components/cases/CaseZorggroepHaarlemmermeerContent";
import { CaseEraContourContent } from "@/components/cases/CaseEraContourContent";
import { CaseMuijdenContent } from "@/components/cases/CaseMuijdenContent";
import { CaseTrapofferteContent } from "@/components/cases/CaseTrapofferteContent";
import { CaseDeLimesContent } from "@/components/cases/CaseDeLimesContent";
import { CaseBioNippyContent } from "@/components/cases/CaseBioNippyContent";
import { CaseCherriesContent } from "@/components/cases/CaseCherriesContent";
import { CasePlanLesContent } from "@/components/cases/CasePlanLesContent";
import { CaseGromotionContent } from "@/components/cases/CaseGromotionContent";
import { CaseSurpriseCompanyContent } from "@/components/cases/CaseSurpriseCompanyContent";
import { CaseRegioWestBrabantContent } from "@/components/cases/CaseRegioWestBrabantContent";
import { CaseZcnZzvContent } from "@/components/cases/CaseZcnZzvContent";
import { CaseDecathlonContent } from "@/components/cases/CaseDecathlonContent";
import { CaseMevsenContent } from "@/components/cases/CaseMevsenContent";
import { CaseCareerRebelsContent } from "@/components/cases/CaseCareerRebelsContent";
import { CaseGreenTeamContent } from "@/components/cases/CaseGreenTeamContent";
import { CaseKortingCentrumContent } from "@/components/cases/CaseKortingCentrumContent";
import { CaseFrootieContent } from "@/components/cases/CaseFrootieContent";
import { CaseWrppnContent } from "@/components/cases/CaseWrppnContent";
import { CaseCryptoArchitectContent } from "@/components/cases/CaseCryptoArchitectContent";
import { CaseWinkWingContent } from "@/components/cases/CaseWinkWingContent";
import { CaseDermeClinicContent } from "@/components/cases/CaseDermeClinicContent";
import { CaseHorlogewinkelContent } from "@/components/cases/CaseHorlogewinkelContent";
import { CaseLogosLegalContent } from "@/components/cases/CaseLogosLegalContent";
import { CaseTurnedGovContent } from "@/components/cases/CaseTurnedGovContent";
import { CaseBuruContent } from "@/components/cases/CaseBuruContent";
import { PageShell } from "@/components/layout/PageShell";
import { ProjectsCta } from "@/components/projects/ProjectsCta";
import { isLocale, locales, routes, type Locale, type PageId } from "@/i18n/config";
import { getTr } from "@/i18n/server";
import { pageMetadata } from "@/lib/seo";
import "@/styles/pages/projecten.css";
import "@/styles/pages/case.css";

type CaseId = Extract<PageId, `Case${string}`>;
const CASES: Record<CaseId, { Content: ComponentType; title: string; description: string }> = {
  CaseBouwvergunningDirect: {
    Content: CaseBouwvergunningDirectContent,
    title: "BouwvergunningDirect: een heldere website voor het vergunningstraject | Achieve",
    description: "Hoe Achieve voor BouwvergunningDirect een WordPress-website bouwde die vergunningen, bouwtekeningen en constructieberekeningen begrijpelijk maakt voor particulieren en ondernemers.",
  },
  CaseSharkys: {
    Content: CaseSharkysContent,
    title: "Sharkys: van eerste klik tot try-out | Achieve",
    description:
      "Hoe Achieve voor Sharkys in Capelle a/d IJssel een nieuwe website bouwde met één duidelijke knop: Claim jouw 3 dagen try-out. Aanmeldingen landen via Virtuagym direct in de planning. Op dag 1 al nieuwe klanten.",
  },
  CaseSushiToday: {
    Content: CaseSushiTodayContent,
    title: "Sushi Today: fotoshoot en content met foodie influencers | Achieve",
    description: "Hoe Achieve met Sushi Today werkte: fotoshoot en content met foodie influencers.",
  },
  CaseRCpeptides: {
    Content: CaseRCpeptidesContent,
    title: "RCpeptides: 8,3x ROAS in de eerste maand | Achieve",
    description:
      "Hoe Achieve voor research-peptide webshop RCpeptides in de eerste maand 8,3x ROAS haalde met zoekadvertenties en Shopping: € 10.100 omzet op € 1.200 advertentiekosten.",
  },
  CaseADirect: {
    Content: CaseADirectContent,
    title: "A-Direct Autoparts: nieuw merk en website in eigen huisstijl | Achieve",
    description: "Hoe Achieve met A-Direct Autoparts werkte: nieuw merk en website in eigen huisstijl.",
  },
  CaseBeddenenzo: {
    Content: CaseBeddenenzoContent,
    title: "Beddenenzo: zichtbaar in Google met Search en Shopping | Achieve",
    description: "Hoe Achieve met Beddenenzo werkte: zichtbaar in Google met Search en Shopping.",
  },
  CaseMinimasters: {
    Content: CaseMinimastersContent,
    title: "Minimasters Playground: website en raamstickering, van idee tot oplevering | Achieve",
    description: "Hoe Achieve met Minimasters Playground werkte: website en raamstickering, van idee tot oplevering.",
  },
  CaseRonVanDam: {
    Content: CaseRonVanDamContent,
    title: "Ron van Dam: webshop voor mixed media portretten | Achieve",
    description: "Hoe Achieve met Ron van Dam werkte: webshop voor mixed media portretten.",
  },
  CaseZorggroepHaarlemmermeer: {
    Content: CaseZorggroepHaarlemmermeerContent,
    title: "Zorggroep Haarlemmermeer: aftermovie van Praktijk van de Toekomst 2025 | Achieve",
    description: "Hoe Achieve voor Zorggroep Haarlemmermeer het congres Praktijk van de Toekomst 2025 vastlegde in een aftermovie van 51 seconden.",
  },
  CaseTrapofferte: {
    Content: CaseTrapofferteContent,
    title: "Trapofferte: een offerteplatform voor trappen op maat | Achieve",
    description: "Hoe Achieve voor Trapofferte in één maand een maatwerkwebsite bouwde die huiseigenaren en trappenbouwers bij elkaar brengt.",
  },
  CaseMuijden: {
    Content: CaseMuijdenContent,
    title: "Van Muijden Dakbedekking: een nieuwe WordPress-website | Achieve",
    description: "Hoe Achieve voor Van Muijden Dakbedekking een nieuwe WordPress-website bouwde, voor particulieren én zakelijke opdrachtgevers.",
  },
  CaseEraContour: {
    Content: CaseEraContourContent,
    title: "ERA Contour: twee herkenbare vacaturevideo’s | Achieve",
    description: "Hoe Achieve voor ERA Contour twee vacaturevideo’s maakte, voor een communicatieadviseur en een veiligheidscoördinator, volgens hun eigen huisstijl voor video.",
  },

  CaseDeLimes: {
    Content: CaseDeLimesContent,
    title: "HuisartsenSpoedpost De Limes: wervingsvideo's voor triagisten | Achieve",
    description: "Hoe Achieve voor HuisartsenSpoedpost De Limes twee wervingsvideo's maakte waarin triagisten zelf vertellen over hun werk.",
  },
  CaseBioNippy: {
    Content: CaseBioNippyContent,
    title: "BioNippy: coming soon-website voor een duurzaam boodschappenplatform | Achieve",
    description: "Hoe Achieve voor BioNippy een coming soon-website ontwierp ter voorbereiding op de internationale lancering van hun app.",
  },
  CaseCherries: {
    Content: CaseCherriesContent,
    title: "Cherries: speelse Shopify-webshop voor telefoonaccessoires | Achieve",
    description: "Hoe Achieve voor Cherries een speelse en overzichtelijke Shopify-webshop ontwierp, op desktop en mobiel.",
  },
  CasePlanLes: {
    Content: CasePlanLesContent,
    title: "PlanLes: app om rijlessen te plannen, betalen en volgen | Achieve",
    description: "Hoe Achieve voor PlanLes een app ontwierp waarin leerlingen en instructeurs lessen plannen, betalen en voortgang volgen.",
  },
  CaseGromotion: {
    Content: CaseGromotionContent,
    title: "Gromotion: nieuw logo en website voor een fysiotherapiepraktijk | Achieve",
    description: "Hoe Achieve voor fysiotherapiepraktijk Gromotion een nieuw logo en een frisse, toegankelijke website ontwierp.",
  },
  CaseLogosLegal: {
    Content: CaseLogosLegalContent,
    title: "Logos Legal: moderne website voor een advocatenkantoor | Achieve",
    description: "Hoe Achieve voor advocatenkantoor Logos Legal een moderne website met een klassieke uitstraling ontwierp.",
  },
  CaseTurnedGov: {
    Content: CaseTurnedGovContent,
    title: "Turned Government International: WordPress-website voor overheidscontracten | Achieve",
    description: "Hoe Achieve voor Turned Government International een heldere en professionele WordPress-website ontwierp.",
  },
  CaseBuru: {
    Content: CaseBuruContent,
    title: "Buru Construction: nieuw merk met een stier als mascotte | Achieve",
    description: "Hoe Achieve voor renovatiebedrijf Buru Construction een stier als mascotte ontwierp en een website die erbij past.",
  },
  CaseHorlogewinkel: {
    Content: CaseHorlogewinkelContent,
    title: "Horlogewinkel: 30% hogere ROAS met CRO en Google Shopping | Achieve",
    description: "Hoe Achieve voor Horlogewinkel de conversie verbeterde en met een geoptimaliseerde productfeed en Google Shopping de ROAS met 30% verhoogde.",
  },
  CaseDermeClinic: {
    Content: CaseDermeClinicContent,
    title: "Dermé Clinic: 23 afspraken in één maand met CRO en Google Ads | Achieve",
    description: "Hoe Achieve voor Dermé Clinic de website optimaliseerde en met gerichte Google Ads-campagnes in één maand 23 afspraken opleverde.",
  },
  CaseWinkWing: {
    Content: CaseWinkWingContent,
    title: "WinkWing: platform dat 750+ verhuursites doorzoekt | Achieve",
    description: "Hoe Achieve voor WinkWing een platform bouwde dat 750+ verhuursites doorzoekt en huurders binnen seconden een melding stuurt.",
  },
  CaseCryptoArchitect: {
    Content: CaseCryptoArchitectContent,
    title: "Crypto Architect: web-app, Telegram-bot en dashboard voor abonnementen | Achieve",
    description: "Hoe Achieve voor Crypto Architect een web-app, Telegram-bot en dashboard bouwde die de abonnementen van de community automatisch regelen.",
  },
  CaseWrppn: {
    Content: CaseWrppnContent,
    title: "WRPPN: huisstijlhandboek voor de zakelijke markt | Achieve",
    description: "Hoe Achieve voor WRPPN een huisstijlhandboek maakte dat luxe en eenvoud combineert voor de zakelijke markt.",
  },
  CaseFrootie: {
    Content: CaseFrootieContent,
    title: "Frootie: nieuwe huisstijl en website voor verse babyvoeding | Achieve",
    description: "Hoe Achieve voor Frootie een huisstijlhandboek en een nieuwe website ontwikkelde voor kinderdagverblijven en jonge ouders.",
  },
  CaseKortingCentrum: {
    Content: CaseKortingCentrumContent,
    title: "KortingCentrum: snel kortingsplatform op basis van affiliate links | Achieve",
    description: "Hoe Achieve voor KortingCentrum een razendsnel platform bouwde dat kortingen uit verschillende bronnen op één plek bundelt.",
  },
  CaseGreenTeam: {
    Content: CaseGreenTeamContent,
    title: "GreenTeam: website met prijscalculator voor vloer- en traprenovatie | Achieve",
    description: "Hoe Achieve voor GreenTeam een website met prijscalculator en CRM-koppeling bouwde die vertrouwen wekt door transparantie.",
  },
  CaseCareerRebels: {
    Content: CaseCareerRebelsContent,
    title: "Career Rebels: 100+ sollicitaties in één weekend met video en Meta Ads | Achieve",
    description: "Hoe Achieve voor Career Rebels met korte video's en Social Media Advertising in één weekend meer dan 100 sollicitaties opleverde.",
  },
  CaseMevsen: {
    Content: CaseMevsenContent,
    title: "Mevsen: moderne website voor taalcursussen en inburgering | Achieve",
    description: "Hoe Achieve voor Mevsen een moderne website bouwde die nieuwkomers wegwijs maakt in taalcursussen, roosters en tarieven.",
  },
  CaseDecathlon: {
    Content: CaseDecathlonContent,
    title: "Decathlon: wervingsvideo's met teamleaders in Amsterdam | Achieve",
    description: "Hoe Achieve voor Decathlon wervingsvideo's maakte waarin teamleaders zelf vertellen, ingezet in social media-advertenties.",
  },
  CaseZcnZzv: {
    Content: CaseZcnZzvContent,
    title: "ZCN / ZZV: animatie over de overstap naar ZCN | Achieve",
    description: "Hoe Achieve voor ZCN een animatie met heldere voice-over maakte die 23.000 verzekerden van Zilveren Kruis informeerde.",
  },
  CaseRegioWestBrabant: {
    Content: CaseRegioWestBrabantContent,
    title: "Regio West-Brabant: animatie over de arbeidsmarkt | Achieve",
    description: "Hoe Achieve voor Regio West-Brabant een rustige animatie maakte die medewerkers meeneemt in de veranderende arbeidsmarkt.",
  },
  CaseSurpriseCompany: {
    Content: CaseSurpriseCompanyContent,
    title: "Surprise Company: complete rebranding met brand book en website | Achieve",
    description: "Hoe Achieve voor Surprise Company in tien weken een nieuw merk, brand book en website neerzette, op tijd voor de kerstperiode.",
  },
};

/** "sharkys" -> "CaseSharkys" via the route table (projecten/sharkys). */
function caseFor(slug: string): CaseId | null {
  const hit = (Object.keys(CASES) as CaseId[]).find((id) => routes[id] === `projecten/${slug}`);
  return hit ?? null;
}

type Props = { params: Promise<{ locale: string; slug: string }> };

export function generateStaticParams() {
  return locales.flatMap((locale) => (Object.keys(CASES) as CaseId[]).map((id) => ({ locale, slug: routes[id].split("/")[1] })));
}
export const dynamicParams = false;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, slug } = await params;
  const id = caseFor(slug);
  if (!id) return {};
  return pageMetadata(locale as Locale, id, CASES[id]);
}

export default async function CasePage({ params }: Props) {
  const { locale, slug } = await params;
  const id = caseFor(slug);
  if (!isLocale(locale) || !id) notFound();
  const { Content } = CASES[id];
  const tr = await getTr(locale, id);
  return (
    <PageShell locale={locale} page={id}>
      <Content />
      <ProjectsCta tr={tr} />
    </PageShell>
  );
}
