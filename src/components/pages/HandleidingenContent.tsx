"use client";

import { Accent } from "@/components/ui/Accent";
import { useTr } from "@/i18n/I18nProvider";
import type { PageId } from "@/i18n/config";

/**
 * Overzicht van de handleidingen voor klanten, gegroepeerd (Social media, Google). Nieuwe handleiding: kaart toevoegen aan `guides`.
 * Teksten in het Nederlands; vertalingen in src/i18n/dict/<taal>/Handleidingen.json.
 */
const guides: { page: PageId; group: string; label: string; title: string; text: string }[] = [
  {
    page: "HandleidingMeta",
    group: "Social media",
    label: "Meta",
    title: "Geef ons toegang tot Meta",
    text: "Zet alles klaar voor advertenties op Facebook en Instagram en geef Achieve veilig toegang als partner.",
  },
  {
    page: "HandleidingTikTok",
    group: "Social media",
    label: "TikTok",
    title: "Geef ons toegang tot TikTok",
    text: "Zet alles klaar voor advertenties op TikTok en geef Achieve veilig toegang via je Business Center.",
  },
  {
    page: "HandleidingGTM",
    group: "Google",
    label: "Google Tag Manager",
    title: "Geef ons toegang tot Tag Manager",
    text: "Maak Tag Manager aan voor je website en geef Achieve toegang met ons Google-account.",
  },
  {
    page: "HandleidingGA",
    group: "Google",
    label: "Google Analytics",
    title: "Geef ons toegang tot Analytics",
    text: "Maak Google Analytics aan en geef Achieve toegang tot de bezoekersgegevens van je website.",
  },
  {
    page: "HandleidingGoogleAds",
    group: "Google",
    label: "Google Ads",
    title: "Geef ons toegang tot Ads",
    text: "Zet een Google Ads-account klaar en geef Achieve toegang om je campagnes te beheren.",
  },
  {
    page: "HandleidingMerchantCenter",
    group: "Google",
    label: "Merchant Center",
    title: "Geef ons toegang tot Merchant Center",
    text: "Zet je webshop klaar voor Google Shopping en geef Achieve toegang tot Merchant Center.",
  },
];

const GROUPS = ["Social media", "Google"];

export function HandleidingenContent() {
  const { t, href } = useTr();
  return (
    <div className="hl">
      <header className="hero" style={{ paddingBottom: 88 }}>
        <span className="hl-ring" style={{ width: 460, height: 460, right: -160, top: -180 }} aria-hidden="true" />
        <span className="dot" style={{ right: "20%", top: "40%", background: "#5EC0FA" }} aria-hidden="true" />
        <span className="dot" style={{ right: "32%", bottom: "22%", background: "#FAE84E", width: 6, height: 6 }} aria-hidden="true" />
        <div className="wrap">
          <div className="hero-in">
            <p className="eyebrow">{t("Voor klanten")}</p>
            <h1>
              <Accent from="#B48DFF" to="#5EC0FA">
                <span className="gt3">{t("Handleidingen.")}</span>
              </Accent>
            </h1>
            <p className="intro">{t("Korte stappenplannen voor wat je zelf regelt, zodat wij snel voor je aan de slag kunnen.")}</p>
          </div>
        </div>
      </header>
      <section className="on-light">
        <div className="wrap narrow">
          {GROUPS.map((grp) => (
            <div className="guide-group" key={grp}>
              <h2 className="guides-h">{t(grp)}</h2>
              <div className="guides">
                {guides
                  .filter((g) => g.group === grp)
                  .map((g) => (
                    <a className="card guide" href={href(g.page)} key={g.page}>
                      <span className="lbl">{g.label}</span>
                      <h3>{t(g.title)}</h3>
                      <p>{t(g.text)}</p>
                      <span className="x-arrow" style={{ marginTop: 8 }}>
                        <span className="l2-txt">{t("Bekijk de handleiding")}</span>{" "}
                        <span className="c" aria-hidden="true">
                          <svg
                            width="18"
                            height="18"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2.2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          >
                            <path d="M5 12h14M13 6l6 6-6 6" />
                          </svg>
                        </span>
                      </span>
                    </a>
                  ))}
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
