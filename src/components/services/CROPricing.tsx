"use client";

/** CRO plans (Basic / Advanced / Premium) and "Goed om te weten". Used on the service page and on Tarieven (inTarieven: Tarieven spacing and ids). */
import { useTr } from "@/i18n/I18nProvider";
import { useCallback, useEffect, useRef, useState, type CSSProperties } from "react";
import { Accent } from "@/components/ui/Accent";
import { Tip } from "@/components/ui/Tip";
import "@/styles/cro-roadmap.css";

/* Styles that repeat on this page (same values as the design canvas, DienstCRO.dc.html). */
const srOnly: CSSProperties = { position: "absolute", width: "1px", height: "1px", overflow: "hidden", clip: "rect(0 0 0 0)" };
const h2Light: CSSProperties = {
  margin: "0",
  color: "#1F246C",
  fontFamily: "var(--font-display)",
  fontWeight: "700",
  fontSize: "clamp(34px, 4vw, 52px)",
  lineHeight: "1",
  letterSpacing: "-0.025em",
};
const gradDark: CSSProperties = {
  background: "linear-gradient(90deg, #8639FA 0%, #0F8AE5 100%)",
  WebkitBackgroundClip: "text",
  backgroundClip: "text",
  WebkitTextFillColor: "transparent",
};
const secLight: CSSProperties = { background: "#F2F8FE", padding: "112px 40px 112px" };
const secWhite: CSSProperties = { background: "#FFFFFF", padding: "112px 40px 112px" };
const wrap: CSSProperties = { maxWidth: "1280px", margin: "0 auto", display: "flex", flexDirection: "column", gap: "40px" };
const headCenter: CSSProperties = { display: "flex", flexDirection: "column", alignItems: "center", gap: "16px", textAlign: "center" };
const CAL = "https://calendly.com/vrijblijvendgesprek/";

/* Price table */
const row: CSSProperties = { display: "grid", gridTemplateColumns: "minmax(0, 1.6fr) repeat(3, minmax(0, 1fr))", borderTop: "1px solid #E4E6EA" };
const cellBase: CSSProperties = {
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  textAlign: "center",
  padding: "20px 12px",
  fontSize: "14px",
  fontWeight: "600",
  color: "#1F246C",
};
const cellSide: CSSProperties = { borderLeft: "1px solid #E4E6EA", ...cellBase };
const cellMid: CSSProperties = { ...cellBase, background: "#F6F2FF" };
const checkDot = (size: string): CSSProperties => ({
  width: size,
  height: size,
  borderRadius: "50%",
  background: "#EFE8FD",
  color: "#8639FA",
  display: "inline-flex",
  alignItems: "center",
  justifyContent: "center",
});
const planHead: CSSProperties = {
  position: "relative",
  borderRadius: "24px 24px 0 0",
  padding: "40px 24px 28px",
  boxSizing: "border-box",
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  textAlign: "center",
  gap: "8px",
};
const planLight: CSSProperties = { ...planHead, background: "#FFFFFF", color: "#1F246C" };
const planFeat: CSSProperties = { ...planHead, background: "linear-gradient(160deg, #8639FA 0%, #0F8AE5 100%)", color: "#FFFFFF" };
const planName: CSSProperties = { margin: "0", fontFamily: "var(--font-display)", fontWeight: "700", fontSize: "34px", lineHeight: "1", color: "inherit" };
const planPrice: CSSProperties = {
  fontFamily: "var(--font-display)",
  fontWeight: "700",
  fontSize: "56px",
  lineHeight: "1",
  letterSpacing: "-0.02em",
  marginTop: "16px",
  color: "inherit",
};
const planBtn: CSSProperties = {
  textDecoration: "none",
  padding: "16px 20px",
  borderRadius: "8px",
  fontWeight: "700",
  fontSize: "16px",
  display: "inline-flex",
  alignItems: "center",
  justifyContent: "center",
  width: "100%",
  boxSizing: "border-box",
};
const mRow: CSSProperties = { padding: "16px 24px", borderTop: "1px solid #E4E6EA", display: "flex", flexDirection: "column", gap: "4px" };
const mDesc: CSSProperties = { fontSize: "13px", lineHeight: "1.55", color: "#5A6273" };
const navBtn: CSSProperties = {
  width: "44px",
  height: "44px",
  borderRadius: "50%",
  display: "inline-flex",
  alignItems: "center",
  justifyContent: "center",
  cursor: "pointer",
  padding: "0",
  border: "1px solid #1F246C",
  background: "transparent",
  color: "#1F246C",
};

