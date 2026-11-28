import type { Metadata } from "next";
import { ServicePage } from "@/components/services/ServicePage";
import { DienstCROContent } from "@/components/services/DienstCROContent";
import type { Locale } from "@/i18n/config";
import { pageMetadata } from "@/lib/seo";
import "@/styles/pages/projecten.css";
import "@/styles/pages/case.css";
import "@/styles/pages/services/SEA.css";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const meta = await pageMetadata(locale as Locale, "DienstCRO", {
    title: "Conversion Rate Optimization: meer klanten uit je bezoekers | Achieve",
    description: "Meer klanten uit je bezoekers met Conversion Rate Optimization van Achieve. We vinden waar bezoekers afhaken en verbeteren je site, vanaf €797.",
  });
  return meta;
}

export default async function Page({ params }: Props) {
  const { locale } = await params;
  return (
    <ServicePage locale={locale} page="DienstCRO">
      <DienstCROContent />
    </ServicePage>
  );
}
