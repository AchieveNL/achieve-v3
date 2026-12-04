"use client";

import type { CSSProperties } from "react";
import { useTr } from "@/i18n/I18nProvider";
import { NewsletterSignup } from "@/components/layout/NewsletterSignup";

/** The footer signup as a navy card inside a page (Bedankt, guides, Over ons). Texts come from Main.json. */
export function NewsletterCard({ source, title, style }: { source: string; title?: string; style?: CSSProperties }) {
  const { t, locale } = useTr();
  return (
    <section className="news-card-wrap" style={{ padding: "0 40px 112px", ...style }}>
      <NewsletterSignup
        locale={locale}
        variant="card"
        source={source}
        text={{
          title: title ?? t("Mag ik je af en toe mailen?"),
          role: "Karim · Founder / Owner",
          body: t("Alleen als ik echt iets te vertellen heb: een nieuwe kans, een inzicht uit ons klantwerk of een tip die je meteen kunt gebruiken."),
          nameLabel: t("Voornaam"),
          namePlaceholder: t("Je voornaam"),
          nameMissing: t("Vul je voornaam in."),
          label: t("E-mailadres"),
          placeholder: t("Je e-mailadres"),
          button: t("Aanmelden"),
          note: t("Je krijgt eerst een mail om te bevestigen. Afmelden kan altijd."),
          done: t("Bijna klaar! Check je inbox en bevestig je aanmelding."),
          invalid: t("Vul een geldig e-mailadres in."),
          error: t("Dat lukte niet. Probeer het later nog eens of mail naar info@achieve.nl."),
        }}
      />
    </section>
  );
}
