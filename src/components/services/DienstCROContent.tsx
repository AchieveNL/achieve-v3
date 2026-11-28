"use client";

import { useTr } from "@/i18n/I18nProvider";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { Reviews } from "@/components/sections/Reviews";
import { Accent } from "@/components/ui/Accent";
import { Tip } from "@/components/ui/Tip";
import { CROPricing } from "@/components/services/CROPricing";

const h2Light: CSSProperties = {
  margin: "0",
  color: "#1F246C",
  fontFamily: "var(--font-display)",
  fontWeight: "700",
  fontSize: "clamp(34px, 4vw, 52px)",
  lineHeight: "1",
  letterSpacing: "-0.025em",
};
const h2Dark: CSSProperties = { ...h2Light, color: "#FFFFFF" };
const gradDark: CSSProperties = {
  background: "linear-gradient(90deg, #8639FA 0%, #0F8AE5 100%)",
  WebkitBackgroundClip: "text",
  backgroundClip: "text",
  WebkitTextFillColor: "transparent",
};
const gradLight: CSSProperties = { ...gradDark, background: "linear-gradient(90deg, #B48DFF 0%, #5EC0FA 100%)" };
const secLight: CSSProperties = { background: "#F2F8FE", padding: "112px 40px 112px" };
const secWhite: CSSProperties = { background: "#FFFFFF", padding: "112px 40px 112px" };
const wrap: CSSProperties = { maxWidth: "1280px", margin: "0 auto", display: "flex", flexDirection: "column", gap: "40px" };
const head: CSSProperties = { display: "flex", flexDirection: "column", gap: "16px", maxWidth: "760px" };
const lead: CSSProperties = { margin: "0", fontSize: "17px", lineHeight: "1.65", color: "#3A4150", maxWidth: "720px" };
const kicker: CSSProperties = { fontSize: "13px", fontWeight: "700", letterSpacing: "0.1em", textTransform: "uppercase", color: "#FAE84E" };
const card: CSSProperties = { background: "#FFFFFF", borderRadius: "20px", padding: "32px", display: "flex", flexDirection: "column", gap: "12px" };
const cardH3: CSSProperties = { margin: "0", fontSize: "21px", fontWeight: "600", lineHeight: "1.3", color: "#1F246C" };
const cardP: CSSProperties = { margin: "0", fontSize: "16px", lineHeight: "1.65", color: "#3A4150" };
const grid4: CSSProperties = { margin: "0", padding: "0", listStyle: "none", display: "grid", gridTemplateColumns: "repeat(4, minmax(0, 1fr))", gap: "24px" };
const cta: CSSProperties = {
  background: "linear-gradient(90deg, #8639FA 0%, #0F8AE5 100%)",
  color: "#FFFFFF",
  textDecoration: "none",
  padding: "20px 32px",
  borderRadius: "8px",
  fontWeight: "700",
  fontSize: "19px",
};
const CAL = "https://calendly.com/vrijblijvendgesprek/";

/* Price table */
const row: CSSProperties = { display: "grid", gridTemplateColumns: "minmax(0, 1.6fr) repeat(3, minmax(0, 1fr))", borderTop: "1px solid #E4E6EA" };

type Plan = { id: "Basic" | "Standard" | "Premium"; name: string; sub: string; price: string; pm: string; who: string; feat?: boolean };

const BARS: [string, number][] = [
  ["Extra kosten te hoog", 40],
  ["Levering te traag", 20],
  ["Geen vertrouwen", 19],
  ["Verplicht account", 18],
  ["Afrekenen te lang", 17],
  ["Fouten op de site", 17],
];

const TEAM: [string, string, CSSProperties][] = [
  ["karim", "#EFE8FD", { position: "absolute", left: "-14%", top: "0", width: "128%", height: "auto" }],
  ["denise", "#FFF6C7", { position: "absolute", left: "-5%", top: "0", width: "110%", height: "auto" }],
  ["abdelmonim", "#E3F1FD", { position: "absolute", left: "-14%", top: "0", width: "128%", height: "auto" }],
  ["niek", "#FFF6C7", { position: "absolute", left: "-14%", top: "0", width: "128%", height: "auto" }],
];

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

