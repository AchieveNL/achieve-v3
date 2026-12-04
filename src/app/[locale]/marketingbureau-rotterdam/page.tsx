import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageShell } from "@/components/layout/PageShell";
import { MarketingbureauRotterdamContent } from "@/components/pages/MarketingbureauRotterdamContent";
import { rotterdamFaq } from "@/data/rotterdam";
import { ContactCta } from "@/components/sections/ContactCta";
import { Reviews } from "@/components/sections/Reviews";
import { Services } from "@/components/sections/Services";
import { isLocale, pathFor, type Locale } from "@/i18n/config";
import { getTr } from "@/i18n/server";
import { pageMetadata } from "@/lib/seo";
import "@/styles/pages/marketingbureauRotterdam.css";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  return pageMetadata(locale as Locale, "MarketingbureauRotterdam", {
    title: "Marketingbureau Rotterdam | Achieve uit Capelle aan den IJssel",
    description:
      "Op zoek naar een marketingbureau in Rotterdam? Achieve zit in Capelle aan den IJssel: merk, website en online marketing onder één dak. Plan je groeigesprek.",
  });
}

export default async function Page({ params }: Props) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const { t } = await getTr(locale, "MarketingbureauRotterdam");
  const url = `https://achieve.nl${pathFor(locale, "MarketingbureauRotterdam")}`;
  const ld = [
    {
      "@context": "https://schema.org",
      "@type": "ProfessionalService",
      name: "Achieve",
      url,
      email: "info@achieve.nl",
      address: { "@type": "PostalAddress", streetAddress: "Cypresbaan 3", postalCode: "2908 LT", addressLocality: "Capelle aan den IJssel", addressCountry: "NL" },
      areaServed: [{ "@type": "City", name: "Rotterdam" }, { "@type": "City", name: "Capelle aan den IJssel" }],
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: rotterdamFaq.map((f) => ({
        "@type": "Question",
        name: t(f.q),
        acceptedAnswer: { "@type": "Answer", text: t(f.a).replace(/\[|\]/g, "") },
      })),
    },
  ];
  return (
    <PageShell locale={locale} page="MarketingbureauRotterdam">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld).replace(/</g, "\\u003c") }} />
      <MarketingbureauRotterdamContent />
      <Services />
      <Reviews />
      <ContactCta />
    </PageShell>
  );
}
