import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageShell } from "@/components/layout/PageShell";
import { LocalLandingContent } from "@/components/pages/LocalLandingContent";
import { ContactCta } from "@/components/sections/ContactCta";
import { Reviews } from "@/components/sections/Reviews";
import { Services } from "@/components/sections/Services";
import type { LocalPage } from "@/data/locations";
import { isLocale, pathFor, type Locale } from "@/i18n/config";
import { getTr } from "@/i18n/server";
import { pageMetadata } from "@/lib/seo";
import "@/styles/pages/localLanding.css";

/** Metadata for a local landing page. */
export function localLandingMetadata(locale: string, data: LocalPage): Promise<Metadata> {
  return pageMetadata(locale as Locale, data.page, { title: data.title, description: data.description });
}

/** A whole local landing page: city content, then services, reviews and contact. */
export async function LocalLandingPage({ locale, data }: { locale: string; data: LocalPage }) {
  if (!isLocale(locale)) notFound();
  const { t } = await getTr(locale, data.page);
  const url = `https://achieve.nl${pathFor(locale, data.page)}`;
  const ld = [
    {
      "@context": "https://schema.org",
      "@type": "ProfessionalService",
      name: "Achieve",
      url,
      email: "info@achieve.nl",
      address: { "@type": "PostalAddress", streetAddress: "Cypresbaan 3", postalCode: "2908 LT", addressLocality: "Capelle aan den IJssel", addressCountry: "NL" },
      areaServed: data.areaServed.map((name) => ({ "@type": "City", name })),
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: data.faq.map((f) => ({
        "@type": "Question",
        name: t(f.q),
        acceptedAnswer: { "@type": "Answer", text: t(f.a).replace(/\[|\]/g, "") },
      })),
    },
  ];
  return (
    <PageShell locale={locale} page={data.page}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld).replace(/</g, "\\u003c") }} />
      <LocalLandingContent data={data} />
      <Services />
      <Reviews />
      <ContactCta />
    </PageShell>
  );
}
