import { LocalLandingPage, localLandingMetadata } from "@/components/pages/LocalLandingPage";
import { capelle } from "@/data/locations";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props) {
  return localLandingMetadata((await params).locale, capelle);
}

export default async function Page({ params }: Props) {
  return <LocalLandingPage locale={(await params).locale} data={capelle} />;
}