type Plan = { id: "Basic" | "Standard" | "Premium"; name: string; sub: string; price: string; pm: string; who: string; feat?: boolean };
const PLANS: Plan[] = [
  {
    id: "Basic",
    name: "Basic",
    sub: "Quick Flow Scan",
    price: "€797",
    pm: "per maand, looptijd 3 maanden, ex. btw",
    who: "Een laagdrempelige analyse van je site, gericht op quick wins en zichtbare knelpunten.",
  },
  {
    id: "Standard",
    name: "Advanced",
    sub: "Full CRO Audit",
    price: "€1.297",
    pm: "per maand, looptijd 6 maanden, ex. btw",
    who: "Een diepgaande analyse op basis van data: hoe bezoekers je site gebruiken en waar ze afhaken.",
    feat: true,
  },
  {
    id: "Premium",
    name: "Premium",
    sub: "Complete CRO Analysis",
    price: "€1.797",
    pm: "per maand, looptijd 12 maanden, ex. btw",
    who: "Een complete CRO-strategie die je hele klantreis structureel verbetert.",
  },
];

/** "Langere samenwerking, beter resultaat" (month 1-12 timeline): per phase what happens, and per package (Basic 3, Advanced 6, Premium 12 months) whether it is included. */
type Step = { when: string; k: string; items: [string, string][]; v: [string, string, string] };
const IN = "Inbegrepen";
const EXT = "Bij verlenging";
const OUT = "Niet inbegrepen";
const STEPS: Step[] = [
  {
    when: "Maand 1",
    k: "Start en meting",
    items: [
      ["Groeigesprek:", "je doelen, je klanten en wat voor jou telt: een aankoop, een aanvraag of een afspraak"],
      ["", "Meting controleren en inrichten, zodat we zien wat bezoekers op je site doen"],
      ["Nulmeting:", "je huidige conversieratio per pagina, op mobiel en desktop"],
    ],
    v: [IN, IN, IN],
  },
  {
    when: "Maand 2",
    k: "Analyse",
    items: [
      ["Basic:", "quick-win-analyse van je belangrijkste pagina’s"],
      ["Advanced:", "ook heatmaps, sessie-opnames en de conversiefunnel"],
      ["Premium:", "ook de hele customer journey en gebruikersonderzoek"],
      ["", "Verbetervoorstellen, op volgorde van wat het meeste oplevert"],
    ],
    v: [IN, IN, IN],
  },
  {
    when: "Maand 3",
    k: "Verbeteren en eerste tests",
    items: [
      ["", "De quick wins doorvoeren"],
      ["Advanced en Premium:", "de eerste A/B-tests live"],
      ["Evaluatie:", "de resultaten naast de nulmeting, en advies over het vervolg"],
    ],
    v: ["Laatste maand", IN, IN],
  },
  {
    when: "Maand 4 t/m 6",
    k: "Testen en leren",
    items: [
      ["", "Elke maand nieuwe tests, op basis van wat de data laat zien"],
      ["", "Maandrapport: wat we testten, wat het opleverde en wat we als volgende doen"],
      ["Premium:", "elke twee weken evalueren en bijsturen"],
      ["Maand 6:", "halfjaarevaluatie van alle resultaten"],
    ],
    v: [OUT, "Laatste maand", IN],
  },
  {
    when: "Maand 7 t/m 9",
    k: "Verdiepen",
    items: [
      ["", "Testen per groep bezoekers, zoals nieuw of terugkerend en mobiel of desktop"],
      ["", "Concurrentieanalyse: wat doen anderen in je branche beter"],
      ["", "De A/B-teststrategie bijwerken met wat we hebben geleerd"],
    ],
    v: [OUT, EXT, IN],
  },
  {
    when: "Maand 10 t/m 12",
    k: "Jaarevaluatie",
    items: [
      ["", "Wat het jaar heeft opgeleverd: conversie, omzet en kosten per klant"],
      ["", "De CRO-roadmap voor het tweede jaar"],
    ],
    v: [OUT, EXT, "Laatste maand"],
  },
];
const TERMS: [string, string][] = [
  ["Basic", "3 maanden"],
  ["Advanced", "6 maanden"],
  ["Premium", "12 maanden"],
];

