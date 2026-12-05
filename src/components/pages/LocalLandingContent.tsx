"use client";

import { useTr } from "@/i18n/I18nProvider";
import type { PageId } from "@/i18n/config";
import { Accent } from "@/components/ui/Accent";
import type { LocalPage } from "@/data/locations";

const MAPS = "https://www.google.com/maps/dir/?api=1&destination=Achieve,+Cypresbaan+3,+2908+LT+Capelle+aan+den+IJssel";

/** Local landing page ("Marketingbureau <plaats>"); the text per city lives in data/locations.ts. */
export function LocalLandingContent({ data }: { data: LocalPage }) {
  const { t, href } = useTr();
  const rich = (a: string, link?: PageId) => {
    const txt = t(a);
    const m = txt.match(/\[([^\]]+)\]/);
    if (!m || !link || m.index === undefined) return txt.replace(/\[|\]/g, "");
    return (
      <>
        {txt.slice(0, m.index)}
        <a href={href(link)}>{m[1]}</a>
        {txt.slice(m.index + m[0].length)}
      </>
    );
  };

  return (
    <>
      <section className="mr-hero">
        <div className="mr-wrap mr-hero-grid">
          <div className="mr-hero-txt">
            <span className="mr-eyebrow">{t("Achieve · Capelle aan den IJssel")}</span>
            <h1>
              {t(data.h1)}{" "}
              <Accent from="#B48DFF" to="#5EC0FA">
                <span className="mr-grad">{t(data.h1Accent)}</span>
              </Accent>
            </h1>
            <p className="mr-intro">{t(data.intro)}</p>
            <div className="mr-ctas">
              <a className="glow d2 mr-btn" href="https://calendly.com/vrijblijvendgesprek/" target="_blank" rel="noopener">
                {t("Plan je groeigesprek")}
              </a>
              <a className="mr-link" href={MAPS} target="_blank" rel="noopener noreferrer">
                {t("Route naar ons kantoor")}
                <svg
                  aria-hidden="true"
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
              </a>
            </div>
          </div>
          <figure className="mr-photo">
            <img
              src="/media/kantoor-kaart-800.webp"
              srcSet="/media/kantoor-kaart-800.webp 800w, /media/kantoor-kaart.webp 1672w"
              sizes="440px"
              alt={t("Het kantoor van Achieve aan de Cypresbaan in Capelle aan den IJssel")}
              width={800}
              height={450}
            />
            <figcaption>
              <b>{t("Ons kantoor")}</b>
              <span>Cypresbaan 3, Capelle aan den IJssel</span>
            </figcaption>
          </figure>
        </div>
      </section>

      <section className="mr-sec mr-light">
        <div className="mr-wrap">
          <h2>
            {t("Waarom een bureau")}{" "}
            <Accent from="#8639FA" to="#0F8AE5">
              <span className="mr-grad2">{t("dichtbij?")}</span>
            </Accent>
          </h2>
          <div className="mr-grid">
            {data.reasons.map((r) => (
              <article className="mr-card" key={r.title}>
                <h3>{t(r.title)}</h3>
                <p>{t(r.text)}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="mr-sec">
        <div className="mr-wrap">
          <h2>
            {t("Werk uit")}{" "}
            <Accent from="#8639FA" to="#0F8AE5">
              <span className="mr-grad2">{t("de regio.")}</span>
            </Accent>
          </h2>
          <p className="mr-lead">{t(data.casesLead)}</p>
          <div className="mr-grid">
            {data.cases.map((c) => (
              <a className="mr-case" href={href(c.page)} key={c.page}>
                <img src={c.img} alt="" loading="lazy" width={800} height={500} />
                <div className="mr-case-in">
                  <span className="mr-place">{t(c.place)}</span>
                  <h3 translate="no">{c.name}</h3>
                  <p>{t(c.text)}</p>
                  <span className="mr-more">{t("Bekijk de case")}</span>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="mr-sec mr-light" id="vragen">
        <div className="mr-wrap mr-narrow">
          <h2>
            {t("Vragen uit")}{" "}
            <Accent from="#8639FA" to="#0F8AE5">
              <span className="mr-grad2">{t(data.faqAccent)}</span>
            </Accent>
          </h2>
          <div className="mr-faq">
            {data.faq.map((f) => (
              <details key={f.q}>
                <summary>
                  <span>{t(f.q)}</span>
                  <span className="mr-ic" aria-hidden="true">
                    <svg
                      width="16"
                      height="16"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                    >
                      <path d="M12 5v14M5 12h14" />
                    </svg>
                  </span>
                </summary>
                <p>{rich(f.a, f.link)}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
