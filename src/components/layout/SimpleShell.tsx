import type { ReactNode } from "react";
import { I18nProvider } from "@/i18n/I18nProvider";
import { PageLoader } from "@/components/ui/PageLoader";
import { ReadingProgress } from "@/components/ui/ReadingProgress";
import { getDicts, getTr } from "@/i18n/server";
import type { Locale, PageId } from "@/i18n/config";
import { CalendlyPopup } from "@/components/behavior/CalendlyPopup";
import { ButtonFit } from "@/components/behavior/ButtonFit";
import { TipPlace } from "@/components/behavior/TipPlace";
import { Footer } from "./Footer";
import { SimpleFooter } from "./SimpleFooter";
import { SimpleHeader } from "./SimpleHeader";
import { SvgDefs } from "./SvgDefs";
import { CookieBanner } from "./CookieBanner";

/**
 * Light shell for thank-you, 404 and legal pages: logo, language and "Terug naar home" instead of the full menu.
 * Legal pages keep the full footer (without the sticky mobile CTA bar), the others get a one-line footer.
 * progress={false} leaves out the reading progress bar (the guides have their own step progress).
 */
export async function SimpleShell({
  locale,
  page,
  footer,
  progress = true,
  children,
}: {
  locale: Locale;
  page: PageId;
  footer: "simple" | "full";
  progress?: boolean;
  children: ReactNode;
}) {
  const dicts = await getDicts(locale, page);
  const tr = await getTr(locale, page);
  return (
    <I18nProvider locale={locale} page={page} dicts={dicts}>
      <div
        className="no-cta-bar"
        style={{
          minHeight: "100vh",
          display: "flex",
          flexDirection: "column",
          background: "#FFFFFF",
          fontFamily: "var(--font-body)",
          color: "#0E1116",
        }}
      >
        <SvgDefs />
        <SimpleHeader />
        <main style={{ flex: "1 0 auto" }}>{children}</main>
        {footer === "full" ? <Footer tr={tr} /> : <SimpleFooter tr={tr} />}
      </div>
      <CalendlyPopup />
      <ButtonFit />
      <TipPlace />
      {progress && <ReadingProgress />}
      <PageLoader />
      <CookieBanner />
    </I18nProvider>
  );
}
