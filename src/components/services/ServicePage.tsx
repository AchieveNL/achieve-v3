import type { ReactNode } from "react";
import { notFound } from "next/navigation";
import { PageShell } from "@/components/layout/PageShell";
import { FloatCta } from "@/components/ui/FloatCta";
import { isLocale, type PageId } from "@/i18n/config";

/** Shell for a service page: header/footer, the page content and the card bottom right, groeigesprek unless `float` says otherwise (the reading progress bar comes from PageShell). */
export function ServicePage({ locale, page, children, float = <FloatCta /> }: { locale: string; page: PageId; children: ReactNode; float?: ReactNode }) {
  if (!isLocale(locale)) notFound();
  return (
    <PageShell locale={locale} page={page}>
      {children}
      {float}
    </PageShell>
  );
}