export function DienstCROContent() {
  const { t, ta, href, lk } = useTr();

  // "Op deze pagina": sticks under the header and highlights the section you are reading.
  const jumpRef = useRef<HTMLElement>(null);
  const [act, setAct] = useState("");
  useEffect(() => {
    const bar = jumpRef.current;
    if (!bar) return;
    const ids = Array.from(bar.querySelectorAll("a[href^='#']")).map((a) => a.getAttribute("href")!.slice(1));
    const onScroll = () => {
      const head = document.querySelector(".site-head") as HTMLElement | null;
      const top = head && !head.classList.contains("is-hidden") ? head.offsetHeight : 0;
      bar.style.top = top + "px";
      const line = top + bar.offsetHeight + 24;
      let cur = "";
      for (const id of ids) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= line) cur = id;
      }
      setAct(cur);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  // Price plans on phones: a swipeable row of cards, centred on the selected plan (Advanced first).

  const jl = (id: string, label: string) => (
    <a key={id} href={`#${id}`} className={`em-jl ${act === id ? "is-on" : ""}`} aria-current={act === id}>
      {t(label)}
    </a>
  );
  return (
    <>
      <section
        className="hero-dark cs-hero sv-hero m-hero"
        style={{ position: "relative", overflow: "hidden", background: "#1F246C", color: "#FFFFFF", minHeight: "640px", display: "flex", flexDirection: "column" }}
      >
        <div
          className="sv-hero-ill"
          aria-hidden="true"
          style={{
            position: "absolute",
            zIndex: "1",
            right: "max(40px, calc((100% - 1280px) / 2 + 40px))",
            top: "54%",
            transform: "translateY(-50%)",
            width: "360px",
            height: "360px",
            pointerEvents: "none",
          }}
        >
          <svg viewBox="0 0 420 420" width="100%" height="100%" fill="none" aria-hidden="true" focusable="false">
            <defs>
              <linearGradient id="croL" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0" stopColor="#B48DFF"></stop>
                <stop offset="1" stopColor="#5EC0FA"></stop>
              </linearGradient>
              <linearGradient id="croF" x1="0" y1="1" x2="0" y2="0">
                <stop offset="0" stopColor="#8639FA"></stop>
                <stop offset="1" stopColor="#0F8AE5"></stop>
              </linearGradient>
            </defs>
            <circle cx="210" cy="215" r="150" fill="#2E3590"></circle>
            <circle className="ia-ring" cx="210" cy="215" r="176" stroke="url(#croL)" strokeWidth="2" strokeDasharray="4 10" strokeLinecap="round" opacity="0.7"></circle>
            <circle className="ia-tw" style={{ "--d": "0.0s" } as CSSProperties} cx="92" cy="110" r="9" fill="#FAE84E"></circle>
            <circle className="ia-tw" style={{ "--d": "0.9s" } as CSSProperties} cx="350" cy="112" r="12" stroke="url(#croL)" strokeWidth="3"></circle>
            <circle className="ia-tw" style={{ "--d": "0.5s" } as CSSProperties} cx="74" cy="304" r="5" fill="#5EC0FA"></circle>
            <path className="ia-tw" style={{ "--d": "1.4s" } as CSSProperties} d="M356 306l6 0M359 303l0 6" stroke="#FAE84E" strokeWidth="3" strokeLinecap="round"></path>
            <rect x="80" y="118" width="260" height="206" rx="20" stroke="url(#croL)" strokeWidth="2.5" transform="rotate(-6 210 221)"></rect>
            <rect x="96" y="104" width="236" height="216" rx="20" fill="#FFFFFF"></rect>
            <circle cx="120" cy="126" r="5" fill="#D5DAE3"></circle>
            <circle cx="136" cy="126" r="5" fill="#D5DAE3"></circle>
            <circle cx="152" cy="126" r="5" fill="#D5DAE3"></circle>
            <rect x="114" y="148" width="92" height="132" rx="12" fill="#F2F8FE"></rect>
            <rect x="222" y="148" width="92" height="132" rx="12" fill="#EFE8FD"></rect>
            <rect x="126" y="160" width="24" height="16" rx="8" fill="#B8BFCC"></rect>
            <rect x="234" y="160" width="24" height="16" rx="8" fill="#FAE84E"></rect>
            <rect className="ia-pop" style={{ "--d": "0.6s" } as CSSProperties} x="140" y="232" width="40" height="36" rx="6" fill="#B8BFCC"></rect>
            <rect className="ia-pop" style={{ "--d": "0.85s" } as CSSProperties} x="248" y="196" width="40" height="72" rx="6" fill="url(#croF)"></rect>
            <rect x="114" y="292" width="200" height="10" rx="5" fill="#D5DAE3"></rect>
            <path className="ia-pop" style={{ "--d": "1.05s" } as CSSProperties} d="M300 92l26-26M306 66h20v20" stroke="#FAE84E" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round"></path>
            <path
              className="ia-click"
              style={{ "--d": "1.2s" } as CSSProperties}
              d="M282 228l0 72 18-16 14 30 14-6-14-30 24-2z"
              fill="#FAE84E"
              stroke="#1F246C"
              strokeWidth="3"
              strokeLinejoin="round"
            ></path>
          </svg>
        </div>
        <div
          aria-hidden="true"
          style={{
            position: "absolute",
            inset: "0",
            background:
              "radial-gradient(50% 70% at 12% 15%, rgba(134, 57, 250, 0.45) 0%, rgba(134, 57, 250, 0) 70%), radial-gradient(45% 60% at 92% 95%, rgba(15, 138, 229, 0.40) 0%, rgba(15, 138, 229, 0) 70%)",
          }}
        ></div>
        <div className="pj-wrap" style={{ position: "relative", zIndex: "2", width: "100%", maxWidth: "1280px", boxSizing: "border-box", margin: "0 auto", padding: "28px 40px 0" }}>
          <nav aria-label={ta("Kruimelpad")} style={{ fontSize: "14px", color: "#C9CFF0" }}>
            <a href={href("Main")} style={{ color: "#C9CFF0", textDecoration: "none" }}>
              {t("Home")}
            </a>{" "}
            <span aria-hidden="true" style={{ margin: "0 8px" }}>
              {t("/")}
            </span>{" "}
            <a href={href("Main")} style={{ color: "#C9CFF0", textDecoration: "none" }}>
              {t("Diensten")}
            </a>{" "}
            <span aria-hidden="true" style={{ margin: "0 8px" }}>
              {t("/")}
            </span>{" "}
            <span aria-current="page" translate="no" style={{ color: "#FFFFFF", fontWeight: "600" }}>
              {"Conversion Rate Optimization"}
            </span>
          </nav>
        </div>
        <div
          className="pj-wrap cs-hero-body"
          style={{
            position: "relative",
            zIndex: "2",
            marginTop: "auto",
            width: "100%",
            maxWidth: "1280px",
            boxSizing: "border-box",
            marginLeft: "auto",
            marginRight: "auto",
            padding: "0 40px 88px",
            display: "flex",
            flexDirection: "column",
            alignItems: "flex-start",
            gap: "24px",
          }}
        >
          <span
            translate="no"
            style={{
              fontSize: "12px",
              fontWeight: "600",
              letterSpacing: "0.06em",
              textTransform: "uppercase",
              color: "#6E5A00",
              background: "#FFF6C7",
              padding: "8px 16px",
              borderRadius: "999px",
            }}
          >
            {"CRO"}
          </span>
          <h1
            style={{
              margin: "0",
              color: "#FFFFFF",
              fontFamily: "var(--font-display)",
              fontWeight: "700",
              fontSize: "clamp(48px, 7vw, 104px)",
              lineHeight: "0.95",
              letterSpacing: "-0.035em",
            }}
          >
            {t("Zelfde bezoekers.")}
            <br />
            {t("Meer")}{" "}
            <Accent from="#B48DFF" to="#5EC0FA">
              <span className="grad-text" style={gradLight}>
                {t("klanten.")}
              </span>
            </Accent>
          </h1>
          <p style={{ margin: "0", maxWidth: "640px", fontSize: "20px", lineHeight: "1.55", color: "#FFFFFF" }}>
            {lk(t("Met Conversion Rate Optimization (CRO) worden meer van je bezoekers klant. We zoeken uit waar ze afhaken, testen verbeteringen en houden wat aantoonbaar werkt."))}
          </p>
          <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "16px 28px" }}>
            <a href={CAL} target="_blank" rel="noopener" className="glow d2" style={cta}>
              {t("Plan je groeigesprek")}
            </a>
            <span style={{ fontSize: "15px", color: "#D5DAE3" }}>
              <strong style={{ color: "#FFFFFF", fontWeight: "700" }}>{t("Vanaf €797")}</strong> {t("per maand, ex. btw")}
            </span>
          </div>
        </div>
      </section>
      <nav
        className="em-jump"
        ref={jumpRef}
        aria-label={ta("Op deze pagina")}
        style={{
          position: "sticky",
          top: "0",
          zIndex: "40",
          background: "rgba(255, 255, 255, 0.92)",
          WebkitBackdropFilter: "blur(14px)",
          backdropFilter: "blur(14px)",
          borderBottom: "1px solid #E4E6EA",
          transition: "top .3s ease",
        }}
      >
        <div
          className="em-jump-in"
          style={{
            maxWidth: "1280px",
            margin: "0 auto",
            padding: "0 40px",
            boxSizing: "border-box",
            display: "flex",
            alignItems: "center",
            gap: "4px",
            overflowX: "auto",
            scrollbarWidth: "none",
          }}
        >
          <span
            className="em-jump-lbl"
            style={{ flexShrink: "0", marginRight: "12px", fontSize: "13px", fontWeight: "600", letterSpacing: "0.06em", textTransform: "uppercase", color: "#5A6273" }}
          >
            {t("Op deze pagina")}
          </span>
          {jl("uitdagingen", "Uitdagingen")}
          {jl("oplossing", "Oplossing")}
          {jl("voordelen", "Voordelen")}
          {jl("cijfers", "Cijfers")}
          {jl("waarom-wij", "Waarom wij")}
          {jl("aanpak", "Aanpak")}
          {jl("reviews", "Reviews")}
          {jl("pakketten", "Pakketten")}
          {jl("start", "Contact")}
        </div>
      </nav>

      <section id="uitdagingen" className="pj-wrap pj-sec" style={secLight}>
        <div style={wrap}>
          <div style={head}>
            <h2 style={h2Light}>
              {t("Veel bezoekers, weinig")}{" "}
              <Accent from="#8639FA" to="#0F8AE5">
                <span className="grad-text" style={gradDark}>
                  {t("klanten.")}
                </span>
              </Accent>
            </h2>
            <p style={lead}>{t("Je site trekt bezoekers, maar te weinig van hen kopen of vragen iets aan. Herken je dit?")}</p>
          </div>
          <ul className="sv-grid3" style={{ margin: "0", padding: "0", listStyle: "none", display: "grid", gridTemplateColumns: "repeat(3, minmax(0, 1fr))", gap: "24px" }}>
            {[
              ["Bezoekers haken af.", "Ze bekijken je producten of diensten. Maar ze vertrekken zonder iets te doen."],
              ["Je weet niet waar het misgaat.", "Je ziet dat er bezoekers weglekken. Maar niet op welke pagina of bij welke stap."],
              ["Meer budget lost het niet op.", "Je koopt steeds meer bezoekers in. Maar zolang je site niet overtuigt, betaal je vooral voor mensen die weer vertrekken."],
            ].map(([h3, p]) => (
              <li key={h3} style={card}>
                <h3 style={cardH3}>{t(h3)}</h3>
                <p style={cardP}>{lk(t(p))}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="oplossing" className="pj-wrap pj-sec sv-dark" style={{ position: "relative", overflow: "hidden", background: "#1F246C", padding: "112px 40px" }}>
        <div
          aria-hidden="true"
          style={{
            position: "absolute",
            inset: "0",
            pointerEvents: "none",
            background:
              "radial-gradient(50% 60% at 10% 0%, rgba(134, 57, 250, 0.35) 0%, rgba(134, 57, 250, 0) 70%), radial-gradient(45% 55% at 95% 100%, rgba(15, 138, 229, 0.3) 0%, rgba(15, 138, 229, 0) 70%)",
          }}
        ></div>
        <div style={{ position: "relative", maxWidth: "1280px", margin: "0 auto" }}>
          <div className="sv-grip" style={{ display: "grid", gridTemplateColumns: "minmax(0, 1fr) minmax(0, 1fr)", gap: "56px", alignItems: "center" }}>
            <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
              <h2 style={h2Dark}>
                {t("Geen gokwerk.")}{" "}
                <Accent from="#B48DFF" to="#5EC0FA">
                  <span className="grad-text" style={gradLight}>
                    {t("Wel geteste verbeteringen.")}
                  </span>
                </Accent>
              </h2>
              <p style={{ margin: "0", fontSize: "20px", fontWeight: "600", lineHeight: "1.45", color: "#FFFFFF" }}>{t("We zijn eigenlijk heel normaal, en dat maakt ons anders.")}</p>
              <p style={{ margin: "0", fontSize: "17px", lineHeight: "1.65", color: "#C9CFF0" }}>
                {t("Geen beloftes over een verdubbelde conversie.")}
                <Tip label={ta("Uitleg")} plain>
                  {t("Conversie: een bezoeker die doet wat je wilt, zoals een aankoop of een aanvraag.")}
                </Tip>{" "}
                {t("Veel factoren hebben invloed op hoeveel bezoekers klant worden, zoals:")}
              </p>
              <p style={{ margin: "0", fontSize: "17px", lineHeight: "1.65", color: "#C9CFF0" }}>
                {t("Daarom testen we elke verbetering voordat we hem doorvoeren. Je ziet in cijfers wat werkt, en we houden alleen wat aantoonbaar meer oplevert.")}
              </p>
            </div>
            <ul style={{ margin: "0", padding: "0", listStyle: "none", display: "flex", flexDirection: "column", gap: "24px" }}>
              {["Je aanbod en je prijs", "Wie er op je site komt", "De snelheid van je site", "Vertrouwen en reviews", "Het seizoen"].map((x) => (
                <li key={x} style={{ paddingLeft: "20px", borderLeft: "3px solid #FAE84E", fontSize: "18px", lineHeight: "1.6", color: "#FFFFFF", fontWeight: "500" }}>
                  {lk(t(x))}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section id="voordelen" className="pj-wrap pj-sec" style={{ background: "#FFFFFF", padding: "112px 40px" }}>
        <div
          className="sv-why"
          style={{ maxWidth: "1280px", margin: "0 auto", display: "grid", gridTemplateColumns: "minmax(0, 1fr) minmax(0, 1.1fr)", gap: "48px", alignItems: "center" }}
        >
          <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
            <h2 style={h2Light}>
              {t("Meer klanten uit dezelfde")}{" "}
              <Accent from="#8639FA" to="#0F8AE5">
                <span className="grad-text" style={gradDark}>
                  {t("bezoekers.")}
                </span>
              </Accent>
            </h2>
            <p style={{ margin: "0", fontSize: "18px", lineHeight: "1.65", color: "#3A4150", maxWidth: "520px" }}>
              {t("Elke verbetering blijft werken. Ook voor je advertenties en e-mails: elke bezoeker die je binnenhaalt, levert meer op.")}
            </p>
            <a href={CAL} target="_blank" rel="noopener" className="glow d2" style={{ ...cta, alignSelf: "flex-start" }}>
              {t("Plan je groeigesprek")}
            </a>
          </div>
          <div
            className="sv-why-card"
            style={{
              boxSizing: "border-box",
              borderRadius: "28px",
              background: "linear-gradient(160deg, #8639FA 0%, #0F8AE5 100%)",
              padding: "48px",
              display: "flex",
              flexDirection: "column",
              gap: "24px",
            }}
          >
            <span style={kicker}>{t("Wat het je oplevert")}</span>
            <ul className="sv-why-list" style={{ margin: "0", padding: "0", listStyle: "none", display: "flex", flexDirection: "column", gap: "16px" }}>
              {[
                "Meer aankopen en aanvragen uit je huidige bezoekers",
                "Lagere kosten per klant",
                "Inzicht in wat je bezoekers tegenhoudt",
                "Beslissingen op basis van data, niet op gevoel",
              ].map((x) => (
                <li key={x} style={{ display: "flex", gap: "12px", fontSize: "17px", lineHeight: "1.55", color: "#FFFFFF" }}>
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#FAE84E"
                    strokeWidth="2.4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                    style={{ flexShrink: "0", marginTop: "3px" }}
                  >
                    <path d="M4 12.5l5 5L20 6.5"></path>
                  </svg>
                  <span>{lk(t(x))}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section id="cijfers" className="pj-wrap pj-sec" style={secLight}>
        <div style={wrap}>
          <div style={head}>
            <h2 style={h2Light}>
              {t("CRO in")}{" "}
              <Accent from="#8639FA" to="#0F8AE5">
                <span className="grad-text" style={gradDark}>
                  {t("cijfers.")}
                </span>
              </Accent>
            </h2>
            <p style={lead}>{t("Bezoekers haken sneller af dan je denkt. Dit zeggen de nieuwste cijfers over webshops en websites.")}</p>
          </div>
          <div
            className="em-feat"
            style={{
              boxSizing: "border-box",
              borderRadius: "28px",
              background: "linear-gradient(160deg, #8639FA 0%, #0F8AE5 100%)",
              padding: "48px",
              display: "grid",
              gridTemplateColumns: "minmax(0, 1fr) minmax(0, 1.2fr)",
              gap: "48px",
              alignItems: "center",
            }}
          >
            <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
              <span style={{ fontFamily: "var(--font-display)", fontWeight: "700", fontSize: "clamp(72px, 9vw, 120px)", lineHeight: "0.9", letterSpacing: "-0.03em", color: "#FAE84E" }}>
                {t("70,22%")}
              </span>
              <p style={{ margin: "0", fontSize: "22px", fontWeight: "600", lineHeight: "1.4", color: "#FFFFFF" }}>
                {t("van alle winkelwagens wordt verlaten zonder aankoop. Zo’n 7 op de 10 kopers haken af.")}
              </p>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
              <span style={kicker}>{t("Waarom kopers afhaken bij het afrekenen")}</span>
              {BARS.map(([label, v], i) => (
                <div
                  key={label}
                  style={{ display: "grid", gridTemplateColumns: "168px minmax(0, 1fr) 48px", alignItems: "center", gap: "16px", fontSize: "15px", fontWeight: "600", color: "#FFFFFF" }}
                >
                  <span>{lk(t(label))}</span>
                  <div style={{ height: "14px", borderRadius: "999px", background: "rgba(255, 255, 255, 0.15)", overflow: "hidden" }}>
                    <div
                      style={{
                        width: `${v * 2}%`,
                        height: "100%",
                        borderRadius: "999px",
                        background: i === 0 ? "linear-gradient(90deg, #FAE84E 0%, #FDEF6A 100%)" : "rgba(255, 255, 255, 0.45)",
                      }}
                    ></div>
                  </div>
                  <span style={{ textAlign: "right" }}>{t(`${v}%`)}</span>
                </div>
              ))}
              <span style={{ fontSize: "13px", lineHeight: "1.5", color: "#E6E9F8" }}>{t("Bron: Baymard Institute, oktober 2026")}</span>
            </div>
          </div>
          <div
            className="se-ai"
            style={{
              position: "relative",
              overflow: "hidden",
              boxSizing: "border-box",
              borderRadius: "28px",
              background: "#1F246C",
              padding: "48px",
              display: "flex",
              flexDirection: "column",
              gap: "28px",
            }}
          >
            <div
              aria-hidden="true"
              style={{
                position: "absolute",
                inset: "0",
                pointerEvents: "none",
                background:
                  "radial-gradient(45% 70% at 0% 0%, rgba(134, 57, 250, 0.35) 0%, rgba(134, 57, 250, 0) 70%), radial-gradient(40% 60% at 100% 100%, rgba(15, 138, 229, 0.3) 0%, rgba(15, 138, 229, 0) 70%)",
              }}
            ></div>
            <div style={{ position: "relative", display: "flex", flexDirection: "column", gap: "12px", maxWidth: "760px" }}>
              <span style={kicker}>{t("Snelheid telt")}</span>
              <h3 style={{ margin: "0", fontFamily: "var(--font-display)", fontWeight: "700", fontSize: "clamp(26px, 2.6vw, 34px)", lineHeight: "1.15", color: "#FFFFFF" }}>
                {t("Elke seconde laadtijd kost je bezoekers.")}
              </h3>
            </div>
            <ul
              className="em-stats"
              style={{ position: "relative", margin: "0", padding: "0", listStyle: "none", display: "grid", gridTemplateColumns: "repeat(3, minmax(0, 1fr))", gap: "20px" }}
            >
              {[
                ["32%", "meer kans dat een bezoeker vertrekt als je pagina in 3 seconden laadt in plaats van 1.", "Bron: Google, 2017"],
                ["53%", "van de mobiele bezoekers haakt af als een pagina langer dan 3 seconden laadt.", "Bron: Google, 2016"],
                ["123%", "meer kans op vertrek bij 10 seconden laadtijd in plaats van 1.", "Bron: Google, 2017"],
              ].map(([n, p, src]) => (
                <li
                  key={n}
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    gap: "12px",
                    padding: "24px",
                    borderRadius: "16px",
                    background: "rgba(255, 255, 255, 0.06)",
                    border: "1px solid rgba(255, 255, 255, 0.14)",
                  }}
                >
                  <span style={{ fontFamily: "var(--font-display)", fontWeight: "700", fontSize: "48px", lineHeight: "1", letterSpacing: "-0.02em", color: "#FAE84E" }}>{lk(t(n))}</span>
                  <p style={{ margin: "0", fontSize: "16px", lineHeight: "1.6", color: "#FFFFFF" }}>{lk(t(p))}</p>
                  <span style={{ marginTop: "auto", fontSize: "13px", lineHeight: "1.5", color: "#C9CFF0" }}>{lk(t(src))}</span>
                </li>
              ))}
            </ul>
            <p style={{ position: "relative", margin: "0", fontSize: "16px", fontWeight: "600", lineHeight: "1.6", color: "#FFFFFF", maxWidth: "860px" }}>
              {t("Daarom meten we in elke analyse ook hoe snel je site laadt, op mobiel en op desktop.")}
            </p>
          </div>
          <ul className="em-stats" style={grid4}>
            {[
              ["35%", "hogere conversie is gemiddeld mogelijk, alleen door het afrekenen te verbeteren.", "Bron: Baymard Institute, oktober 2026"],
              ["1,4%", "van de bezoekers van een webshop koopt gemiddeld iets.", "Bron: Salesforce, 1e kwartaal 2026"],
              ["2,4%", "", "Bron: Salesforce, 1e kwartaal 2026"],
              ["12%", "haakt af omdat de totale kosten niet vooraf te zien zijn.", "Bron: Baymard Institute, oktober 2026"],
            ].map(([n, p, src]) => (
              <li key={n} style={card}>
                <span
                  className="grad-text"
                  style={{ ...gradDark, fontFamily: "var(--font-display)", fontWeight: "700", lineHeight: "1", letterSpacing: "-0.02em", alignSelf: "flex-start", fontSize: "52px" }}
                >
                  {lk(t(n))}
                </span>
                <p style={{ margin: "0", fontSize: "16px", lineHeight: "1.6", color: "#3A4150" }}>
                  {p ? (
                    t(p)
                  ) : (
                    <>
                      {t("is de conversieratio")}
                      <Tip label={ta("Uitleg")} plain>
                        {t("Conversieratio: het percentage bezoekers dat iets doet wat je wilt, zoals een aankoop of een aanvraag.")}
                      </Tip>{" "}
                      {t("van de best scorende branches: food en beauty.")}
                    </>
                  )}
                </p>
                <span style={{ marginTop: "auto", fontSize: "13px", lineHeight: "1.5", color: "#5A6273" }}>{lk(t(src))}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="waarom-wij" className="pj-wrap pj-sec" style={secWhite}>
        <div style={wrap}>
          <div style={head}>
            <h2 style={h2Light}>
              {t("Wat maakt ons")}{" "}
              <Accent from="#8639FA" to="#0F8AE5">
                <span className="grad-text" style={gradDark}>
                  {t("speciaal?")}
                </span>
              </Accent>
            </h2>
          </div>
          <ul className="bb-diff" style={grid4}>
            {[
              ["01", "Persoonlijke aandacht", "We luisteren naar jouw doelen en maken een strategie die specifiek bij jouw bedrijf past."],
              ["02", "Kostenbewust", "Eerst de verbeteringen die het meeste opleveren, zonder onnodige uitgaven. Er is altijd een pakket dat bij je past."],
              ["03", "Flexibel", "Alle experts in huis: onze designers en developers voeren verbeteringen direct zelf door."],
              ["04", "Transparant", "Heldere rapportages, zodat je precies weet wat elke test oplevert. Ook als live dashboard."],
            ].map(([n, h3, p]) => (
              <li key={n} style={{ ...card, background: "#F2F8FE" }}>
                <span className="grad-text" aria-hidden="true" style={{ ...gradDark, alignSelf: "flex-start", fontFamily: "var(--font-display)", fontWeight: "700", fontSize: "40px", lineHeight: "1" }}>
                  {lk(t(n))}
                </span>
                <h3 style={cardH3}>{t(h3)}</h3>
                <p style={cardP}>{lk(t(p))}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="aanpak" className="pj-wrap pj-sec" style={{ background: "#F2F8FE", padding: "112px 40px" }}>
        <div
          className="vc-route"
          style={{ position: "relative", overflow: "hidden", boxSizing: "border-box", maxWidth: "1280px", margin: "0 auto", background: "#1F246C", borderRadius: "28px", padding: "64px" }}
        >
          <div
            aria-hidden="true"
            style={{ position: "absolute", inset: "0", pointerEvents: "none", background: "radial-gradient(50% 70% at 90% 10%, rgba(134, 57, 250, 0.4) 0%, rgba(134, 57, 250, 0) 70%)" }}
          ></div>
          <h2 style={{ ...h2Dark, position: "relative", margin: "0 0 44px" }}>
            {t("Onze aanpak in vier")}{" "}
            <Accent from="#B48DFF" to="#5EC0FA">
              <span className="grad-text" style={gradLight}>
                {t("stappen.")}
              </span>
            </Accent>
          </h2>
          <p style={{ position: "relative", margin: "-28px 0 44px", maxWidth: "720px", fontSize: "17px", lineHeight: "1.65", color: "#C9CFF0" }}>
            {t("Onze aanpak is een bewezen proces. Elke stap brengt je dichter bij je doelen, en bij elke fase is duidelijk of we je verwachtingen waarmaken.")}
          </p>
          <div style={{ position: "relative" }}>
            <div
              className="vc-rt-line"
              aria-hidden="true"
              style={{ position: "absolute", left: "12px", right: "14%", top: "52px", borderTop: "2px dashed rgba(255, 255, 255, 0.35)" }}
            ></div>
            <ol
              className="vc-rt"
              style={{ position: "relative", margin: "0", padding: "0", listStyle: "none", display: "grid", gridTemplateColumns: "repeat(4, minmax(0, 1fr))", gap: "24px" }}
            >
              {[
                ["1. Groeigesprek", "We bespreken je doelen, je klanten en je site, en bepalen wat voor jou telt: een aankoop, een aanvraag of een afspraak."],
                ["2. Analyse", "We duiken in je cijfers en kijken mee met hoe bezoekers je site gebruiken. Zo vinden we waar ze afhaken."],
                ["3. Testen", "We bedenken verbeteringen en testen ze tegen je huidige pagina."],
                ["4. Doorvoeren en optimaliseren", "Wat aantoonbaar beter werkt, voeren we door. Daarna starten we de volgende test, zodat je site steeds meer oplevert."],
              ].map(([h3, p], i) => (
                <li key={h3} style={{ position: "relative", display: "flex", flexDirection: "column", gap: "12px", alignItems: "flex-start" }}>
                  {i === 0 ? (
                    <>
                      <span
                        style={{
                          fontSize: "12px",
                          fontWeight: "700",
                          letterSpacing: "0.1em",
                          textTransform: "uppercase",
                          color: "#1F246C",
                          background: "#FAE84E",
                          padding: "4px 12px",
                          borderRadius: "999px",
                        }}
                      >
                        {t("Je bent hier")}
                      </span>
                      <span
                        aria-hidden="true"
                        className="vc-rt-dot vc-rt-here"
                        style={{
                          position: "relative",
                          zIndex: "1",
                          width: "28px",
                          height: "28px",
                          borderRadius: "999px",
                          background: "#FAE84E",
                          margin: "0",
                          boxShadow: "0 0 0 6px rgba(255, 255, 255, 0.15)",
                        }}
                      ></span>
                    </>
                  ) : (
                    <>
                      <span className="vc-rt-spacer" aria-hidden="true" style={{ height: "27px" }}></span>
                      <span
                        aria-hidden="true"
                        className="vc-rt-dot"
                        style={{
                          position: "relative",
                          zIndex: "1",
                          width: "20px",
                          height: "20px",
                          borderRadius: "999px",
                          background: "#FFFFFF",
                          margin: "4px",
                          boxShadow: "0 0 0 6px rgba(255, 255, 255, 0.15)",
                        }}
                      ></span>
                    </>
                  )}
                  <h3 style={{ margin: "0", color: "#FFFFFF", fontFamily: "var(--font-display)", fontWeight: "700", fontSize: "24px", lineHeight: "1.1", letterSpacing: "-0.01em" }}>{t(h3)}</h3>
                  <p style={{ margin: "0", maxWidth: "300px", fontSize: "16px", lineHeight: "1.6", color: "#C9CFF0" }}>{lk(t(p))}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <Reviews />

      <section
        className="pj-wrap bb-quote"
        style={{ position: "relative", overflow: "hidden", background: "linear-gradient(110deg, #8639FA 0%, #5B4BF0 55%, #0F8AE5 100%)", padding: "88px 40px" }}
      >
        <div
          aria-hidden="true"
          style={{
            position: "absolute",
            inset: "0",
            pointerEvents: "none",
            background:
              "radial-gradient(40% 70% at 12% 20%, rgba(255, 255, 255, 0.14) 0%, rgba(255, 255, 255, 0) 70%), radial-gradient(35% 60% at 90% 90%, rgba(250, 232, 78, 0.16) 0%, rgba(250, 232, 78, 0) 70%)",
          }}
        ></div>
        <figure style={{ position: "relative", margin: "0 auto", maxWidth: "1040px", display: "flex", flexDirection: "column", alignItems: "center", gap: "24px", textAlign: "center" }}>
          <blockquote
            translate="no"
            style={{
              margin: "0",
              color: "#FFFFFF",
              fontFamily: "var(--font-display)",
              fontWeight: "700",
              fontSize: "clamp(30px, 3.6vw, 48px)",
              lineHeight: "1.12",
              letterSpacing: "-0.02em",
            }}
          >
            {"“Pay attention to"}{" "}
            <span style={{ position: "relative", display: "inline-block" }}>
              {"what users do"}
              <svg
                aria-hidden="true"
                viewBox="0 0 200 20"
                preserveAspectRatio="none"
                style={{ position: "absolute", left: "0", bottom: "-0.22em", width: "94%", height: "0.26em", overflow: "visible" }}
              >
                <defs>
                  <linearGradient id="croQuote" x1="0" x2="1" y1="0" y2="0">
                    <stop offset="0" stopColor="#FFFFFF"></stop>
                    <stop offset="1" stopColor="#FAE84E"></stop>
                  </linearGradient>
                </defs>
                <path d="M4 9 C 60 4, 130 3, 196 7" stroke="url(#croQuote)" strokeWidth="7" fill="none" strokeLinecap="round"></path>
                <path d="M38 16 C 90 12.5, 140 12.5, 182 14.5" stroke="url(#croQuote)" strokeWidth="3.5" fill="none" strokeLinecap="round" opacity="0.75"></path>
              </svg>
            </span>
            {", not what they say.”"}
          </blockquote>
          <figcaption translate="no" style={{ fontSize: "17px", fontWeight: "500", color: "#E6E9F8" }}>
            {"Jakob Nielsen"}
          </figcaption>
        </figure>
      </section>

      <CROPricing />

      <section id="start" className="pj-wrap cta-arrows" style={{ background: "linear-gradient(90deg, #8639FA 0%, #0F8AE5 100%)", color: "#FFFFFF", padding: "96px 40px" }}>
        <div className="pj-cta" style={{ maxWidth: "1080px", margin: "0 auto", display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center", gap: "24px" }}>
          <p style={{ margin: "0", fontFamily: "var(--font-display)", fontSize: "22px", fontWeight: "700", fontStyle: "italic", color: "#FAE84E" }}>{t("Ambition, delivered.")}</p>
          <h2 style={{ ...h2Dark, fontSize: "clamp(40px, 5vw, 64px)" }}>
            {t("Klaar om te")}{" "}
            <Accent from="#FFFFFF" to="#FFFFFF">
              <span style={{ color: "#FFFFFF" }}>{t("groeien?")}</span>
            </Accent>
          </h2>
          <p style={{ margin: "0", maxWidth: "560px", fontSize: "18px", lineHeight: "1.6", color: "#FFFFFF" }}>{t("Vertel ons waar je naartoe wilt. Wij laten zien hoe je er komt.")}</p>
          <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "16px", paddingTop: "8px" }}>
            <a
              href={CAL}
              target="_blank"
              rel="noopener"
              className="btn-white"
              style={{
                display: "inline-flex",
                alignItems: "center",
                minHeight: "56px",
                padding: "0 32px",
                borderRadius: "8px",
                background: "#FFFFFF",
                color: "#1F246C",
                textDecoration: "none",
                fontWeight: "700",
                fontSize: "19px",
              }}
            >
              {t("Plan je groeigesprek")}
              <ArrowIcon className="slide-arrow" />
            </a>
            <a
              href="tel:+31854016590"
              className="btn-ghost"
              style={{
                display: "inline-flex",
                alignItems: "center",
                minHeight: "56px",
                padding: "0 28px",
                borderRadius: "8px",
                border: "1px solid rgba(255, 255, 255, 0.7)",
                color: "#FFFFFF",
                textDecoration: "none",
                fontWeight: "600",
                fontSize: "17px",
              }}
            >
              {t("Bel 085 401 6590")}
              <ArrowIcon className="slide-arrow" />
            </a>
          </div>
          <div className="cta-team" style={{ display: "flex", alignItems: "center", gap: "16px", paddingTop: "8px" }}>
            <span style={{ display: "flex" }}>
              {TEAM.map(([name, bg, img], i) => (
                <span
                  key={name}
                  style={{
                    position: "relative",
                    width: "52px",
                    height: "52px",
                    borderRadius: "50%",
                    overflow: "hidden",
                    background: bg,
                    border: "3px solid #FFFFFF",
                    boxSizing: "border-box",
                    marginLeft: i === 0 ? "0px" : "-16px",
                    zIndex: String(10 - i),
                    flexShrink: "0",
                  }}
                >
                  <img src={`/media/team/small/${name}.webp`} alt="" style={img} />
                </span>
              ))}
            </span>
            <span style={{ textAlign: "left", fontSize: "15px", lineHeight: "1.45", color: "#FFFFFF" }}>
              <b>{t("We kijken uit naar je verhaal.")}</b>
              <br />
              {t("Reactie binnen 4 uur op werkdagen.")}
            </span>
          </div>
        </div>
      </section>
    </>
  );
}