/** [title, text before the info dot, info dot, text after it, included in Basic/Advanced/Premium] */
type Feature = [string, string, string | null, string | null, [boolean, boolean, boolean]];
const FEATURES: Feature[] = [
  [
    "Quick-win-analyse",
    "Visuele analyse van je belangrijkste pagina’s | Gebruikerservaring op desktop en mobiel | Analyse van CTA’s, navigatie en formulieren",
    "CTA (call-to-action): een knop of link die de bezoeker vraagt iets te doen, zoals ‘Plan je groeigesprek’.",
    "| Beoordeling van de websitestructuur",
    [true, true, true],
  ],
  [
    "Verbetervoorstellen",
    "Directe conversieknelpunten in kaart | Concrete optimalisatievoorstellen | Maandelijkse rapportage met geprioriteerde verbeterpunten",
    null,
    null,
    [true, true, true],
  ],
  [
    "Data en gedrag",
    "Uitgebreide UX/UI-analyse | Heatmapanalyse",
    "Heatmap: een kaart van waar bezoekers klikken en scrollen. UX/UI: hoe je site werkt en eruitziet voor bezoekers. GA4: Google Analytics 4, waarmee je meet wat bezoekers op je site doen.",
    "| Analyse van sessie-opnames | GA4-data-analyse",
    [false, true, true],
  ],
  [
    "Afhaakmomenten en koopbarrières",
    "Analyse van de conversiefunnel en uitstapmomenten",
    "Conversiefunnel: de stappen die een bezoeker zet tot een aankoop of aanvraag, en waar hij onderweg afhaakt.",
    "| Onderzoek naar vertrouwen, overtuigingskracht en koopbarrières",
    [false, true, true],
  ],
  [
    "Testen en evalueren",
    "A/B-testvoorstellen",
    "A/B-test: twee versies van een pagina tegelijk tonen en meten welke beter werkt.",
    "| Evaluatie van doorgevoerde optimalisaties",
    [false, true, true],
  ],
  [
    "Klantreis en onderzoek",
    "Uitgebreide customer journey-analyse",
    "Customer journey: alle stappen die een bezoeker zet, van eerste bezoek tot aankoop of aanvraag.",
    "| Verdiepend gebruikersonderzoek | Analyse van verschillende bezoekerssegmenten | Concurrentieanalyse en benchmarking",
    [false, false, true],
  ],
  [
    "Doorlopend testen",
    "Doorlopende A/B-teststrategie | Analyse en evaluatie van testresultaten | Uitgebreide UX/UI-verbetervoorstellen",
    null,
    null,
    [false, false, true],
  ],
  ["Strategie en bijsturing", "Strategische CRO-roadmap | Tweewekelijkse evaluatie en bijsturing", null, null, [false, false, true]],
];

