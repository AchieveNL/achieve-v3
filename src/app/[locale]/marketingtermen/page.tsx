import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageShell } from "@/components/layout/PageShell";
import { MarketingtermenContent } from "@/components/pages/MarketingtermenContent";
import { terms } from "@/data/marketingtermen";
import { isLocale, pathFor, type Locale } from "@/i18n/config";
import { getTr } from "@/i18n/server";
import { pageMetadata } from "@/lib/seo";
import "@/styles/pages/marketingtermen.css";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  return pageMetadata(locale as Locale, "Marketingtermen", {
    title: "Marketingtermen uitgelegd in gewone taal | Achieve",
    description:
      "Van ROAS en CTA tot SEO en double opt-in: alle marketingtermen die we op onze site gebruiken, kort uitgelegd zonder vakjargon.",
  });
}

export default async function Page({ params }: Props) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const { t } = await getTr(locale, "Marketingtermen");
  // DefinedTermSet structured data, in the language of the page.
  const ld = {
    "@context": "https://schema.org",
    "@type": "DefinedTermSet",
    name: t("Marketingtermen"),
    url: `https://achieve.nl${pathFor(locale, "Marketingtermen")}`,
    hasDefinedTerm: terms.map((x) => ({ "@type": "DefinedTerm", name: x.term, description: t(x.uitleg) })),
  };
  return (
    <PageShell locale={locale} page="Marketingtermen">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld).replace(/</g, "\\u003c") }} />
      <MarketingtermenContent />
    </PageShell>
  );
}