const FAQ: [string, string][] = [
  [
    "Meet je al wat je bezoekers doen?",
    "Dan kijken we eerst naar wat je al hebt: je analytics, eerdere tests en je belangrijkste pagina’s. Daarna krijg je van ons een voorstel: welk pakket bij je past en wat we als eerste testen. Meet je nog niets? Dan richten we de meting samen met jou in.",
  ],
  [
    "Wat we van jou nodig hebben",
    "Toegang tot je website of webshop en tot je analytics, zodat we de meting goed kunnen inrichten. Of je genoeg bezoekers hebt om betrouwbaar te testen, bekijken we samen in het groeigesprek. En jouw kennis van je klanten: daar beginnen we mee.",
  ],
  [
    "Wat er niet in zit",
    "Bezoekers naar je site halen: daarvoor hebben we Search Engine Advertising en Social Media Advertising. Ook werk dat niet in de roadmap staat, zoals een nieuwe website bouwen, valt erbuiten. Dat kan wel als meerwerk voor €130 per uur of via onze andere diensten, altijd pas na jouw akkoord.",
  ],
  [
    "Webshop of dienstverlener",
    "Allebei. Bij een webshop testen we vooral productpagina’s, winkelwagen en afrekenen. Bij een dienstverlener vooral je landingspagina’s en formulieren. Waar de meeste winst zit, bepalen we in de analyse.",
  ],
  [
    "Na afloop van je pakket",
    "Dan kies jij: doorgaan, overstappen naar een ander pakket of stoppen. Je krijgt altijd een overzicht van alle analyses, tests en wat we hebben doorgevoerd.",
  ],
];

function CheckIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
      <path d="M5 12.5l4.5 4.5L19 7.5"></path>
    </svg>
  );
}

function ArrowIcon({ className, size = 18 }: { className?: string; size?: number }) {
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M5 12h14M13 6l6 6-6 6"></path>
    </svg>
  );
}

export function CROPricing({ inTarieven = false }: { inTarieven?: boolean }) {
  const { t, ta, href, lk } = useTr();
  const tfmTrackRef = useRef<HTMLDivElement>(null);
  const [tfmI, setTfmI] = useState(1);
  const tfmGo = useCallback((i: number, smooth: boolean) => {
    const tr = tfmTrackRef.current;
    if (!tr) return;
    const k = Math.max(0, Math.min(tr.children.length - 1, i));
    const c = tr.children[k] as HTMLElement | undefined;
    if (!c) return;
    tr.scrollTo({ left: c.offsetLeft - (tr.clientWidth - c.offsetWidth) / 2, behavior: smooth ? "smooth" : "auto" });
  }, []);
  useEffect(() => {
    const el = tfmTrackRef.current;
    if (!el) return;
    tfmGo(1, false);
    const onScroll = () => {
      const mid = el.scrollLeft + el.clientWidth / 2;
      let best = 0,
        bd = Infinity;
      Array.from(el.children).forEach((c, i) => {
        const e = c as HTMLElement;
        const d = Math.abs(e.offsetLeft + e.offsetWidth / 2 - mid);
        if (d < bd) {
          bd = d;
          best = i;
        }
      });
      setTfmI(best);
    };
    el.addEventListener("scroll", onScroll, { passive: true });
    return () => el.removeEventListener("scroll", onScroll);
  }, [tfmGo]);
  const [tfmReq, setTfmReq] = useState({ i: 1, n: 0 });
  useEffect(() => {
    if (tfmReq.n > 0) tfmGo(tfmReq.i, true);
  }, [tfmReq, tfmGo]);
  const desc = (f: Feature) =>
    f[2] ? (
      <>
        {lk(t(f[1]))}
        <Tip label={ta("Uitleg")}>{t(f[2])}</Tip> {lk(t(f[3] ?? ""))}
      </>
    ) : (
      t(f[1])
    );
  const yes = (
    <>
      <span aria-hidden="true" style={checkDot("36px")}>
        <CheckIcon />
      </span>
      <span className="sr-only" style={srOnly}>
        {t("Inbegrepen")}
      </span>
    </>
  );
  const no = (
    <>
      <span aria-hidden="true" style={{ color: "#B8BFCC" }}>
        {t("–")}
      </span>
      <span className="sr-only" style={srOnly}>
        {t("Niet inbegrepen")}
      </span>
    </>
  );
  const planCard = (p: Plan, desktop: boolean) => (
    <div style={{ ...(p.feat ? planFeat : planLight), ...(desktop ? { height: "100%", width: "100%" } : {}) }}>
      {p.feat && (
        <span
          className="tf-badge"
          style={{
            position: "absolute",
            top: "-13px",
            left: "50%",
            transform: "translateX(-50%)",
            fontSize: "11px",
            fontWeight: "700",
            letterSpacing: "0.08em",
            textTransform: "uppercase",
            color: "#6B2BD9",
            background: "#FFFFFF",
            border: "1px solid #EFE8FD",
            padding: "4px 12px",
            borderRadius: "999px",
            whiteSpace: "nowrap",
          }}
        >
          {t("Aanbevolen")}
        </span>
      )}
      <h3 className="tf-pname" translate="no" style={planName}>
        {p.name}
      </h3>
      <span style={{ fontSize: "14px", color: p.feat ? "#E6E9F8" : "#5A6273" }}>{lk(t(p.sub))}</span>
      <span className="tf-price" style={planPrice}>
        {lk(t(p.price))}
      </span>
      <span className="tf-pm" style={{ fontSize: "14px", fontWeight: "600", color: p.feat ? "#E6E9F8" : "#5A6273" }}>
        {lk(t(p.pm))}
      </span>
      <span style={{ width: "100%", height: "1px", background: p.feat ? "rgba(255,255,255,.25)" : "#E4E6EA", margin: "16px 0 12px" }}></span>
      <p className="tf-who" style={{ margin: "16px 0 20px", fontSize: "15px", lineHeight: "1.55", color: p.feat ? "#E6E9F8" : "#5A6273" }}>
        {lk(t(p.who))}
      </p>
      <div style={{ marginTop: "auto", width: "100%" }}>
        <a
          href={CAL}
          target="_blank"
          rel="noopener"
          className={p.feat ? "tf-k4" : "k3-out"}
          style={
            p.feat
              ? { ...planBtn, background: "#FFFFFF", color: "#1F246C" }
              : { ...planBtn, background: "transparent", color: "#1F246C", border: "1px solid #1F246C" }
          }
        >
          {t("Plan je groeigesprek")}
          <ArrowIcon className={p.feat ? "tf-k4a" : undefined} />
        </a>
      </div>
    </div>
  );

  return (
    <>
      <section id={inTarieven ? undefined : "pakketten"} className={inTarieven ? "pj-wrap pj-sec tf-res1" : "pj-wrap pj-sec"} style={inTarieven ? { ...secLight, padding: "88px 40px 112px" } : secLight}>
        <div style={{ maxWidth: "1280px", margin: "0 auto", display: "flex", flexDirection: "column", gap: "48px" }}>
          <div style={headCenter}>
            <h2 style={h2Light}>
              {t("Kies jouw")}{" "}
              <Accent from="#8639FA" to="#0F8AE5">
                <span className="grad-text" style={gradDark}>
                  {t("groeiplan.")}
                </span>
              </Accent>
            </h2>
            <p style={{ margin: "0", fontSize: "17px", lineHeight: "1.6", color: "#3A4150", fontWeight: "600" }}>
              {t("Van een snelle scan op quick wins tot een complete CRO-strategie voor je hele klantreis.")}
            </p>
            <p style={{ margin: "0", fontSize: "17px", lineHeight: "1.65", color: "#3A4150" }}>
              {t("Basic kun je ook")} <strong style={{ color: "#1F246C" }}>{t("eenmalig")}</strong> {t("afnemen, als losse scan van je site.")}
            </p>
          </div>
          <div className="tf-scroll" style={{ width: "100%", maxWidth: "1200px", margin: "0 auto", paddingTop: "16px" }}>
            <div className="tf-table tf-combo" data-sel={PLANS[tfmI].id} style={{ background: "transparent", borderRadius: "24px", overflow: "visible" }}>
              <div className="tf-row tf-cardrow" style={{ display: "grid", gridTemplateColumns: "minmax(0, 1.6fr) repeat(3, minmax(0, 1fr))", alignItems: "stretch" }}>
                <div></div>
                {PLANS.map((p) => (
                  <div key={p.id} className="tf-pcell" style={{ display: "flex" }}>
                    {planCard(p, true)}
                  </div>
                ))}
              </div>
              {FEATURES.map((f) => (
                <div key={f[0]} className="tf-row" style={row}>
                  <div style={{ padding: "20px 24px", display: "flex", flexDirection: "column", gap: "8px" }}>
                    <strong style={{ fontSize: "15px", color: "#1F246C" }}>{lk(t(f[0]))}</strong>
                    <span style={{ fontSize: "14px", lineHeight: "1.55", color: "#3A4150" }}>{desc(f)}</span>
                  </div>
                  {PLANS.map((p, i) => (
                    <div key={p.id} className="tf-cell" data-plan={p.id} style={i === 1 ? cellMid : cellSide}>
                      {f[4][i] ? yes : no}
                    </div>
                  ))}
                </div>
              ))}
              <div className="tf-row" style={row}>
                <div style={{ padding: "20px 24px", display: "flex", flexDirection: "column", gap: "8px" }}>
                  <strong style={{ fontSize: "15px", color: "#1F246C" }}>{t("Meerwerk")}</strong>
                  <span style={{ fontSize: "14px", lineHeight: "1.55", color: "#3A4150" }}>{t("Bespreken we altijd vooraf en voeren we alleen uit na jouw akkoord.")}</span>
                </div>
                {PLANS.map((p, i) => (
                  <div key={p.id} className="tf-cell" data-plan={p.id} style={i === 1 ? cellMid : cellSide}>
                    {t("€130 p/uur")}
                  </div>
                ))}
              </div>
            </div>
          </div>
          <div className="tfm" style={{ display: "none", flexDirection: "column", gap: "20px", width: "100%" }}>
            <div
              ref={tfmTrackRef}
              className="tfm-track"
              dir="ltr"
              style={{
                display: "flex",
                gap: "12px",
                overflowX: "auto",
                overflowY: "hidden",
                scrollSnapType: "x mandatory",
                scrollbarWidth: "none",
                margin: "0 -20px",
                padding: "20px 7% 8px",
                alignItems: "flex-start",
              }}
            >
              {PLANS.map((p, i) => (
                <div
                  key={p.id}
                  className="tfm-slide"
                  dir="auto"
                  style={{
                    flex: "0 0 86%",
                    scrollSnapAlign: "center",
                    boxSizing: "border-box",
                    background: "#FFFFFF",
                    borderRadius: "24px",
                    display: "flex",
                    flexDirection: "column",
                    ...(p.feat ? { boxShadow: "0 0 0 2px #8639FA" } : {}),
                  }}
                >
                  {planCard(p, false)}
                  {FEATURES.map((f) => (
                    <div key={f[0]} style={mRow}>
                      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "12px" }}>
                        <strong style={{ fontSize: "15px", color: "#1F246C" }}>{lk(t(f[0]))}</strong>
                        {f[4][i] ? (
                          <span style={{ flexShrink: "0", display: "inline-flex" }}>
                            <span aria-hidden="true" style={checkDot("32px")}>
                              <CheckIcon />
                            </span>
                            <span className="sr-only" style={srOnly}>
                              {t("Inbegrepen")}
                            </span>
                          </span>
                        ) : (
                          <span style={{ flexShrink: "0", display: "inline-flex", fontSize: "18px", fontWeight: "700" }}>{no}</span>
                        )}
                      </div>
                      <span style={mDesc}>{desc(f)}</span>
                    </div>
                  ))}
                  <div style={mRow}>
                    <strong style={{ fontSize: "15px", color: "#1F246C" }}>{t("Meerwerk")}</strong>
                    <span style={{ fontSize: "15px", fontWeight: "700", color: "#1F246C" }}>{t("€130 p/uur")}</span>
                    <span style={mDesc}>{t("Bespreken we altijd vooraf en voeren we alleen uit na jouw akkoord.")}</span>
                  </div>
                </div>
              ))}
            </div>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "16px" }}>
              <button
                type="button"
                className="gal-btn"
                aria-label={ta("Vorig pakket")}
                onClick={() => setTfmReq((r) => ({ i: tfmI - 1, n: r.n + 1 }))}
                style={{ ...navBtn, opacity: tfmI === 0 ? "0.35" : "1" }}
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M19 12H5"></path>
                  <path d="M11 6l-6 6 6 6"></path>
                </svg>
              </button>
              <span translate="no" aria-live="polite" style={{ minWidth: "48px", textAlign: "center", fontSize: "15px", fontWeight: "600", color: "#1F246C" }}>
                {`${tfmI + 1} / 3`}
              </span>
              <button
                type="button"
                className="gal-btn"
                aria-label={ta("Volgend pakket")}
                onClick={() => setTfmReq((r) => ({ i: tfmI + 1, n: r.n + 1 }))}
                style={{ ...navBtn, opacity: tfmI === 2 ? "0.35" : "1" }}
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M5 12h14"></path>
                  <path d="M13 6l6 6-6 6"></path>
                </svg>
              </button>
            </div>
          </div>
        </div>
      </section>

      <section id={inTarieven ? undefined : "roadmap"} className="pj-wrap pj-sec" style={{ background: "#F2F8FE", padding: "0 40px 112px" }}>
        <div style={wrap}>
          <div style={headCenter}>
            <h2 style={h2Light}>
              {t("Langere samenwerking,")}{" "}
              <Accent from="#8639FA" to="#0F8AE5">
                <span className="grad-text" style={gradDark}>
                  {t("beter resultaat.")}
                </span>
              </Accent>
            </h2>
            <p style={{ margin: "0", fontSize: "17px", lineHeight: "1.65", color: "#3A4150", maxWidth: "720px" }}>
              {t("Zo ziet een jaar CRO eruit, maand voor maand. Per stap zie je wat in je pakket zit.")}
            </p>
            <div className="cro-road-terms">
              {TERMS.map(([n, d]) => (
                <span key={n} className="cro-road-plan">
                  {t(n)} <i>{t("looptijd")} {t(d)}</i>
                </span>
              ))}
            </div>
          </div>
          <ol className="cro-road">
            {STEPS.map((st) => (
              <li key={st.when} className="cro-road-item">
                <div className="cro-road-when">{t(st.when)}</div>
                <div className="cro-road-card">
                  <h3>{t(st.k)}</h3>
                  <ul className="cro-road-list">
                    {st.items.map(([b, x]) => (
                      <li key={x}>
                        {b && <strong>{t(b)}</strong>} {lk(t(x))}
                      </li>
                    ))}
                  </ul>
                  <div className="cro-road-plans">
                    {st.v.map((v, i) => (
                      <span key={i} className={`cro-road-plan ${v === IN ? "is-on" : v === OUT ? "is-off" : ""}`}>
                        {t(TERMS[i][0])}
                        <i>{v === IN ? "✓" : v === OUT ? "–" : t(v)}</i>
                        {(v === IN || v === OUT) && (
                          <span className="sr-only" style={srOnly}>
                            {t(v)}
                          </span>
                        )}
                      </span>
                    ))}
                  </div>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <section id={inTarieven ? "faq" : "goed-om-te-weten"} className="pj-wrap pj-sec" style={secWhite}>
        <div style={{ maxWidth: "900px", margin: "0 auto", display: "flex", flexDirection: "column", gap: "32px" }}>
          <div style={headCenter}>
            <h2 style={h2Light}>
              {t("Goed om te")}{" "}
              <Accent from="#8639FA" to="#0F8AE5">
                <span className="grad-text" style={gradDark}>
                  {t("weten.")}
                </span>
              </Accent>
            </h2>
            <p style={{ margin: "0", fontSize: "17px", lineHeight: "1.65", color: "#3A4150" }}>{t("Duidelijkheid vooraf, zodat je precies weet waar je aan toe bent.")}</p>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
            {FAQ.map(([q, a]) => (
              <details key={q} className="tf-faq" style={{ background: "#F2F8FE", borderRadius: "16px", padding: "0 24px" }}>
                <summary
                  style={{
                    listStyle: "none",
                    cursor: "pointer",
                    minHeight: "60px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    gap: "16px",
                    fontSize: "16px",
                    fontWeight: "600",
                    color: "#1F246C",
                  }}
                >
                  {t(q)}
                  <svg
                    className="tf-faq-ar"
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M9 6l6 6-6 6"></path>
                  </svg>
                </summary>
                <p style={{ margin: "0 0 20px", fontSize: "15px", lineHeight: "1.65", color: "#3A4150" }}>{lk(t(a))}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
