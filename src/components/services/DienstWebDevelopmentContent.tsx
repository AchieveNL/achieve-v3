"use client";

import { useTr } from "@/i18n/I18nProvider";
import { Fragment, useCallback, useEffect, useRef, useState } from "react";
import { Reviews } from "@/components/sections/Reviews";
import { Accent } from "@/components/ui/Accent";
import { Tip } from "@/components/ui/Tip";

export function DienstWebDevelopmentContent() {
  const { t, ta, href } = useTr();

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
  const j = (id: string) => ({ c: act === id ? "is-on" : "", a: act === id });

  // Price plans on phones: a swipeable row of cards, centred on the selected plan (Standard first).
  const tfmTrackRef = useRef<HTMLDivElement>(null);
  const [tfmI, setTfmI] = useState(1);
  const tfmGo = useCallback((i: number, smooth: boolean) => {
    const t = tfmTrackRef.current;
    if (!t) return;
    const n = t.children.length;
    const k = Math.max(0, Math.min(n - 1, i));
    const c = t.children[k] as HTMLElement | undefined;
    if (!c) return;
    t.scrollTo({ left: c.offsetLeft - (t.clientWidth - c.offsetWidth) / 2, behavior: smooth ? "smooth" : "auto" });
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
        const h2 = c as HTMLElement;
        const d = Math.abs(h2.offsetLeft + h2.offsetWidth / 2 - mid);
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

  // Web Development: switch between Custom website and Shopify webshop.
  const [wdKind, setWdKind] = useState<"custom" | "shopify">("custom");
  const wdC = wdKind === "custom",
    wdS = wdKind === "shopify";

  const h = {
    jcUitdagingen: j("uitdagingen").c,
    jaUitdagingen: j("uitdagingen").a,
    jcOplossing: j("oplossing").c,
    jaOplossing: j("oplossing").a,
    jcVoordelen: j("voordelen").c,
    jaVoordelen: j("voordelen").a,
    jcCijfers: j("cijfers").c,
    jaCijfers: j("cijfers").a,
    jcWaaromWij: j("waarom-wij").c,
    jaWaaromWij: j("waarom-wij").a,
    jcAanpak: j("aanpak").c,
    jaAanpak: j("aanpak").a,
    jcPakketten: j("pakketten").c,
    jaPakketten: j("pakketten").a,
    jcHosting: j("hosting").c,
    jaHosting: j("hosting").a,
    jcReviews: j("reviews").c,
    jaReviews: j("reviews").a,
    jcStart: j("start").c,
    jaStart: j("start").a,
    tfmPlan: ["Basic", "Standard", "Premium"][tfmI],
    tfmCounter: `${tfmI + 1} / 3`,
    tfmPrevOp: tfmI === 0 ? "0.35" : "1",
    tfmNextOp: tfmI === 2 ? "0.35" : "1",
    tfmPrev: () => setTfmReq((r) => ({ i: tfmI - 1, n: r.n + 1 })),
    tfmNext: () => setTfmReq((r) => ({ i: tfmI + 1, n: r.n + 1 })),
    wdIsCustom: wdC,
    wdIsShop: wdS,
    wdPickCustom: () => setWdKind("custom"),
    wdPickShop: () => setWdKind("shopify"),
    wdCP: wdC,
    wdSP: wdS,
    wdCBg: wdC ? "#1F246C" : "transparent",
    wdSBg: wdS ? "#1F246C" : "transparent",
    wdCCol: wdC ? "#FFFFFF" : "#1F246C",
    wdSCol: wdS ? "#FFFFFF" : "#1F246C",
    wdCSh: wdC ? "0 6px 16px rgba(31, 36, 108, 0.18)" : "none",
    wdSSh: wdS ? "0 6px 16px rgba(31, 36, 108, 0.18)" : "none",
  };
  return (
    <>
      <section
        className="hero-dark cs-hero sv-hero m-hero"
        style={{
          position: "relative",
          overflow: "hidden",
          background: "#1F246C",
          color: "#FFFFFF",
          minHeight: "640px",
          display: "flex",
          flexDirection: "column",
        }}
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
              <linearGradient id="abL" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0" stopColor="#B48DFF"></stop>
                <stop offset="1" stopColor="#5EC0FA"></stop>
              </linearGradient>
              <linearGradient id="abF" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0" stopColor="#8639FA"></stop>
                <stop offset="1" stopColor="#0F8AE5"></stop>
              </linearGradient>
            </defs>
            <circle cx="210" cy="215" r="150" fill="#2E3590"></circle>
            <circle
              className="ia-ring"
              cx="210"
              cy="215"
              r="176"
              stroke="url(#abL)"
              strokeWidth="2"
              strokeDasharray="4 10"
              strokeLinecap="round"
              opacity="0.7"
            ></circle>
            <circle className="ia-tw" style={{ "--d": "0.0s" }} cx="92" cy="110" r="9" fill="#FAE84E"></circle>
            <circle className="ia-tw" style={{ "--d": "0.9s" }} cx="344" cy="118" r="12" stroke="url(#abL)" strokeWidth="3"></circle>
            <circle className="ia-tw" style={{ "--d": "0.5s" }} cx="78" cy="300" r="5" fill="#5EC0FA"></circle>
            <path
              className="ia-tw"
              style={{ "--d": "1.4s" }}
              d="M354 300l6 0M357 297l0 6"
              stroke="#FAE84E"
              strokeWidth="3"
              strokeLinecap="round"
            ></path>
            <rect
              x="82"
              y="104"
              width="250"
              height="196"
              rx="20"
              stroke="url(#abL)"
              strokeWidth="2.5"
              transform="rotate(-6 207 202)"
            ></rect>
            <rect x="106" y="96" width="250" height="210" rx="20" fill="#FFFFFF"></rect>
            <path d="M106 116a20 20 0 0 1 20-20h210a20 20 0 0 1 20 20v18H106z" fill="#E3E7F5"></path>
            <circle cx="128" cy="115" r="5" fill="#8639FA"></circle>
            <circle cx="144" cy="115" r="5" fill="#0F8AE5"></circle>
            <circle cx="160" cy="115" r="5" fill="#FAE84E"></circle>
            <rect className="ia-pop" style={{ "--d": "0.6s" }} x="126" y="152" width="210" height="72" rx="12" fill="url(#abF)"></rect>
            <rect x="140" y="170" width="96" height="10" rx="5" fill="#D5DAE3"></rect>
            <rect x="140" y="188" width="70" height="8" rx="4" fill="#FFFFFF" fillOpacity=".6"></rect>
            <rect x="126" y="242" width="150" height="10" rx="5" fill="#D5DAE3"></rect>
            <rect x="126" y="262" width="110" height="10" rx="5" fill="#D5DAE3"></rect>
            <rect className="ia-pop" style={{ "--d": "0.9s" }} x="126" y="280" width="84" height="12" rx="6" fill="#8639FA"></rect>
            <path
              className="ia-click"
              style={{ "--d": "1.0s" }}
              d="M268 250l0 72 18-16 14 30 14-6-14-30 24-2z"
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
        <div
          className="pj-wrap"
          style={{
            position: "relative",
            zIndex: "2",
            width: "100%",
            maxWidth: "1280px",
            boxSizing: "border-box",
            margin: "0 auto",
            padding: "28px 40px 0",
          }}
        >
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
              {"Web Development"}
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
              color: "#0B6DB8",
              background: "#E3F1FD",
              padding: "8px 16px",
              borderRadius: "999px",
            }}
          >
            {"Web Development"}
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
            {t("Mooi ontworpen.")}
            <br />
            {t("Gebouwd om te")}{" "}
            <Accent from="#B48DFF" to="#5EC0FA">
              <span
                className="grad-text"
                style={{
                  background: "linear-gradient(90deg, #B48DFF 0%, #5EC0FA 100%)",
                  WebkitBackgroundClip: "text",
                  backgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                }}
              >
                {t("verkopen.")}
              </span>
            </Accent>
          </h1>
          <p style={{ margin: "0", maxWidth: "640px", fontSize: "20px", lineHeight: "1.55", color: "#FFFFFF" }}>
            {t(
              "Een website op maat of een webshop in Shopify, helemaal ontworpen voor jouw bedrijf. Mooi op elk scherm, snel en klaar om bezoekers klant te maken.",
            )}
          </p>
          <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "16px 28px" }}>
            <a
              href="https://calendly.com/vrijblijvendgesprek/"
              target="_blank"
              rel="noopener"
              className="glow d2"
              style={{
                background: "linear-gradient(90deg, #8639FA 0%, #0F8AE5 100%)",
                color: "#FFFFFF",
                textDecoration: "none",
                padding: "20px 32px",
                borderRadius: "8px",
                fontWeight: "700",
                fontSize: "19px",
              }}
            >
              {t("Plan je groeigesprek")}
            </a>
            <span style={{ fontSize: "15px", color: "#D5DAE3" }}>
              <strong style={{ color: "#FFFFFF", fontWeight: "700" }}>{t("Vanaf €4.497")}</strong> {t("eenmalig, ex. btw")}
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
            style={{
              flexShrink: "0",
              marginRight: "12px",
              fontSize: "13px",
              fontWeight: "600",
              letterSpacing: "0.06em",
              textTransform: "uppercase",
              color: "#5A6273",
            }}
          >
            {t("Op deze pagina")}
          </span>
          <a href="#uitdagingen" className={`em-jl ${h.jcUitdagingen}`} aria-current={h.jaUitdagingen}>
            {t("Uitdagingen")}
          </a>
          <a href="#oplossing" className={`em-jl ${h.jcOplossing}`} aria-current={h.jaOplossing}>
            {t("Oplossing")}
          </a>
          <a href="#voordelen" className={`em-jl ${h.jcVoordelen}`} aria-current={h.jaVoordelen}>
            {t("Voordelen")}
          </a>
          <a href="#waarom-wij" className={`em-jl ${h.jcWaaromWij}`} aria-current={h.jaWaaromWij}>
            {t("Waarom wij")}
          </a>
          <a href="#aanpak" className={`em-jl ${h.jcAanpak}`} aria-current={h.jaAanpak}>
            {t("Aanpak")}
          </a>
          <a href="#reviews" className={`em-jl ${h.jcReviews}`} aria-current={h.jaReviews}>
            {t("Reviews")}
          </a>
          <a href="#pakketten" className={`em-jl ${h.jcPakketten}`} aria-current={h.jaPakketten}>
            {t("Pakketten")}
          </a>
          <a href="#hosting" className={`em-jl ${h.jcHosting}`} aria-current={h.jaHosting}>
            {t("Hosting")}
          </a>
          <a href="#start" className={`em-jl ${h.jcStart}`} aria-current={h.jaStart}>
            {t("Contact")}
          </a>
        </div>
      </nav>
      <section id="uitdagingen" className="pj-wrap pj-sec" style={{ background: "#F2F8FE", padding: "112px 40px 112px" }}>
        <div style={{ maxWidth: "1280px", margin: "0 auto", display: "flex", flexDirection: "column", gap: "40px" }}>
          <div style={{ display: "flex", flexDirection: "column", gap: "16px", maxWidth: "760px" }}>
            <h2
              style={{
                margin: "0",
                color: "#1F246C",
                fontFamily: "var(--font-display)",
                fontWeight: "700",
                fontSize: "clamp(34px, 4vw, 52px)",
                lineHeight: "1",
                letterSpacing: "-0.025em",
              }}
            >
              {t("Je website kost je")}{" "}
              <Accent from="#8639FA" to="#0F8AE5">
                <span
                  className="grad-text"
                  style={{
                    background: "linear-gradient(90deg, #8639FA 0%, #0F8AE5 100%)",
                    WebkitBackgroundClip: "text",
                    backgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                  }}
                >
                  {t("klanten.")}
                </span>
              </Accent>
            </h2>
            <p style={{ margin: "0", fontSize: "17px", lineHeight: "1.65", color: "#3A4150", maxWidth: "720px" }}>
              {t("Dit klinkt bekend, toch?")}
            </p>
          </div>
          <ul
            className="sv-grid3"
            style={{
              margin: "0",
              padding: "0",
              listStyle: "none",
              display: "grid",
              gridTemplateColumns: "repeat(3, minmax(0, 1fr))",
              gap: "24px",
            }}
          >
            <li
              style={{
                background: "#FFFFFF",
                borderRadius: "20px",
                padding: "32px",
                display: "flex",
                flexDirection: "column",
                gap: "12px",
              }}
            >
              <h3 style={{ margin: "0", fontSize: "21px", fontWeight: "600", lineHeight: "1.3", color: "#1F246C" }}>
                {t("Je site is traag en werkt slecht op mobiel.")}
              </h3>
              <p style={{ margin: "0", fontSize: "16px", lineHeight: "1.65", color: "#3A4150" }}>
                {t("Bezoekers wachten niet. Laadt je site traag of werkt hij lastig op een telefoon, dan klikken ze weg.")}
              </p>
            </li>
            <li
              style={{
                background: "#FFFFFF",
                borderRadius: "20px",
                padding: "32px",
                display: "flex",
                flexDirection: "column",
                gap: "12px",
              }}
            >
              <h3 style={{ margin: "0", fontSize: "21px", fontWeight: "600", lineHeight: "1.3", color: "#1F246C" }}>
                {t("Het ontwerp is niet meer van deze tijd.")}
              </h3>
              <p style={{ margin: "0", fontSize: "16px", lineHeight: "1.65", color: "#3A4150" }}>
                {t("Te veel tekst en een onduidelijke indeling. Je site laat niet zien wat je bedrijf te bieden heeft.")}
              </p>
            </li>
            <li
              style={{
                background: "#FFFFFF",
                borderRadius: "20px",
                padding: "32px",
                display: "flex",
                flexDirection: "column",
                gap: "12px",
              }}
            >
              <h3 style={{ margin: "0", fontSize: "21px", fontWeight: "600", lineHeight: "1.3", color: "#1F246C" }}>
                {t("Je website converteert niet.")}
              </h3>
              <p style={{ margin: "0", fontSize: "16px", lineHeight: "1.65", color: "#3A4150" }}>
                {t("Bezoekers worden geen klanten. Zo kost je site geld, terwijl hij juist geld moet opleveren.")}
              </p>
            </li>
          </ul>
        </div>
      </section>
      <section
        id="oplossing"
        className="pj-wrap pj-sec sv-dark"
        style={{ position: "relative", overflow: "hidden", background: "#1F246C", padding: "112px 40px" }}
      >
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
        <div
          className="sv-grip"
          style={{
            position: "relative",
            maxWidth: "1280px",
            margin: "0 auto",
            display: "grid",
            gridTemplateColumns: "minmax(0, 1fr) minmax(0, 1fr)",
            gap: "56px",
            alignItems: "center",
          }}
        >
          <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
            <h2
              style={{
                margin: "0",
                color: "#FFFFFF",
                fontFamily: "var(--font-display)",
                fontWeight: "700",
                fontSize: "clamp(34px, 4vw, 52px)",
                lineHeight: "1",
                letterSpacing: "-0.025em",
              }}
            >
              {t("Een website die 24/7 voor je")}{" "}
              <Accent from="#B48DFF" to="#5EC0FA">
                <span
                  className="grad-text"
                  style={{
                    background: "linear-gradient(90deg, #B48DFF 0%, #5EC0FA 100%)",
                    WebkitBackgroundClip: "text",
                    backgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                  }}
                >
                  {t("verkoopt.")}
                </span>
              </Accent>
            </h2>
            <p style={{ margin: "0", fontSize: "20px", fontWeight: "600", lineHeight: "1.45", color: "#FFFFFF" }}>
              {t("Van kostenpost naar klantenmaker.")}
            </p>
            <p style={{ margin: "0", fontSize: "17px", lineHeight: "1.65", color: "#C9CFF0" }}>
              {t(
                "Vaak voelt een website als een kostenpost. Voor elke aanpassing schakel je weer een partij in. Of je site past niet meer bij hoe je bedrijf nu werkt. Dat kan makkelijker.",
              )}
            </p>
          </div>
          <ul style={{ margin: "0", padding: "0", listStyle: "none", display: "flex", flexDirection: "column", gap: "28px" }}>
            <li style={{ paddingLeft: "20px", borderLeft: "3px solid #FAE84E", fontSize: "17px", lineHeight: "1.65", color: "#FFFFFF" }}>
              {t("Je past je website zelf eenvoudig aan. Of je kiest voor een betaalbaar onderhoudsabonnement.")}
            </li>
            <li style={{ paddingLeft: "20px", borderLeft: "3px solid #FAE84E", fontSize: "17px", lineHeight: "1.65", color: "#FFFFFF" }}>
              {t("Je site past bij je bedrijf. Vooraf kijken we naar je organisatie, je doelen en of je een marketingteam hebt.")}
            </li>
            <li style={{ paddingLeft: "20px", borderLeft: "3px solid #FAE84E", fontSize: "17px", lineHeight: "1.65", color: "#FFFFFF" }}>
              {t("Je werkt met een partij die meedenkt en open is over de kosten. Zo ben je klaar om te groeien.")}
            </li>
          </ul>
        </div>
      </section>
      <section id="voordelen" className="pj-wrap pj-sec" style={{ background: "#FFFFFF", padding: "112px 40px" }}>
        <div
          className="sv-why"
          style={{
            maxWidth: "1280px",
            margin: "0 auto",
            display: "grid",
            gridTemplateColumns: "minmax(0, 1fr) minmax(0, 1.1fr)",
            gap: "48px",
            alignItems: "center",
          }}
        >
          <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
            <h2
              style={{
                margin: "0",
                color: "#1F246C",
                fontFamily: "var(--font-display)",
                fontWeight: "700",
                fontSize: "clamp(34px, 4vw, 52px)",
                lineHeight: "1",
                letterSpacing: "-0.025em",
              }}
            >
              {t("Je website als je beste")}{" "}
              <Accent from="#8639FA" to="#0F8AE5">
                <span
                  className="grad-text"
                  style={{
                    background: "linear-gradient(90deg, #8639FA 0%, #0F8AE5 100%)",
                    WebkitBackgroundClip: "text",
                    backgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                  }}
                >
                  {t("verkoper.")}
                </span>
              </Accent>
            </h2>
            <p style={{ margin: "0", fontSize: "18px", lineHeight: "1.65", color: "#3A4150", maxWidth: "520px" }}>
              {t("Je website is veel meer dan een visitekaartje. Laat hem werken als een marketingmachine.")}
            </p>
            <a
              href="https://calendly.com/vrijblijvendgesprek/"
              target="_blank"
              rel="noopener"
              className="glow d2"
              style={{
                alignSelf: "flex-start",
                background: "linear-gradient(90deg, #8639FA 0%, #0F8AE5 100%)",
                color: "#FFFFFF",
                textDecoration: "none",
                padding: "20px 32px",
                borderRadius: "8px",
                fontWeight: "700",
                fontSize: "19px",
              }}
            >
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
            <span style={{ fontSize: "13px", fontWeight: "700", letterSpacing: "0.1em", textTransform: "uppercase", color: "#FAE84E" }}>
              {t("Wat het je oplevert")}
            </span>
            <ul
              className="sv-why-list"
              style={{
                margin: "0",
                padding: "0",
                listStyle: "none",
                display: "grid",
                gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
                gap: "16px 28px",
              }}
            >
              <li style={{ display: "flex", gap: "12px", fontSize: "17px", lineHeight: "1.55", color: "#FFFFFF" }}>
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
                <span>
                  {t("Meer leads en dus meer klanten")}
                  <Tip label={ta("Uitleg")} plain>
                    {t("Lead: iemand die interesse toont en zijn gegevens achterlaat, bijvoorbeeld via een formulier of een afspraak.")}
                  </Tip>
                </span>
              </li>
              <li style={{ display: "flex", gap: "12px", fontSize: "17px", lineHeight: "1.55", color: "#FFFFFF" }}>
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
                <span>{t("Je site helpt klanten 24/7")}</span>
              </li>
              <li style={{ display: "flex", gap: "12px", fontSize: "17px", lineHeight: "1.55", color: "#FFFFFF" }}>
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
                <span>{t("Je straalt professionaliteit uit")}</span>
              </li>
              <li style={{ display: "flex", gap: "12px", fontSize: "17px", lineHeight: "1.55", color: "#FFFFFF" }}>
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
                <span>{t("Jij hebt de controle, niet een social platform")}</span>
              </li>
              <li style={{ display: "flex", gap: "12px", fontSize: "17px", lineHeight: "1.55", color: "#FFFFFF" }}>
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
                <span>{t("Hét informatiepunt voor je klanten")}</span>
              </li>
              <li style={{ display: "flex", gap: "12px", fontSize: "17px", lineHeight: "1.55", color: "#FFFFFF" }}>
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
                <span>{t("Een investering, geen kostenpost")}</span>
              </li>
              <li style={{ display: "flex", gap: "12px", fontSize: "17px", lineHeight: "1.55", color: "#FFFFFF" }}>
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
                <span>{t("Klaar voor de toekomst")}</span>
              </li>
            </ul>
          </div>
        </div>
      </section>
      <section id="waarom-wij" className="pj-wrap pj-sec" style={{ background: "#FFFFFF", padding: "112px 40px 112px" }}>
        <div style={{ maxWidth: "1280px", margin: "0 auto", display: "flex", flexDirection: "column", gap: "40px" }}>
          <div style={{ display: "flex", flexDirection: "column", gap: "16px", maxWidth: "760px" }}>
            <h2
              style={{
                margin: "0",
                color: "#1F246C",
                fontFamily: "var(--font-display)",
                fontWeight: "700",
                fontSize: "clamp(34px, 4vw, 52px)",
                lineHeight: "1",
                letterSpacing: "-0.025em",
              }}
            >
              {t("Wat maakt ons")}{" "}
              <Accent from="#8639FA" to="#0F8AE5">
                <span
                  className="grad-text"
                  style={{
                    background: "linear-gradient(90deg, #8639FA 0%, #0F8AE5 100%)",
                    WebkitBackgroundClip: "text",
                    backgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                  }}
                >
                  {t("speciaal?")}
                </span>
              </Accent>
            </h2>
            <p style={{ margin: "0", fontSize: "17px", lineHeight: "1.65", color: "#3A4150", maxWidth: "720px" }}>
              {t("Anderen bieden aan waar ze goed in zijn. Wij adviseren wat het beste bij jou past.")}
            </p>
          </div>
          <ul
            className="bb-diff"
            style={{
              margin: "0",
              padding: "0",
              listStyle: "none",
              display: "grid",
              gridTemplateColumns: "repeat(4, minmax(0, 1fr))",
              gap: "24px",
            }}
          >
            <li
              style={{
                background: "#F2F8FE",
                borderRadius: "20px",
                padding: "32px",
                display: "flex",
                flexDirection: "column",
                gap: "12px",
              }}
            >
              <span
                className="grad-text"
                aria-hidden="true"
                style={{
                  alignSelf: "flex-start",
                  fontFamily: "var(--font-display)",
                  fontWeight: "700",
                  fontSize: "40px",
                  lineHeight: "1",
                  background: "linear-gradient(90deg, #8639FA 0%, #0F8AE5 100%)",
                  WebkitBackgroundClip: "text",
                  backgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                }}
              >
                {t("01")}
              </span>
              <h3 style={{ margin: "0", fontSize: "21px", fontWeight: "600", lineHeight: "1.3", color: "#1F246C" }}>
                {t("We leren je bedrijf eerst kennen")}
              </h3>
              <p style={{ margin: "0", fontSize: "16px", lineHeight: "1.65", color: "#3A4150" }}>
                {t(
                  "We kijken niet alleen naar onze eigen expertise. Eerst verdiepen we ons in je bedrijf en je doelen, daarna adviseren we.",
                )}
              </p>
            </li>
            <li
              style={{
                background: "#F2F8FE",
                borderRadius: "20px",
                padding: "32px",
                display: "flex",
                flexDirection: "column",
                gap: "12px",
              }}
            >
              <span
                className="grad-text"
                aria-hidden="true"
                style={{
                  alignSelf: "flex-start",
                  fontFamily: "var(--font-display)",
                  fontWeight: "700",
                  fontSize: "40px",
                  lineHeight: "1",
                  background: "linear-gradient(90deg, #8639FA 0%, #0F8AE5 100%)",
                  WebkitBackgroundClip: "text",
                  backgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                }}
              >
                {t("02")}
              </span>
              <h3 style={{ margin: "0", fontSize: "21px", fontWeight: "600", lineHeight: "1.3", color: "#1F246C" }}>
                {t("Een site die echt bij je past")}
              </h3>
              <p style={{ margin: "0", fontSize: "16px", lineHeight: "1.65", color: "#3A4150" }}>
                {t("Je website moet een echte aanvulling zijn op je bedrijf. Zo krijg je wat je verwacht, nu en op de lange termijn.")}
              </p>
            </li>
            <li
              style={{
                background: "#F2F8FE",
                borderRadius: "20px",
                padding: "32px",
                display: "flex",
                flexDirection: "column",
                gap: "12px",
              }}
            >
              <span
                className="grad-text"
                aria-hidden="true"
                style={{
                  alignSelf: "flex-start",
                  fontFamily: "var(--font-display)",
                  fontWeight: "700",
                  fontSize: "40px",
                  lineHeight: "1",
                  background: "linear-gradient(90deg, #8639FA 0%, #0F8AE5 100%)",
                  WebkitBackgroundClip: "text",
                  backgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                }}
              >
                {t("03")}
              </span>
              <h3 style={{ margin: "0", fontSize: "21px", fontWeight: "600", lineHeight: "1.3", color: "#1F246C" }}>
                {t("Transparant, zonder trucjes")}
              </h3>
              <p style={{ margin: "0", fontSize: "16px", lineHeight: "1.65", color: "#3A4150" }}>
                {t("Geen verborgen kosten en geen vervelende contracten. Je weet vooraf precies waar je aan toe bent.")}
              </p>
            </li>
            <li
              style={{
                background: "#F2F8FE",
                borderRadius: "20px",
                padding: "32px",
                display: "flex",
                flexDirection: "column",
                gap: "12px",
              }}
            >
              <span
                className="grad-text"
                aria-hidden="true"
                style={{
                  alignSelf: "flex-start",
                  fontFamily: "var(--font-display)",
                  fontWeight: "700",
                  fontSize: "40px",
                  lineHeight: "1",
                  background: "linear-gradient(90deg, #8639FA 0%, #0F8AE5 100%)",
                  WebkitBackgroundClip: "text",
                  backgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                }}
              >
                {t("04")}
              </span>
              <h3 style={{ margin: "0", fontSize: "21px", fontWeight: "600", lineHeight: "1.3", color: "#1F246C" }}>
                {t("Samen verder groeien")}
              </h3>
              <p style={{ margin: "0", fontSize: "16px", lineHeight: "1.65", color: "#3A4150" }}>
                {t("Werkt je site goed? Dan helpen we je verder, bijvoorbeeld met")}{" "}
                <a
                  href={href("DienstSEA")}
                  style={{ color: "#1F246C", fontWeight: "600", textDecoration: "underline", textUnderlineOffset: "3px" }}
                >
                  {t("online adverteren")}
                </a>{" "}
                {t("voor meer bezoekers, leads en omzet.")}
              </p>
            </li>
          </ul>
        </div>
      </section>
      <section id="aanpak" className="pj-wrap pj-sec" style={{ background: "#F2F8FE", padding: "0 40px 112px" }}>
        <div
          className="vc-route"
          style={{
            position: "relative",
            overflow: "hidden",
            boxSizing: "border-box",
            maxWidth: "1280px",
            margin: "0 auto",
            background: "#1F246C",
            borderRadius: "28px",
            padding: "64px",
          }}
        >
          <div
            aria-hidden="true"
            style={{
              position: "absolute",
              inset: "0",
              pointerEvents: "none",
              background: "radial-gradient(50% 70% at 90% 10%, rgba(134, 57, 250, 0.4) 0%, rgba(134, 57, 250, 0) 70%)",
            }}
          ></div>
          <h2
            style={{
              position: "relative",
              margin: "0 0 44px",
              color: "#FFFFFF",
              fontFamily: "var(--font-display)",
              fontWeight: "700",
              fontSize: "clamp(34px, 4vw, 52px)",
              lineHeight: "1",
              letterSpacing: "-0.025em",
            }}
          >
            {t("Onze aanpak in vier")}{" "}
            <Accent from="#B48DFF" to="#5EC0FA">
              <span
                className="grad-text"
                style={{
                  background: "linear-gradient(90deg, #B48DFF 0%, #5EC0FA 100%)",
                  WebkitBackgroundClip: "text",
                  backgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                }}
              >
                {t("stappen.")}
              </span>
            </Accent>
          </h2>
          <p
            style={{
              position: "relative",
              margin: "-28px 0 44px",
              maxWidth: "720px",
              fontSize: "17px",
              lineHeight: "1.65",
              color: "#C9CFF0",
            }}
          >
            {t("Een bewezen aanpak in vier fasen. Elke stap brengt je dichter bij je doelen.")}
          </p>
          <div style={{ position: "relative" }}>
            <div
              className="vc-rt-line"
              aria-hidden="true"
              style={{ position: "absolute", left: "12px", right: "14%", top: "52px", borderTop: "2px dashed rgba(255, 255, 255, 0.35)" }}
            ></div>
            <ol
              className="vc-rt"
              style={{
                position: "relative",
                margin: "0",
                padding: "0",
                listStyle: "none",
                display: "grid",
                gridTemplateColumns: "repeat(4, minmax(0, 1fr))",
                gap: "24px",
              }}
            >
              <li style={{ position: "relative", display: "flex", flexDirection: "column", gap: "12px", alignItems: "flex-start" }}>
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
                <h3
                  style={{
                    margin: "0",
                    color: "#FFFFFF",
                    fontFamily: "var(--font-display)",
                    fontWeight: "700",
                    fontSize: "24px",
                    lineHeight: "1.1",
                    letterSpacing: "-0.01em",
                  }}
                >
                  {t("1. Intakegesprek")}
                </h3>
                <p style={{ margin: "0", maxWidth: "300px", fontSize: "16px", lineHeight: "1.6", color: "#C9CFF0" }}>
                  {t(
                    "We praten over je merk, je wensen en je doelen. Samen bepalen we de structuur, stijl en functies die bij je doelgroep passen.",
                  )}
                </p>
              </li>
              <li style={{ position: "relative", display: "flex", flexDirection: "column", gap: "12px", alignItems: "flex-start" }}>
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
                <h3
                  style={{
                    margin: "0",
                    color: "#FFFFFF",
                    fontFamily: "var(--font-display)",
                    fontWeight: "700",
                    fontSize: "24px",
                    lineHeight: "1.1",
                    letterSpacing: "-0.01em",
                  }}
                >
                  {t("2. Platformkeuze")}
                </h3>
                <p style={{ margin: "0", maxWidth: "300px", fontSize: "16px", lineHeight: "1.6", color: "#C9CFF0" }}>
                  {t(
                    "We adviseren het platform dat bij je past, zoals WordPress, Webflow of Shopify. We letten op gebruiksgemak, groei en ontwerpvrijheid.",
                  )}
                </p>
              </li>
              <li style={{ position: "relative", display: "flex", flexDirection: "column", gap: "12px", alignItems: "flex-start" }}>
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
                <h3
                  style={{
                    margin: "0",
                    color: "#FFFFFF",
                    fontFamily: "var(--font-display)",
                    fontWeight: "700",
                    fontSize: "24px",
                    lineHeight: "1.1",
                    letterSpacing: "-0.01em",
                  }}
                >
                  {t("3. Realisatie")}
                </h3>
                <p style={{ margin: "0", maxWidth: "300px", fontSize: "16px", lineHeight: "1.6", color: "#C9CFF0" }}>
                  {t("We ontwerpen en bouwen je site: een uniek ontwerp, sterke teksten en een duidelijke indeling. Mooi én functioneel.")}
                </p>
              </li>
              <li style={{ position: "relative", display: "flex", flexDirection: "column", gap: "12px", alignItems: "flex-start" }}>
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
                <h3
                  style={{
                    margin: "0",
                    color: "#FFFFFF",
                    fontFamily: "var(--font-display)",
                    fontWeight: "700",
                    fontSize: "24px",
                    lineHeight: "1.1",
                    letterSpacing: "-0.01em",
                  }}
                >
                  {t("4. Oplevering")}
                </h3>
                <p style={{ margin: "0", maxWidth: "300px", fontSize: "16px", lineHeight: "1.6", color: "#C9CFF0" }}>
                  {t("Na een grondige test leveren we je site werkend op. Je krijgt uitleg, zodat je zelf makkelijk aanpassingen doet.")}
                </p>
              </li>
            </ol>
          </div>
        </div>
      </section>
      <Reviews />
      <section
        className="pj-wrap bb-quote"
        style={{
          position: "relative",
          overflow: "hidden",
          background: "linear-gradient(110deg, #8639FA 0%, #5B4BF0 55%, #0F8AE5 100%)",
          padding: "88px 40px",
        }}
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
        <figure
          style={{
            position: "relative",
            margin: "0 auto",
            maxWidth: "1040px",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: "24px",
            textAlign: "center",
          }}
        >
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
            {"“Websites promote you"}{" "}
            <span style={{ position: "relative", display: "inline-block" }}>
              {"24/7"}
              <svg
                aria-hidden="true"
                viewBox="0 0 200 20"
                preserveAspectRatio="none"
                style={{ position: "absolute", left: "0", bottom: "-0.22em", width: "94%", height: "0.26em", overflow: "visible" }}
              >
                <defs>
                  <linearGradient id="wdQuote" x1="0" x2="1" y1="0" y2="0">
                    <stop offset="0" stopColor="#FFFFFF"></stop>
                    <stop offset="1" stopColor="#FAE84E"></stop>
                  </linearGradient>
                </defs>
                <path d="M4 9 C 60 4, 130 3, 196 7" stroke="url(#wdQuote)" strokeWidth="7" fill="none" strokeLinecap="round"></path>
                <path
                  d="M38 16 C 90 12.5, 140 12.5, 182 14.5"
                  stroke="url(#wdQuote)"
                  strokeWidth="3.5"
                  fill="none"
                  strokeLinecap="round"
                  opacity="0.75"
                ></path>
              </svg>
            </span>
            {": No employee will do that.”"}
          </blockquote>
          <figcaption translate="no" style={{ fontSize: "17px", fontWeight: "500", color: "#E6E9F8" }}>
            {"Paul Cookson"}
          </figcaption>
        </figure>
      </section>
      <section id="pakketten" className="pj-wrap pj-sec" style={{ background: "#F2F8FE", padding: "112px 40px 112px" }}>
        <div style={{ maxWidth: "1280px", margin: "0 auto", display: "flex", flexDirection: "column", gap: "40px" }}>
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "16px", textAlign: "center" }}>
            <h2
              style={{
                margin: "0",
                color: "#1F246C",
                fontFamily: "var(--font-display)",
                fontWeight: "700",
                fontSize: "clamp(34px, 4vw, 52px)",
                lineHeight: "1",
                letterSpacing: "-0.025em",
              }}
            >
              {t("Vergelijk de")}{" "}
              <Accent from="#8639FA" to="#0F8AE5">
                <span
                  className="grad-text"
                  style={{
                    background: "linear-gradient(90deg, #8639FA 0%, #0F8AE5 100%)",
                    WebkitBackgroundClip: "text",
                    backgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                  }}
                >
                  {t("pakketten.")}
                </span>
              </Accent>
            </h2>
            {h.wdIsCustom && (
              <>
                <p style={{ margin: "0", fontSize: "17px", lineHeight: "1.6", color: "#3A4150" }}>
                  {t("Een website op maat, voor een vast bedrag, zodat je precies weet waar je aan toe bent.")}
                </p>
              </>
            )}
            {h.wdIsShop && (
              <>
                <p style={{ margin: "0", fontSize: "17px", lineHeight: "1.6", color: "#3A4150" }}>
                  {t("Een webshop in Shopify, voor een vast bedrag, zodat je precies weet waar je aan toe bent.")}
                </p>
              </>
            )}
            <div
              role="group"
              aria-label={ta("Kies het type")}
              style={{
                display: "inline-flex",
                gap: "4px",
                padding: "4px",
                marginTop: "12px",
                borderRadius: "999px",
                background: "#FFFFFF",
                border: "1px solid #E4E6EA",
              }}
            >
              <button
                type="button"
                className="pj-chip"
                onClick={h.wdPickCustom}
                aria-pressed={h.wdCP}
                translate="no"
                style={{
                  font: "inherit",
                  minHeight: "44px",
                  padding: "12px 24px",
                  borderRadius: "999px",
                  border: "none",
                  background: h.wdCBg,
                  color: h.wdCCol,
                  fontSize: "15px",
                  fontWeight: "600",
                  cursor: "pointer",
                  boxShadow: h.wdCSh,
                }}
              >
                {"Custom website"}
              </button>
              <button
                type="button"
                className="pj-chip"
                onClick={h.wdPickShop}
                aria-pressed={h.wdSP}
                translate="no"
                style={{
                  font: "inherit",
                  minHeight: "44px",
                  padding: "12px 24px",
                  borderRadius: "999px",
                  border: "none",
                  background: h.wdSBg,
                  color: h.wdSCol,
                  fontSize: "15px",
                  fontWeight: "600",
                  cursor: "pointer",
                  boxShadow: h.wdSSh,
                }}
              >
                {"Shopify webshop"}
              </button>
            </div>
          </div>
          {h.wdIsCustom && (
            <>
              <div className="tf-scroll" style={{ width: "100%", maxWidth: "1200px", margin: "0 auto", paddingTop: "16px" }}>
                <div
                  className="tf-table tf-combo"
                  data-sel={h.tfmPlan}
                  style={{ background: "transparent", borderRadius: "24px", overflow: "visible" }}
                >
                  <div
                    className="tf-row tf-cardrow"
                    style={{ display: "grid", gridTemplateColumns: "minmax(0, 1.6fr) repeat(3, minmax(0, 1fr))", alignItems: "stretch" }}
                  >
                    <div></div>
                    <div className="tf-pcell" style={{ display: "flex" }}>
                      <div
                        style={{
                          position: "relative",
                          background: "#FFFFFF",
                          color: "#1F246C",
                          borderRadius: "24px 24px 0 0",
                          padding: "40px 24px 28px",
                          height: "100%",
                          width: "100%",
                          boxSizing: "border-box",
                          display: "flex",
                          flexDirection: "column",
                          alignItems: "center",
                          textAlign: "center",
                          gap: "8px",
                        }}
                      >
                        <h3
                          className="tf-pname"
                          translate="no"
                          style={{
                            margin: "0",
                            fontFamily: "var(--font-display)",
                            fontWeight: "700",
                            fontSize: "34px",
                            lineHeight: "1.05",
                            color: "inherit",
                          }}
                        >
                          {"Basic"}
                        </h3>
                        <span style={{ fontSize: "13px", fontWeight: "600", color: "#5A6273", marginTop: "16px" }}>{t("vanaf")}</span>
                        <span
                          className="tf-price"
                          style={{
                            fontFamily: "var(--font-display)",
                            fontWeight: "700",
                            fontSize: "56px",
                            lineHeight: "1",
                            letterSpacing: "-0.02em",
                            marginTop: "4px",
                            color: "inherit",
                          }}
                        >
                          {t("€4.497")}
                        </span>
                        <span className="tf-pm" style={{ fontSize: "14px", fontWeight: "600", color: "#5A6273" }}>
                          {t("eenmalig, ex. btw")}
                        </span>
                        <div style={{ marginTop: "auto", paddingTop: "24px", width: "100%" }}>
                          <a
                            href="https://calendly.com/vrijblijvendgesprek/"
                            target="_blank"
                            rel="noopener"
                            className="k3-out"
                            style={{
                              background: "transparent",
                              color: "#1F246C",
                              border: "1px solid #1F246C",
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
                            }}
                          >
                            {t("Plan je groeigesprek")}
                            <svg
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
                              <path d="M5 12h14M13 6l6 6-6 6"></path>
                            </svg>
                          </a>
                        </div>
                      </div>
                    </div>
                    <div className="tf-pcell" style={{ display: "flex" }}>
                      <div
                        style={{
                          position: "relative",
                          background: "linear-gradient(160deg, #8639FA 0%, #0F8AE5 100%)",
                          color: "#FFFFFF",
                          borderRadius: "24px 24px 0 0",
                          padding: "40px 24px 28px",
                          height: "100%",
                          width: "100%",
                          boxSizing: "border-box",
                          display: "flex",
                          flexDirection: "column",
                          alignItems: "center",
                          textAlign: "center",
                          gap: "8px",
                        }}
                      >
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
                          {t("Meest gekozen")}
                        </span>
                        <h3
                          className="tf-pname"
                          translate="no"
                          style={{
                            margin: "0",
                            fontFamily: "var(--font-display)",
                            fontWeight: "700",
                            fontSize: "34px",
                            lineHeight: "1.05",
                            color: "inherit",
                          }}
                        >
                          {"Standard"}
                        </h3>
                        <span style={{ fontSize: "13px", fontWeight: "600", color: "#E6E9F8", marginTop: "16px" }}>{t("vanaf")}</span>
                        <span
                          className="tf-price"
                          style={{
                            fontFamily: "var(--font-display)",
                            fontWeight: "700",
                            fontSize: "56px",
                            lineHeight: "1",
                            letterSpacing: "-0.02em",
                            marginTop: "4px",
                            color: "inherit",
                          }}
                        >
                          {t("€6.997")}
                        </span>
                        <span className="tf-pm" style={{ fontSize: "14px", fontWeight: "600", color: "#E6E9F8" }}>
                          {t("eenmalig, ex. btw")}
                        </span>
                        <div style={{ marginTop: "auto", paddingTop: "24px", width: "100%" }}>
                          <a
                            href="https://calendly.com/vrijblijvendgesprek/"
                            target="_blank"
                            rel="noopener"
                            className="tf-k4"
                            style={{
                              background: "#FFFFFF",
                              color: "#1F246C",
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
                            }}
                          >
                            {t("Plan je groeigesprek")}
                            <svg
                              className="tf-k4a"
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
                              <path d="M5 12h14M13 6l6 6-6 6"></path>
                            </svg>
                          </a>
                        </div>
                      </div>
                    </div>
                    <div className="tf-pcell" style={{ display: "flex" }}>
                      <div
                        style={{
                          position: "relative",
                          background: "#FFFFFF",
                          color: "#1F246C",
                          borderRadius: "24px 24px 0 0",
                          padding: "40px 24px 28px",
                          height: "100%",
                          width: "100%",
                          boxSizing: "border-box",
                          display: "flex",
                          flexDirection: "column",
                          alignItems: "center",
                          textAlign: "center",
                          gap: "8px",
                        }}
                      >
                        <h3
                          className="tf-pname"
                          translate="no"
                          style={{
                            margin: "0",
                            fontFamily: "var(--font-display)",
                            fontWeight: "700",
                            fontSize: "34px",
                            lineHeight: "1.05",
                            color: "inherit",
                          }}
                        >
                          {"Premium"}
                        </h3>
                        <span style={{ fontSize: "13px", fontWeight: "600", color: "#5A6273", marginTop: "16px" }}>{t("vanaf")}</span>
                        <span
                          className="tf-price"
                          style={{
                            fontFamily: "var(--font-display)",
                            fontWeight: "700",
                            fontSize: "56px",
                            lineHeight: "1",
                            letterSpacing: "-0.02em",
                            marginTop: "4px",
                            color: "inherit",
                          }}
                        >
                          {t("€9.997")}
                        </span>
                        <span className="tf-pm" style={{ fontSize: "14px", fontWeight: "600", color: "#5A6273" }}>
                          {t("eenmalig, ex. btw")}
                        </span>
                        <div style={{ marginTop: "auto", paddingTop: "24px", width: "100%" }}>
                          <a
                            href="https://calendly.com/vrijblijvendgesprek/"
                            target="_blank"
                            rel="noopener"
                            className="k3-out"
                            style={{
                              background: "transparent",
                              color: "#1F246C",
                              border: "1px solid #1F246C",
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
                            }}
                          >
                            {t("Plan je groeigesprek")}
                            <svg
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
                              <path d="M5 12h14M13 6l6 6-6 6"></path>
                            </svg>
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div
                    className="tf-row"
                    style={{
                      display: "grid",
                      gridTemplateColumns: "minmax(0, 1.6fr) repeat(3, minmax(0, 1fr))",
                      borderTop: "1px solid #E4E6EA",
                    }}
                  >
                    <div style={{ padding: "20px 24px", display: "flex", alignItems: "center" }}>
                      <strong style={{ fontSize: "15px", color: "#1F246C" }}>{t("Ontwerp op maat")}</strong>
                    </div>
                    <div
                      className="tf-cell"
                      data-plan="0"
                      style={{
                        borderLeft: "1px solid #E4E6EA",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        textAlign: "center",
                        padding: "20px 12px",
                        fontSize: "14px",
                        fontWeight: "600",
                        color: "#1F246C",
                      }}
                    >
                      <span
                        aria-hidden="true"
                        style={{
                          width: "36px",
                          height: "36px",
                          borderRadius: "50%",
                          background: "#EFE8FD",
                          color: "#8639FA",
                          display: "inline-flex",
                          alignItems: "center",
                          justifyContent: "center",
                        }}
                      >
                        <svg
                          width="16"
                          height="16"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2.6"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <path d="M5 12.5l4.5 4.5L19 7.5"></path>
                        </svg>
                      </span>
                      <span
                        className="sr-only"
                        style={{ position: "absolute", width: "1px", height: "1px", overflow: "hidden", clip: "rect(0 0 0 0)" }}
                      >
                        {t("Inbegrepen")}
                      </span>
                    </div>
                    <div
                      className="tf-cell"
                      data-plan="1"
                      style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        textAlign: "center",
                        padding: "20px 12px",
                        fontSize: "14px",
                        fontWeight: "600",
                        color: "#1F246C",
                        background: "#F6F2FF",
                      }}
                    >
                      <span
                        aria-hidden="true"
                        style={{
                          width: "36px",
                          height: "36px",
                          borderRadius: "50%",
                          background: "#EFE8FD",
                          color: "#8639FA",
                          display: "inline-flex",
                          alignItems: "center",
                          justifyContent: "center",
                        }}
                      >
                        <svg
                          width="16"
                          height="16"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2.6"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <path d="M5 12.5l4.5 4.5L19 7.5"></path>
                        </svg>
                      </span>
                      <span
                        className="sr-only"
                        style={{ position: "absolute", width: "1px", height: "1px", overflow: "hidden", clip: "rect(0 0 0 0)" }}
                      >
                        {t("Inbegrepen")}
                      </span>
                    </div>
                    <div
                      className="tf-cell"
                      data-plan="2"
                      style={{
                        borderLeft: "1px solid #E4E6EA",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        textAlign: "center",
                        padding: "20px 12px",
                        fontSize: "14px",
                        fontWeight: "600",
                        color: "#1F246C",
                      }}
                    >
                      <span
                        aria-hidden="true"
                        style={{
                          width: "36px",
                          height: "36px",
                          borderRadius: "50%",
                          background: "#EFE8FD",
                          color: "#8639FA",
                          display: "inline-flex",
                          alignItems: "center",
                          justifyContent: "center",
                        }}
                      >
                        <svg
                          width="16"
                          height="16"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2.6"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <path d="M5 12.5l4.5 4.5L19 7.5"></path>
                        </svg>
                      </span>
                      <span
                        className="sr-only"
                        style={{ position: "absolute", width: "1px", height: "1px", overflow: "hidden", clip: "rect(0 0 0 0)" }}
                      >
                        {t("Inbegrepen")}
                      </span>
                    </div>
                  </div>
                  <div
                    className="tf-row"
                    style={{
                      display: "grid",
                      gridTemplateColumns: "minmax(0, 1.6fr) repeat(3, minmax(0, 1fr))",
                      borderTop: "1px solid #E4E6EA",
                    }}
                  >
                    <div style={{ padding: "20px 24px", display: "flex", alignItems: "center" }}>
                      <strong style={{ fontSize: "15px", color: "#1F246C" }}>{t("Pagina's")}</strong>
                    </div>
                    <div
                      className="tf-cell"
                      data-plan="0"
                      style={{
                        borderLeft: "1px solid #E4E6EA",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        textAlign: "center",
                        padding: "20px 12px",
                        fontSize: "14px",
                        fontWeight: "600",
                        color: "#1F246C",
                      }}
                    >
                      {t("Tot 5")}
                    </div>
                    <div
                      className="tf-cell"
                      data-plan="1"
                      style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        textAlign: "center",
                        padding: "20px 12px",
                        fontSize: "14px",
                        fontWeight: "600",
                        color: "#1F246C",
                        background: "#F6F2FF",
                      }}
                    >
                      {t("Tot 15")}
                    </div>
                    <div
                      className="tf-cell"
                      data-plan="2"
                      style={{
                        borderLeft: "1px solid #E4E6EA",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        textAlign: "center",
                        padding: "20px 12px",
                        fontSize: "14px",
                        fontWeight: "600",
                        color: "#1F246C",
                      }}
                    >
                      {t("Tot 25")}
                    </div>
                  </div>
                  <div
                    className="tf-row"
                    style={{
                      display: "grid",
                      gridTemplateColumns: "minmax(0, 1.6fr) repeat(3, minmax(0, 1fr))",
                      borderTop: "1px solid #E4E6EA",
                    }}
                  >
                    <div style={{ padding: "20px 24px", display: "flex", alignItems: "center" }}>
                      <strong style={{ fontSize: "15px", color: "#1F246C" }}>
                        {t("SSL-certificaat")}
                        <Tip label={ta("Uitleg")}>{t("Zorgt voor een beveiligde verbinding: het slotje in de browser.")}</Tip>
                      </strong>
                    </div>
                    <div
                      className="tf-cell"
                      data-plan="0"
                      style={{
                        borderLeft: "1px solid #E4E6EA",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        textAlign: "center",
                        padding: "20px 12px",
                        fontSize: "14px",
                        fontWeight: "600",
                        color: "#1F246C",
                      }}
                    >
                      <span
                        aria-hidden="true"
                        style={{
                          width: "36px",
                          height: "36px",
                          borderRadius: "50%",
                          background: "#EFE8FD",
                          color: "#8639FA",
                          display: "inline-flex",
                          alignItems: "center",
                          justifyContent: "center",
                        }}
                      >
                        <svg
                          width="16"
                          height="16"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2.6"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <path d="M5 12.5l4.5 4.5L19 7.5"></path>
                        </svg>
                      </span>
                      <span
                        className="sr-only"
                        style={{ position: "absolute", width: "1px", height: "1px", overflow: "hidden", clip: "rect(0 0 0 0)" }}
                      >
                        {t("Inbegrepen")}
                      </span>
                    </div>
                    <div
                      className="tf-cell"
                      data-plan="1"
                      style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        textAlign: "center",
                        padding: "20px 12px",
                        fontSize: "14px",
                        fontWeight: "600",
                        color: "#1F246C",
                        background: "#F6F2FF",
                      }}
                    >
                      <span
                        aria-hidden="true"
                        style={{
                          width: "36px",
                          height: "36px",
                          borderRadius: "50%",
                          background: "#EFE8FD",
                          color: "#8639FA",
                          display: "inline-flex",
                          alignItems: "center",
                          justifyContent: "center",
                        }}
                      >
                        <svg
                          width="16"
                          height="16"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2.6"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <path d="M5 12.5l4.5 4.5L19 7.5"></path>
                        </svg>
                      </span>
                      <span
                        className="sr-only"
                        style={{ position: "absolute", width: "1px", height: "1px", overflow: "hidden", clip: "rect(0 0 0 0)" }}
                      >
                        {t("Inbegrepen")}
                      </span>
                    </div>
                    <div
                      className="tf-cell"
                      data-plan="2"
                      style={{
                        borderLeft: "1px solid #E4E6EA",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        textAlign: "center",
                        padding: "20px 12px",
                        fontSize: "14px",
                        fontWeight: "600",
                        color: "#1F246C",
                      }}
                    >
                      <span
                        aria-hidden="true"
                        style={{
                          width: "36px",
                          height: "36px",
                          borderRadius: "50%",
                          background: "#EFE8FD",
                          color: "#8639FA",
                          display: "inline-flex",
                          alignItems: "center",
                          justifyContent: "center",
                        }}
                      >
                        <svg
                          width="16"
                          height="16"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2.6"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <path d="M5 12.5l4.5 4.5L19 7.5"></path>
                        </svg>
                      </span>
                      <span
                        className="sr-only"
                        style={{ position: "absolute", width: "1px", height: "1px", overflow: "hidden", clip: "rect(0 0 0 0)" }}
                      >
                        {t("Inbegrepen")}
                      </span>
                    </div>
                  </div>
                  <div
                    className="tf-row"
                    style={{
                      display: "grid",
                      gridTemplateColumns: "minmax(0, 1.6fr) repeat(3, minmax(0, 1fr))",
                      borderTop: "1px solid #E4E6EA",
                    }}
                  >
                    <div style={{ padding: "20px 24px", display: "flex", alignItems: "center" }}>
                      <strong style={{ fontSize: "15px", color: "#1F246C" }}>
                        {t("Betaal- en verzendmethodes instellen")}
                        <Tip label={ta("Uitleg")}>
                          {t("Mollie en Stripe zijn betaalproviders: daarmee betalen klanten veilig met iDEAL, creditcard en meer.")}
                        </Tip>
                      </strong>
                    </div>
                    <div
                      className="tf-cell"
                      data-plan="0"
                      style={{
                        borderLeft: "1px solid #E4E6EA",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        textAlign: "center",
                        padding: "20px 12px",
                        fontSize: "14px",
                        fontWeight: "600",
                        color: "#1F246C",
                      }}
                    >
                      {t("Mollie of Stripe")}
                    </div>
                    <div
                      className="tf-cell"
                      data-plan="1"
                      style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        textAlign: "center",
                        padding: "20px 12px",
                        fontSize: "14px",
                        fontWeight: "600",
                        color: "#1F246C",
                        background: "#F6F2FF",
                      }}
                    >
                      {t("Mollie of Stripe")}
                    </div>
                    <div
                      className="tf-cell"
                      data-plan="2"
                      style={{
                        borderLeft: "1px solid #E4E6EA",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        textAlign: "center",
                        padding: "20px 12px",
                        fontSize: "14px",
                        fontWeight: "600",
                        color: "#1F246C",
                      }}
                    >
                      {t("Mollie of Stripe")}
                    </div>
                  </div>
                  <div
                    className="tf-row"
                    style={{
                      display: "grid",
                      gridTemplateColumns: "minmax(0, 1.6fr) repeat(3, minmax(0, 1fr))",
                      borderTop: "1px solid #E4E6EA",
                    }}
                  >
                    <div style={{ padding: "20px 24px", display: "flex", alignItems: "center" }}>
                      <strong style={{ fontSize: "15px", color: "#1F246C" }}>
                        {t("Basis-SEO")}
                        <Tip label={ta("Uitleg")}>
                          {t("SEO: zorgen dat Google je pagina's goed begrijpt en vindt. Performance: je site laadt snel.")}
                        </Tip>{" "}
                        {t("en performance-optimalisatie")}
                      </strong>
                    </div>
                    <div
                      className="tf-cell"
                      data-plan="0"
                      style={{
                        borderLeft: "1px solid #E4E6EA",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        textAlign: "center",
                        padding: "20px 12px",
                        fontSize: "14px",
                        fontWeight: "600",
                        color: "#1F246C",
                      }}
                    >
                      <span
                        aria-hidden="true"
                        style={{
                          width: "36px",
                          height: "36px",
                          borderRadius: "50%",
                          background: "#EFE8FD",
                          color: "#8639FA",
                          display: "inline-flex",
                          alignItems: "center",
                          justifyContent: "center",
                        }}
                      >
                        <svg
                          width="16"
                          height="16"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2.6"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <path d="M5 12.5l4.5 4.5L19 7.5"></path>
                        </svg>
                      </span>
                      <span
                        className="sr-only"
                        style={{ position: "absolute", width: "1px", height: "1px", overflow: "hidden", clip: "rect(0 0 0 0)" }}
                      >
                        {t("Inbegrepen")}
                      </span>
                    </div>
                    <div
                      className="tf-cell"
                      data-plan="1"
                      style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        textAlign: "center",
                        padding: "20px 12px",
                        fontSize: "14px",
                        fontWeight: "600",
                        color: "#1F246C",
                        background: "#F6F2FF",
                      }}
                    >
                      <span
                        aria-hidden="true"
                        style={{
                          width: "36px",
                          height: "36px",
                          borderRadius: "50%",
                          background: "#EFE8FD",
                          color: "#8639FA",
                          display: "inline-flex",
                          alignItems: "center",
                          justifyContent: "center",
                        }}
                      >
                        <svg
                          width="16"
                          height="16"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2.6"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <path d="M5 12.5l4.5 4.5L19 7.5"></path>
                        </svg>
                      </span>
                      <span
                        className="sr-only"
                        style={{ position: "absolute", width: "1px", height: "1px", overflow: "hidden", clip: "rect(0 0 0 0)" }}
                      >
                        {t("Inbegrepen")}
                      </span>
                    </div>
                    <div
                      className="tf-cell"
                      data-plan="2"
                      style={{
                        borderLeft: "1px solid #E4E6EA",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        textAlign: "center",
                        padding: "20px 12px",
                        fontSize: "14px",
                        fontWeight: "600",
                        color: "#1F246C",
                      }}
                    >
                      <span
                        aria-hidden="true"
                        style={{
                          width: "36px",
                          height: "36px",
                          borderRadius: "50%",
                          background: "#EFE8FD",
                          color: "#8639FA",
                          display: "inline-flex",
                          alignItems: "center",
                          justifyContent: "center",
                        }}
                      >
                        <svg
                          width="16"
                          height="16"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2.6"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <path d="M5 12.5l4.5 4.5L19 7.5"></path>
                        </svg>
                      </span>
                      <span
                        className="sr-only"
                        style={{ position: "absolute", width: "1px", height: "1px", overflow: "hidden", clip: "rect(0 0 0 0)" }}
                      >
                        {t("Inbegrepen")}
                      </span>
                    </div>
                  </div>
                  <div
                    className="tf-row"
                    style={{
                      display: "grid",
                      gridTemplateColumns: "minmax(0, 1.6fr) repeat(3, minmax(0, 1fr))",
                      borderTop: "1px solid #E4E6EA",
                    }}
                  >
                    <div style={{ padding: "20px 24px", display: "flex", alignItems: "center" }}>
                      <strong style={{ fontSize: "15px", color: "#1F246C" }}>
                        {t("Mobile first")}
                        <Tip label={ta("Uitleg")}>
                          {t("We ontwerpen eerst voor de telefoon, omdat de meeste bezoekers daar binnenkomen.")}
                        </Tip>
                      </strong>
                    </div>
                    <div
                      className="tf-cell"
                      data-plan="0"
                      style={{
                        borderLeft: "1px solid #E4E6EA",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        textAlign: "center",
                        padding: "20px 12px",
                        fontSize: "14px",
                        fontWeight: "600",
                        color: "#1F246C",
                      }}
                    >
                      <span
                        aria-hidden="true"
                        style={{
                          width: "36px",
                          height: "36px",
                          borderRadius: "50%",
                          background: "#EFE8FD",
                          color: "#8639FA",
                          display: "inline-flex",
                          alignItems: "center",
                          justifyContent: "center",
                        }}
                      >
                        <svg
                          width="16"
                          height="16"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2.6"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <path d="M5 12.5l4.5 4.5L19 7.5"></path>
                        </svg>
                      </span>
                      <span
                        className="sr-only"
                        style={{ position: "absolute", width: "1px", height: "1px", overflow: "hidden", clip: "rect(0 0 0 0)" }}
                      >
                        {t("Inbegrepen")}
                      </span>
                    </div>
                    <div
                      className="tf-cell"
                      data-plan="1"
                      style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        textAlign: "center",
                        padding: "20px 12px",
                        fontSize: "14px",
                        fontWeight: "600",
                        color: "#1F246C",
                        background: "#F6F2FF",
                      }}
                    >
                      <span
                        aria-hidden="true"
                        style={{
                          width: "36px",
                          height: "36px",
                          borderRadius: "50%",
                          background: "#EFE8FD",
                          color: "#8639FA",
                          display: "inline-flex",
                          alignItems: "center",
                          justifyContent: "center",
                        }}
                      >
                        <svg
                          width="16"
                          height="16"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2.6"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <path d="M5 12.5l4.5 4.5L19 7.5"></path>
                        </svg>
                      </span>
                      <span
                        className="sr-only"
                        style={{ position: "absolute", width: "1px", height: "1px", overflow: "hidden", clip: "rect(0 0 0 0)" }}
                      >
                        {t("Inbegrepen")}
                      </span>
                    </div>
                    <div
                      className="tf-cell"
                      data-plan="2"
                      style={{
                        borderLeft: "1px solid #E4E6EA",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        textAlign: "center",
                        padding: "20px 12px",
                        fontSize: "14px",
                        fontWeight: "600",
                        color: "#1F246C",
                      }}
                    >
                      <span
                        aria-hidden="true"
                        style={{
                          width: "36px",
                          height: "36px",
                          borderRadius: "50%",
                          background: "#EFE8FD",
                          color: "#8639FA",
                          display: "inline-flex",
                          alignItems: "center",
                          justifyContent: "center",
                        }}
                      >
                        <svg
                          width="16"
                          height="16"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2.6"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <path d="M5 12.5l4.5 4.5L19 7.5"></path>
                        </svg>
                      </span>
                      <span
                        className="sr-only"
                        style={{ position: "absolute", width: "1px", height: "1px", overflow: "hidden", clip: "rect(0 0 0 0)" }}
                      >
                        {t("Inbegrepen")}
                      </span>
                    </div>
                  </div>
                  <div
                    className="tf-row"
                    style={{
                      display: "grid",
                      gridTemplateColumns: "minmax(0, 1.6fr) repeat(3, minmax(0, 1fr))",
                      borderTop: "1px solid #E4E6EA",
                    }}
                  >
                    <div style={{ padding: "20px 24px", display: "flex", alignItems: "center" }}>
                      <strong style={{ fontSize: "15px", color: "#1F246C" }}>
                        {t("Responsive")}
                        <Tip label={ta("Uitleg")}>{t("Je site past zich automatisch aan elk scherm aan: telefoon, tablet en laptop.")}</Tip>
                      </strong>
                    </div>
                    <div
                      className="tf-cell"
                      data-plan="0"
                      style={{
                        borderLeft: "1px solid #E4E6EA",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        textAlign: "center",
                        padding: "20px 12px",
                        fontSize: "14px",
                        fontWeight: "600",
                        color: "#1F246C",
                      }}
                    >
                      <span
                        aria-hidden="true"
                        style={{
                          width: "36px",
                          height: "36px",
                          borderRadius: "50%",
                          background: "#EFE8FD",
                          color: "#8639FA",
                          display: "inline-flex",
                          alignItems: "center",
                          justifyContent: "center",
                        }}
                      >
                        <svg
                          width="16"
                          height="16"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2.6"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <path d="M5 12.5l4.5 4.5L19 7.5"></path>
                        </svg>
                      </span>
                      <span
                        className="sr-only"
                        style={{ position: "absolute", width: "1px", height: "1px", overflow: "hidden", clip: "rect(0 0 0 0)" }}
                      >
                        {t("Inbegrepen")}
                      </span>
                    </div>
                    <div
                      className="tf-cell"
                      data-plan="1"
                      style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        textAlign: "center",
                        padding: "20px 12px",
                        fontSize: "14px",
                        fontWeight: "600",
                        color: "#1F246C",
                        background: "#F6F2FF",
                      }}
                    >
                      <span
                        aria-hidden="true"
                        style={{
                          width: "36px",
                          height: "36px",
                          borderRadius: "50%",
                          background: "#EFE8FD",
                          color: "#8639FA",
                          display: "inline-flex",
                          alignItems: "center",
                          justifyContent: "center",
                        }}
                      >
                        <svg
                          width="16"
                          height="16"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2.6"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <path d="M5 12.5l4.5 4.5L19 7.5"></path>
                        </svg>
                      </span>
                      <span
                        className="sr-only"
                        style={{ position: "absolute", width: "1px", height: "1px", overflow: "hidden", clip: "rect(0 0 0 0)" }}
                      >
                        {t("Inbegrepen")}
                      </span>
                    </div>
                    <div
                      className="tf-cell"
                      data-plan="2"
                      style={{
                        borderLeft: "1px solid #E4E6EA",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        textAlign: "center",
                        padding: "20px 12px",
                        fontSize: "14px",
                        fontWeight: "600",
                        color: "#1F246C",
                      }}
                    >
                      <span
                        aria-hidden="true"
                        style={{
                          width: "36px",
                          height: "36px",
                          borderRadius: "50%",
                          background: "#EFE8FD",
                          color: "#8639FA",
                          display: "inline-flex",
                          alignItems: "center",
                          justifyContent: "center",
                        }}
                      >
                        <svg
                          width="16"
                          height="16"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2.6"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <path d="M5 12.5l4.5 4.5L19 7.5"></path>
                        </svg>
                      </span>
                      <span
                        className="sr-only"
                        style={{ position: "absolute", width: "1px", height: "1px", overflow: "hidden", clip: "rect(0 0 0 0)" }}
                      >
                        {t("Inbegrepen")}
                      </span>
                    </div>
                  </div>
                  <div
                    className="tf-row"
                    style={{
                      display: "grid",
                      gridTemplateColumns: "minmax(0, 1.6fr) repeat(3, minmax(0, 1fr))",
                      borderTop: "1px solid #E4E6EA",
                    }}
                  >
                    <div style={{ padding: "20px 24px", display: "flex", alignItems: "center" }}>
                      <strong style={{ fontSize: "15px", color: "#1F246C" }}>
                        {t("E-mailmarketingintegratie")}
                        <Tip label={ta("Uitleg")}>
                          {t("Je site koppelen aan je e-mailprogramma, zodat inschrijvingen en klanten er automatisch in komen.")}
                        </Tip>
                      </strong>
                    </div>
                    <div
                      className="tf-cell"
                      data-plan="0"
                      style={{
                        borderLeft: "1px solid #E4E6EA",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        textAlign: "center",
                        padding: "20px 12px",
                        fontSize: "14px",
                        fontWeight: "600",
                        color: "#1F246C",
                      }}
                    >
                      <span aria-hidden="true" style={{ color: "#B8BFCC" }}>
                        {t("–")}
                      </span>
                      <span
                        className="sr-only"
                        style={{ position: "absolute", width: "1px", height: "1px", overflow: "hidden", clip: "rect(0 0 0 0)" }}
                      >
                        {t("Niet inbegrepen")}
                      </span>
                    </div>
                    <div
                      className="tf-cell"
                      data-plan="1"
                      style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        textAlign: "center",
                        padding: "20px 12px",
                        fontSize: "14px",
                        fontWeight: "600",
                        color: "#1F246C",
                        background: "#F6F2FF",
                      }}
                    >
                      {t("Klaviyo of ActiveCampaign (basis)")}
                    </div>
                    <div
                      className="tf-cell"
                      data-plan="2"
                      style={{
                        borderLeft: "1px solid #E4E6EA",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        textAlign: "center",
                        padding: "20px 12px",
                        fontSize: "14px",
                        fontWeight: "600",
                        color: "#1F246C",
                      }}
                    >
                      {t("Klaviyo of ActiveCampaign (basis)")}
                    </div>
                  </div>
                  <div
                    className="tf-row"
                    style={{
                      display: "grid",
                      gridTemplateColumns: "minmax(0, 1.6fr) repeat(3, minmax(0, 1fr))",
                      borderTop: "1px solid #E4E6EA",
                    }}
                  >
                    <div style={{ padding: "20px 24px", display: "flex", alignItems: "center" }}>
                      <strong style={{ fontSize: "15px", color: "#1F246C" }}>{t("Geschreven content")}</strong>
                    </div>
                    <div
                      className="tf-cell"
                      data-plan="0"
                      style={{
                        borderLeft: "1px solid #E4E6EA",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        textAlign: "center",
                        padding: "20px 12px",
                        fontSize: "14px",
                        fontWeight: "600",
                        color: "#1F246C",
                      }}
                    >
                      {t("Door AI geschreven, op basis van jouw input")}
                    </div>
                    <div
                      className="tf-cell"
                      data-plan="1"
                      style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        textAlign: "center",
                        padding: "20px 12px",
                        fontSize: "14px",
                        fontWeight: "600",
                        color: "#1F246C",
                        background: "#F6F2FF",
                      }}
                    >
                      {t("Door AI geschreven, op basis van jouw input")}
                    </div>
                    <div
                      className="tf-cell"
                      data-plan="2"
                      style={{
                        borderLeft: "1px solid #E4E6EA",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        textAlign: "center",
                        padding: "20px 12px",
                        fontSize: "14px",
                        fontWeight: "600",
                        color: "#1F246C",
                      }}
                    >
                      {t("Door AI geschreven, op basis van jouw input")}
                    </div>
                  </div>
                  <div
                    className="tf-row"
                    style={{
                      display: "grid",
                      gridTemplateColumns: "minmax(0, 1.6fr) repeat(3, minmax(0, 1fr))",
                      borderTop: "1px solid #E4E6EA",
                    }}
                  >
                    <div style={{ padding: "20px 24px", display: "flex", alignItems: "center" }}>
                      <strong style={{ fontSize: "15px", color: "#1F246C" }}>{t("Algemene voorwaarden")}</strong>
                    </div>
                    <div
                      className="tf-cell"
                      data-plan="0"
                      style={{
                        borderLeft: "1px solid #E4E6EA",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        textAlign: "center",
                        padding: "20px 12px",
                        fontSize: "14px",
                        fontWeight: "600",
                        color: "#1F246C",
                      }}
                    >
                      {t("Klant levert aan")}
                    </div>
                    <div
                      className="tf-cell"
                      data-plan="1"
                      style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        textAlign: "center",
                        padding: "20px 12px",
                        fontSize: "14px",
                        fontWeight: "600",
                        color: "#1F246C",
                        background: "#F6F2FF",
                      }}
                    >
                      {t("Klant levert aan")}
                    </div>
                    <div
                      className="tf-cell"
                      data-plan="2"
                      style={{
                        borderLeft: "1px solid #E4E6EA",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        textAlign: "center",
                        padding: "20px 12px",
                        fontSize: "14px",
                        fontWeight: "600",
                        color: "#1F246C",
                      }}
                    >
                      {t("Maatwerk door onze jurist")}
                    </div>
                  </div>
                  <div
                    className="tf-row"
                    style={{
                      display: "grid",
                      gridTemplateColumns: "minmax(0, 1.6fr) repeat(3, minmax(0, 1fr))",
                      borderTop: "1px solid #E4E6EA",
                    }}
                  >
                    <div style={{ padding: "20px 24px", display: "flex", alignItems: "center" }}>
                      <strong style={{ fontSize: "15px", color: "#1F246C" }}>{t("Privacybeleid")}</strong>
                    </div>
                    <div
                      className="tf-cell"
                      data-plan="0"
                      style={{
                        borderLeft: "1px solid #E4E6EA",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        textAlign: "center",
                        padding: "20px 12px",
                        fontSize: "14px",
                        fontWeight: "600",
                        color: "#1F246C",
                      }}
                    >
                      {t("Klant levert aan")}
                    </div>
                    <div
                      className="tf-cell"
                      data-plan="1"
                      style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        textAlign: "center",
                        padding: "20px 12px",
                        fontSize: "14px",
                        fontWeight: "600",
                        color: "#1F246C",
                        background: "#F6F2FF",
                      }}
                    >
                      {t("Klant levert aan")}
                    </div>
                    <div
                      className="tf-cell"
                      data-plan="2"
                      style={{
                        borderLeft: "1px solid #E4E6EA",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        textAlign: "center",
                        padding: "20px 12px",
                        fontSize: "14px",
                        fontWeight: "600",
                        color: "#1F246C",
                      }}
                    >
                      {t("Maatwerk door onze jurist")}
                    </div>
                  </div>
                  <div
                    className="tf-row"
                    style={{
                      display: "grid",
                      gridTemplateColumns: "minmax(0, 1.6fr) repeat(3, minmax(0, 1fr))",
                      borderTop: "1px solid #E4E6EA",
                    }}
                  >
                    <div style={{ padding: "20px 24px", display: "flex", alignItems: "center" }}>
                      <strong style={{ fontSize: "15px", color: "#1F246C" }}>{t("Retour- en garantiebeleid")}</strong>
                    </div>
                    <div
                      className="tf-cell"
                      data-plan="0"
                      style={{
                        borderLeft: "1px solid #E4E6EA",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        textAlign: "center",
                        padding: "20px 12px",
                        fontSize: "14px",
                        fontWeight: "600",
                        color: "#1F246C",
                      }}
                    >
                      {t("Klant levert aan")}
                    </div>
                    <div
                      className="tf-cell"
                      data-plan="1"
                      style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        textAlign: "center",
                        padding: "20px 12px",
                        fontSize: "14px",
                        fontWeight: "600",
                        color: "#1F246C",
                        background: "#F6F2FF",
                      }}
                    >
                      {t("Klant levert aan")}
                    </div>
                    <div
                      className="tf-cell"
                      data-plan="2"
                      style={{
                        borderLeft: "1px solid #E4E6EA",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        textAlign: "center",
                        padding: "20px 12px",
                        fontSize: "14px",
                        fontWeight: "600",
                        color: "#1F246C",
                      }}
                    >
                      {t("Maatwerk door onze jurist")}
                    </div>
                  </div>
                  <div
                    className="tf-row"
                    style={{
                      display: "grid",
                      gridTemplateColumns: "minmax(0, 1.6fr) repeat(3, minmax(0, 1fr))",
                      borderTop: "1px solid #E4E6EA",
                    }}
                  >
                    <div style={{ padding: "20px 24px", display: "flex", alignItems: "center" }}>
                      <strong style={{ fontSize: "15px", color: "#1F246C" }}>{t("Social-media-accounts")}</strong>
                    </div>
                    <div
                      className="tf-cell"
                      data-plan="0"
                      style={{
                        borderLeft: "1px solid #E4E6EA",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        textAlign: "center",
                        padding: "20px 12px",
                        fontSize: "14px",
                        fontWeight: "600",
                        color: "#1F246C",
                      }}
                    >
                      {t("Klant levert aan")}
                    </div>
                    <div
                      className="tf-cell"
                      data-plan="1"
                      style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        textAlign: "center",
                        padding: "20px 12px",
                        fontSize: "14px",
                        fontWeight: "600",
                        color: "#1F246C",
                        background: "#F6F2FF",
                      }}
                    >
                      {t("Klant levert aan")}
                    </div>
                    <div
                      className="tf-cell"
                      data-plan="2"
                      style={{
                        borderLeft: "1px solid #E4E6EA",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        textAlign: "center",
                        padding: "20px 12px",
                        fontSize: "14px",
                        fontWeight: "600",
                        color: "#1F246C",
                      }}
                    >
                      {t("Klant levert aan")}
                    </div>
                  </div>
                  <div
                    className="tf-row"
                    style={{
                      display: "grid",
                      gridTemplateColumns: "minmax(0, 1.6fr) repeat(3, minmax(0, 1fr))",
                      borderTop: "1px solid #E4E6EA",
                    }}
                  >
                    <div style={{ padding: "20px 24px", display: "flex", alignItems: "center" }}>
                      <strong style={{ fontSize: "15px", color: "#1F246C" }}>
                        {t("Cookiebot (indien nodig)")}
                        <Tip label={ta("Uitleg")}>
                          {t(
                            "Regelt de cookiemelding en de toestemming van bezoekers. Nodig als je site cookies plaatst voor bijvoorbeeld statistieken of advertenties.",
                          )}
                        </Tip>
                      </strong>
                    </div>
                    <div
                      className="tf-cell"
                      data-plan="0"
                      style={{
                        borderLeft: "1px solid #E4E6EA",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        textAlign: "center",
                        padding: "20px 12px",
                        fontSize: "14px",
                        fontWeight: "600",
                        color: "#1F246C",
                      }}
                    >
                      {t("€7 per maand")}
                    </div>
                    <div
                      className="tf-cell"
                      data-plan="1"
                      style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        textAlign: "center",
                        padding: "20px 12px",
                        fontSize: "14px",
                        fontWeight: "600",
                        color: "#1F246C",
                        background: "#F6F2FF",
                      }}
                    >
                      {t("€7 per maand")}
                    </div>
                    <div
                      className="tf-cell"
                      data-plan="2"
                      style={{
                        borderLeft: "1px solid #E4E6EA",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        textAlign: "center",
                        padding: "20px 12px",
                        fontSize: "14px",
                        fontWeight: "600",
                        color: "#1F246C",
                      }}
                    >
                      {t("€7 per maand")}
                    </div>
                  </div>
                  <div
                    className="tf-row"
                    style={{
                      display: "grid",
                      gridTemplateColumns: "minmax(0, 1.6fr) repeat(3, minmax(0, 1fr))",
                      borderTop: "1px solid #E4E6EA",
                    }}
                  >
                    <div style={{ padding: "20px 24px", display: "flex", alignItems: "center" }}>
                      <strong style={{ fontSize: "15px", color: "#1F246C" }}>
                        {t("Domeinregistratie (verplicht)")}
                        <Tip label={ta("Uitleg")}>{t("Het vastleggen van je webadres, zoals jouwbedrijf.nl.")}</Tip>
                      </strong>
                    </div>
                    <div
                      className="tf-cell"
                      data-plan="0"
                      style={{
                        borderLeft: "1px solid #E4E6EA",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        textAlign: "center",
                        padding: "20px 12px",
                        fontSize: "14px",
                        fontWeight: "600",
                        color: "#1F246C",
                      }}
                    >
                      {t("Afhankelijk van domeinnaam")}
                    </div>
                    <div
                      className="tf-cell"
                      data-plan="1"
                      style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        textAlign: "center",
                        padding: "20px 12px",
                        fontSize: "14px",
                        fontWeight: "600",
                        color: "#1F246C",
                        background: "#F6F2FF",
                      }}
                    >
                      {t("Afhankelijk van domeinnaam")}
                    </div>
                    <div
                      className="tf-cell"
                      data-plan="2"
                      style={{
                        borderLeft: "1px solid #E4E6EA",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        textAlign: "center",
                        padding: "20px 12px",
                        fontSize: "14px",
                        fontWeight: "600",
                        color: "#1F246C",
                      }}
                    >
                      {t("Afhankelijk van domeinnaam")}
                    </div>
                  </div>
                  <div
                    className="tf-row"
                    style={{
                      display: "grid",
                      gridTemplateColumns: "minmax(0, 1.6fr) repeat(3, minmax(0, 1fr))",
                      borderTop: "1px solid #E4E6EA",
                    }}
                  >
                    <div style={{ padding: "20px 24px", display: "flex", alignItems: "center" }}>
                      <strong style={{ fontSize: "15px", color: "#1F246C" }}>
                        {t("Hosting")}
                        <Tip label={ta("Uitleg")}>{t("De server waarop je website draait, zodat hij altijd online is.")}</Tip>
                      </strong>
                    </div>
                    <div
                      className="tf-cell"
                      data-plan="0"
                      style={{
                        borderLeft: "1px solid #E4E6EA",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        textAlign: "center",
                        padding: "20px 12px",
                        fontSize: "14px",
                        fontWeight: "600",
                        color: "#1F246C",
                      }}
                    >
                      <a
                        href={href("DienstHosting")}
                        className="about-link"
                        style={{ display: "inline-flex", alignItems: "center", gap: "8px", color: "inherit", textDecoration: "none" }}
                      >
                        <span className="l2-txt">{t("Afhankelijk van hostingpakket")}</span>
                        <span
                          className="svc-arrow"
                          aria-hidden="true"
                          style={{
                            flexShrink: "0",
                            width: "28px",
                            height: "28px",
                            borderRadius: "999px",
                            border: "1px solid #D5DAE3",
                            display: "inline-flex",
                            alignItems: "center",
                            justifyContent: "center",
                          }}
                        >
                          <svg
                            width="13"
                            height="13"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2.2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          >
                            <path d="M5 12h14M13 6l6 6-6 6"></path>
                          </svg>
                        </span>
                      </a>
                    </div>
                    <div
                      className="tf-cell"
                      data-plan="1"
                      style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        textAlign: "center",
                        padding: "20px 12px",
                        fontSize: "14px",
                        fontWeight: "600",
                        color: "#1F246C",
                        background: "#F6F2FF",
                      }}
                    >
                      <a
                        href={href("DienstHosting")}
                        className="about-link"
                        style={{ display: "inline-flex", alignItems: "center", gap: "8px", color: "inherit", textDecoration: "none" }}
                      >
                        <span className="l2-txt">{t("Afhankelijk van hostingpakket")}</span>
                        <span
                          className="svc-arrow"
                          aria-hidden="true"
                          style={{
                            flexShrink: "0",
                            width: "28px",
                            height: "28px",
                            borderRadius: "999px",
                            border: "1px solid #D5DAE3",
                            display: "inline-flex",
                            alignItems: "center",
                            justifyContent: "center",
                          }}
                        >
                          <svg
                            width="13"
                            height="13"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2.2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          >
                            <path d="M5 12h14M13 6l6 6-6 6"></path>
                          </svg>
                        </span>
                      </a>
                    </div>
                    <div
                      className="tf-cell"
                      data-plan="2"
                      style={{
                        borderLeft: "1px solid #E4E6EA",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        textAlign: "center",
                        padding: "20px 12px",
                        fontSize: "14px",
                        fontWeight: "600",
                        color: "#1F246C",
                      }}
                    >
                      <a
                        href={href("DienstHosting")}
                        className="about-link"
                        style={{ display: "inline-flex", alignItems: "center", gap: "8px", color: "inherit", textDecoration: "none" }}
                      >
                        <span className="l2-txt">{t("Afhankelijk van hostingpakket")}</span>
                        <span
                          className="svc-arrow"
                          aria-hidden="true"
                          style={{
                            flexShrink: "0",
                            width: "28px",
                            height: "28px",
                            borderRadius: "999px",
                            border: "1px solid #D5DAE3",
                            display: "inline-flex",
                            alignItems: "center",
                            justifyContent: "center",
                          }}
                        >
                          <svg
                            width="13"
                            height="13"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2.2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          >
                            <path d="M5 12h14M13 6l6 6-6 6"></path>
                          </svg>
                        </span>
                      </a>
                    </div>
                  </div>
                  <div
                    className="tf-row"
                    style={{
                      display: "grid",
                      gridTemplateColumns: "minmax(0, 1.6fr) repeat(3, minmax(0, 1fr))",
                      borderTop: "1px solid #E4E6EA",
                    }}
                  >
                    <div style={{ padding: "20px 24px", display: "flex", alignItems: "center" }}>
                      <strong style={{ fontSize: "15px", color: "#1F246C" }}>{t("Levertijd")}</strong>
                    </div>
                    <div
                      className="tf-cell"
                      data-plan="0"
                      style={{
                        borderLeft: "1px solid #E4E6EA",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        textAlign: "center",
                        padding: "20px 12px",
                        fontSize: "14px",
                        fontWeight: "600",
                        color: "#1F246C",
                      }}
                    >
                      {t("Vanaf 1 maand*")}
                    </div>
                    <div
                      className="tf-cell"
                      data-plan="1"
                      style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        textAlign: "center",
                        padding: "20px 12px",
                        fontSize: "14px",
                        fontWeight: "600",
                        color: "#1F246C",
                        background: "#F6F2FF",
                      }}
                    >
                      {t("Vanaf 1,5 maand*")}
                    </div>
                    <div
                      className="tf-cell"
                      data-plan="2"
                      style={{
                        borderLeft: "1px solid #E4E6EA",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        textAlign: "center",
                        padding: "20px 12px",
                        fontSize: "14px",
                        fontWeight: "600",
                        color: "#1F246C",
                      }}
                    >
                      {t("Vanaf 2 maanden*")}
                    </div>
                  </div>
                  <div
                    className="tf-row"
                    style={{
                      display: "grid",
                      gridTemplateColumns: "minmax(0, 1.6fr) repeat(3, minmax(0, 1fr))",
                      borderTop: "1px solid #E4E6EA",
                    }}
                  >
                    <div style={{ padding: "20px 24px", display: "flex", alignItems: "center" }}>
                      <strong style={{ fontSize: "15px", color: "#1F246C" }}>{t("Meerwerk")}</strong>
                    </div>
                    <div
                      className="tf-cell"
                      data-plan="0"
                      style={{
                        borderLeft: "1px solid #E4E6EA",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        textAlign: "center",
                        padding: "20px 12px",
                        fontSize: "14px",
                        fontWeight: "600",
                        color: "#1F246C",
                      }}
                    >
                      {t("€130 p/uur")}
                    </div>
                    <div
                      className="tf-cell"
                      data-plan="1"
                      style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        textAlign: "center",
                        padding: "20px 12px",
                        fontSize: "14px",
                        fontWeight: "600",
                        color: "#1F246C",
                        background: "#F6F2FF",
                      }}
                    >
                      {t("€130 p/uur")}
                    </div>
                    <div
                      className="tf-cell"
                      data-plan="2"
                      style={{
                        borderLeft: "1px solid #E4E6EA",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        textAlign: "center",
                        padding: "20px 12px",
                        fontSize: "14px",
                        fontWeight: "600",
                        color: "#1F246C",
                      }}
                    >
                      {t("€130 p/uur")}
                    </div>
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
                  <div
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
                    }}
                  >
                    <div
                      style={{
                        position: "relative",
                        background: "#FFFFFF",
                        color: "#1F246C",
                        borderRadius: "24px 24px 0 0",
                        padding: "40px 24px 28px",
                        height: "100%",
                        width: "100%",
                        boxSizing: "border-box",
                        display: "flex",
                        flexDirection: "column",
                        alignItems: "center",
                        textAlign: "center",
                        gap: "8px",
                      }}
                    >
                      <h3
                        className="tf-pname"
                        translate="no"
                        style={{
                          margin: "0",
                          fontFamily: "var(--font-display)",
                          fontWeight: "700",
                          fontSize: "34px",
                          lineHeight: "1.05",
                          color: "inherit",
                        }}
                      >
                        {"Basic"}
                      </h3>
                      <span style={{ fontSize: "13px", fontWeight: "600", color: "#5A6273", marginTop: "16px" }}>{t("vanaf")}</span>
                      <span
                        className="tf-price"
                        style={{
                          fontFamily: "var(--font-display)",
                          fontWeight: "700",
                          fontSize: "56px",
                          lineHeight: "1",
                          letterSpacing: "-0.02em",
                          marginTop: "4px",
                          color: "inherit",
                        }}
                      >
                        {t("€4.497")}
                      </span>
                      <span className="tf-pm" style={{ fontSize: "14px", fontWeight: "600", color: "#5A6273" }}>
                        {t("eenmalig, ex. btw")}
                      </span>
                      <div style={{ marginTop: "auto", paddingTop: "24px", width: "100%" }}>
                        <a
                          href="https://calendly.com/vrijblijvendgesprek/"
                          target="_blank"
                          rel="noopener"
                          className="k3-out"
                          style={{
                            background: "transparent",
                            color: "#1F246C",
                            border: "1px solid #1F246C",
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
                          }}
                        >
                          {t("Plan je groeigesprek")}
                          <svg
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
                            <path d="M5 12h14M13 6l6 6-6 6"></path>
                          </svg>
                        </a>
                      </div>
                    </div>
                    <div
                      style={{
                        padding: "16px 24px",
                        borderTop: "1px solid #E4E6EA",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        gap: "12px",
                      }}
                    >
                      <strong style={{ fontSize: "15px", color: "#1F246C" }}>{t("Ontwerp op maat")}</strong>
                      <span style={{ flexShrink: "0", display: "inline-flex" }}>
                        <span
                          aria-hidden="true"
                          style={{
                            width: "32px",
                            height: "32px",
                            borderRadius: "50%",
                            background: "#EFE8FD",
                            color: "#8639FA",
                            display: "inline-flex",
                            alignItems: "center",
                            justifyContent: "center",
                          }}
                        >
                          <svg
                            width="16"
                            height="16"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2.6"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          >
                            <path d="M5 12.5l4.5 4.5L19 7.5"></path>
                          </svg>
                        </span>
                        <span
                          className="sr-only"
                          style={{ position: "absolute", width: "1px", height: "1px", overflow: "hidden", clip: "rect(0 0 0 0)" }}
                        >
                          {t("Inbegrepen")}
                        </span>
                      </span>
                    </div>
                    <div
                      style={{ padding: "16px 24px", borderTop: "1px solid #E4E6EA", display: "flex", flexDirection: "column", gap: "4px" }}
                    >
                      <strong style={{ fontSize: "13px", fontWeight: "600", color: "#5A6273" }}>{t("Pagina's")}</strong>
                      <span style={{ fontSize: "15px", fontWeight: "700", color: "#1F246C" }}>{t("Tot 5")}</span>
                    </div>
                    <div
                      style={{
                        padding: "16px 24px",
                        borderTop: "1px solid #E4E6EA",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        gap: "12px",
                      }}
                    >
                      <strong style={{ fontSize: "15px", color: "#1F246C" }}>
                        {t("SSL-certificaat")}
                        <Tip label={ta("Uitleg")}>{t("Zorgt voor een beveiligde verbinding: het slotje in de browser.")}</Tip>
                      </strong>
                      <span style={{ flexShrink: "0", display: "inline-flex" }}>
                        <span
                          aria-hidden="true"
                          style={{
                            width: "32px",
                            height: "32px",
                            borderRadius: "50%",
                            background: "#EFE8FD",
                            color: "#8639FA",
                            display: "inline-flex",
                            alignItems: "center",
                            justifyContent: "center",
                          }}
                        >
                          <svg
                            width="16"
                            height="16"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2.6"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          >
                            <path d="M5 12.5l4.5 4.5L19 7.5"></path>
                          </svg>
                        </span>
                        <span
                          className="sr-only"
                          style={{ position: "absolute", width: "1px", height: "1px", overflow: "hidden", clip: "rect(0 0 0 0)" }}
                        >
                          {t("Inbegrepen")}
                        </span>
                      </span>
                    </div>
                    <div
                      style={{ padding: "16px 24px", borderTop: "1px solid #E4E6EA", display: "flex", flexDirection: "column", gap: "4px" }}
                    >
                      <strong style={{ fontSize: "13px", fontWeight: "600", color: "#5A6273" }}>
                        {t("Betaal- en verzendmethodes instellen")}
                        <Tip label={ta("Uitleg")}>
                          {t("Mollie en Stripe zijn betaalproviders: daarmee betalen klanten veilig met iDEAL, creditcard en meer.")}
                        </Tip>
                      </strong>
                      <span style={{ fontSize: "15px", fontWeight: "700", color: "#1F246C" }}>{t("Mollie of Stripe")}</span>
                    </div>
                    <div
                      style={{
                        padding: "16px 24px",
                        borderTop: "1px solid #E4E6EA",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        gap: "12px",
                      }}
                    >
                      <strong style={{ fontSize: "15px", color: "#1F246C" }}>
                        {t("Basis-SEO")}
                        <Tip label={ta("Uitleg")}>
                          {t("SEO: zorgen dat Google je pagina's goed begrijpt en vindt. Performance: je site laadt snel.")}
                        </Tip>{" "}
                        {t("en performance-optimalisatie")}
                      </strong>
                      <span style={{ flexShrink: "0", display: "inline-flex" }}>
                        <span
                          aria-hidden="true"
                          style={{
                            width: "32px",
                            height: "32px",
                            borderRadius: "50%",
                            background: "#EFE8FD",
                            color: "#8639FA",
                            display: "inline-flex",
                            alignItems: "center",
                            justifyContent: "center",
                          }}
                        >
                          <svg
                            width="16"
                            height="16"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2.6"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          >
                            <path d="M5 12.5l4.5 4.5L19 7.5"></path>
                          </svg>
                        </span>
                        <span
                          className="sr-only"
                          style={{ position: "absolute", width: "1px", height: "1px", overflow: "hidden", clip: "rect(0 0 0 0)" }}
                        >
                          {t("Inbegrepen")}
                        </span>
                      </span>
                    </div>
                    <div
                      style={{
                        padding: "16px 24px",
                        borderTop: "1px solid #E4E6EA",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        gap: "12px",
                      }}
                    >
                      <strong style={{ fontSize: "15px", color: "#1F246C" }}>
                        {t("Mobile first")}
                        <Tip label={ta("Uitleg")}>
                          {t("We ontwerpen eerst voor de telefoon, omdat de meeste bezoekers daar binnenkomen.")}
                        </Tip>
                      </strong>
                      <span style={{ flexShrink: "0", display: "inline-flex" }}>
                        <span
                          aria-hidden="true"
                          style={{
                            width: "32px",
                            height: "32px",
                            borderRadius: "50%",
                            background: "#EFE8FD",
                            color: "#8639FA",
                            display: "inline-flex",
                            alignItems: "center",
                            justifyContent: "center",
                          }}
                        >
                          <svg
                            width="16"
                            height="16"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2.6"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          >
                            <path d="M5 12.5l4.5 4.5L19 7.5"></path>
                          </svg>
                        </span>
                        <span
                          className="sr-only"
                          style={{ position: "absolute", width: "1px", height: "1px", overflow: "hidden", clip: "rect(0 0 0 0)" }}
                        >
                          {t("Inbegrepen")}
                        </span>
                      </span>
                    </div>
                    <div
                      style={{
                        padding: "16px 24px",
                        borderTop: "1px solid #E4E6EA",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        gap: "12px",
                      }}
                    >
                      <strong style={{ fontSize: "15px", color: "#1F246C" }}>
                        {t("Responsive")}
                        <Tip label={ta("Uitleg")}>{t("Je site past zich automatisch aan elk scherm aan: telefoon, tablet en laptop.")}</Tip>
                      </strong>
                      <span style={{ flexShrink: "0", display: "inline-flex" }}>
                        <span
                          aria-hidden="true"
                          style={{
                            width: "32px",
                            height: "32px",
                            borderRadius: "50%",
                            background: "#EFE8FD",
                            color: "#8639FA",
                            display: "inline-flex",
                            alignItems: "center",
                            justifyContent: "center",
                          }}
                        >
                          <svg
                            width="16"
                            height="16"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2.6"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          >
                            <path d="M5 12.5l4.5 4.5L19 7.5"></path>
                          </svg>
                        </span>
                        <span
                          className="sr-only"
                          style={{ position: "absolute", width: "1px", height: "1px", overflow: "hidden", clip: "rect(0 0 0 0)" }}
                        >
                          {t("Inbegrepen")}
                        </span>
                      </span>
                    </div>
                    <div
                      style={{
                        padding: "16px 24px",
                        borderTop: "1px solid #E4E6EA",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        gap: "12px",
                      }}
                    >
                      <strong style={{ fontSize: "15px", color: "#1F246C" }}>
                        {t("E-mailmarketingintegratie")}
                        <Tip label={ta("Uitleg")}>
                          {t("Je site koppelen aan je e-mailprogramma, zodat inschrijvingen en klanten er automatisch in komen.")}
                        </Tip>
                      </strong>
                      <span style={{ flexShrink: "0", display: "inline-flex" }}>
                        <span aria-hidden="true" style={{ color: "#B8BFCC" }}>
                          {t("–")}
                        </span>
                        <span
                          className="sr-only"
                          style={{ position: "absolute", width: "1px", height: "1px", overflow: "hidden", clip: "rect(0 0 0 0)" }}
                        >
                          {t("Niet inbegrepen")}
                        </span>
                      </span>
                    </div>
                    <div
                      style={{ padding: "16px 24px", borderTop: "1px solid #E4E6EA", display: "flex", flexDirection: "column", gap: "4px" }}
                    >
                      <strong style={{ fontSize: "13px", fontWeight: "600", color: "#5A6273" }}>{t("Geschreven content")}</strong>
                      <span style={{ fontSize: "15px", fontWeight: "700", color: "#1F246C" }}>
                        {t("Door AI geschreven, op basis van jouw input")}
                      </span>
                    </div>
                    <div
                      style={{ padding: "16px 24px", borderTop: "1px solid #E4E6EA", display: "flex", flexDirection: "column", gap: "4px" }}
                    >
                      <strong style={{ fontSize: "13px", fontWeight: "600", color: "#5A6273" }}>{t("Algemene voorwaarden")}</strong>
                      <span style={{ fontSize: "15px", fontWeight: "700", color: "#1F246C" }}>{t("Klant levert aan")}</span>
                    </div>
                    <div
                      style={{ padding: "16px 24px", borderTop: "1px solid #E4E6EA", display: "flex", flexDirection: "column", gap: "4px" }}
                    >
                      <strong style={{ fontSize: "13px", fontWeight: "600", color: "#5A6273" }}>{t("Privacybeleid")}</strong>
                      <span style={{ fontSize: "15px", fontWeight: "700", color: "#1F246C" }}>{t("Klant levert aan")}</span>
                    </div>
                    <div
                      style={{ padding: "16px 24px", borderTop: "1px solid #E4E6EA", display: "flex", flexDirection: "column", gap: "4px" }}
                    >
                      <strong style={{ fontSize: "13px", fontWeight: "600", color: "#5A6273" }}>{t("Retour- en garantiebeleid")}</strong>
                      <span style={{ fontSize: "15px", fontWeight: "700", color: "#1F246C" }}>{t("Klant levert aan")}</span>
                    </div>
                    <div
                      style={{ padding: "16px 24px", borderTop: "1px solid #E4E6EA", display: "flex", flexDirection: "column", gap: "4px" }}
                    >
                      <strong style={{ fontSize: "13px", fontWeight: "600", color: "#5A6273" }}>{t("Social-media-accounts")}</strong>
                      <span style={{ fontSize: "15px", fontWeight: "700", color: "#1F246C" }}>{t("Klant levert aan")}</span>
                    </div>
                    <div
                      style={{ padding: "16px 24px", borderTop: "1px solid #E4E6EA", display: "flex", flexDirection: "column", gap: "4px" }}
                    >
                      <strong style={{ fontSize: "13px", fontWeight: "600", color: "#5A6273" }}>
                        {t("Cookiebot (indien nodig)")}
                        <Tip label={ta("Uitleg")}>
                          {t(
                            "Regelt de cookiemelding en de toestemming van bezoekers. Nodig als je site cookies plaatst voor bijvoorbeeld statistieken of advertenties.",
                          )}
                        </Tip>
                      </strong>
                      <span style={{ fontSize: "15px", fontWeight: "700", color: "#1F246C" }}>{t("€7 per maand")}</span>
                    </div>
                    <div
                      style={{ padding: "16px 24px", borderTop: "1px solid #E4E6EA", display: "flex", flexDirection: "column", gap: "4px" }}
                    >
                      <strong style={{ fontSize: "13px", fontWeight: "600", color: "#5A6273" }}>
                        {t("Domeinregistratie (verplicht)")}
                        <Tip label={ta("Uitleg")}>{t("Het vastleggen van je webadres, zoals jouwbedrijf.nl.")}</Tip>
                      </strong>
                      <span style={{ fontSize: "15px", fontWeight: "700", color: "#1F246C" }}>{t("Afhankelijk van domeinnaam")}</span>
                    </div>
                    <div
                      style={{ padding: "16px 24px", borderTop: "1px solid #E4E6EA", display: "flex", flexDirection: "column", gap: "4px" }}
                    >
                      <strong style={{ fontSize: "13px", fontWeight: "600", color: "#5A6273" }}>
                        {t("Hosting")}
                        <Tip label={ta("Uitleg")}>{t("De server waarop je website draait, zodat hij altijd online is.")}</Tip>
                      </strong>
                      <span style={{ fontSize: "15px", fontWeight: "700", color: "#1F246C" }}>
                        <a
                          href={href("DienstHosting")}
                          className="about-link"
                          style={{ display: "inline-flex", alignItems: "center", gap: "8px", color: "inherit", textDecoration: "none" }}
                        >
                          <span className="l2-txt">{t("Afhankelijk van hostingpakket")}</span>
                          <span
                            className="svc-arrow"
                            aria-hidden="true"
                            style={{
                              flexShrink: "0",
                              width: "28px",
                              height: "28px",
                              borderRadius: "999px",
                              border: "1px solid #D5DAE3",
                              display: "inline-flex",
                              alignItems: "center",
                              justifyContent: "center",
                            }}
                          >
                            <svg
                              width="13"
                              height="13"
                              viewBox="0 0 24 24"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="2.2"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            >
                              <path d="M5 12h14M13 6l6 6-6 6"></path>
                            </svg>
                          </span>
                        </a>
                      </span>
                    </div>
                    <div
                      style={{ padding: "16px 24px", borderTop: "1px solid #E4E6EA", display: "flex", flexDirection: "column", gap: "4px" }}
                    >
                      <strong style={{ fontSize: "13px", fontWeight: "600", color: "#5A6273" }}>{t("Levertijd")}</strong>
                      <span style={{ fontSize: "15px", fontWeight: "700", color: "#1F246C" }}>{t("Vanaf 1 maand*")}</span>
                    </div>
                    <div
                      style={{ padding: "16px 24px", borderTop: "1px solid #E4E6EA", display: "flex", flexDirection: "column", gap: "4px" }}
                    >
                      <strong style={{ fontSize: "13px", fontWeight: "600", color: "#5A6273" }}>{t("Meerwerk")}</strong>
                      <span style={{ fontSize: "15px", fontWeight: "700", color: "#1F246C" }}>{t("€130 p/uur")}</span>
                    </div>
                  </div>
                  <div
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
                      boxShadow: "0 0 0 2px #8639FA",
                    }}
                  >
                    <div
                      style={{
                        position: "relative",
                        background: "linear-gradient(160deg, #8639FA 0%, #0F8AE5 100%)",
                        color: "#FFFFFF",
                        borderRadius: "24px 24px 0 0",
                        padding: "40px 24px 28px",
                        height: "100%",
                        width: "100%",
                        boxSizing: "border-box",
                        display: "flex",
                        flexDirection: "column",
                        alignItems: "center",
                        textAlign: "center",
                        gap: "8px",
                      }}
                    >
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
                        {t("Meest gekozen")}
                      </span>
                      <h3
                        className="tf-pname"
                        translate="no"
                        style={{
                          margin: "0",
                          fontFamily: "var(--font-display)",
                          fontWeight: "700",
                          fontSize: "34px",
                          lineHeight: "1.05",
                          color: "inherit",
                        }}
                      >
                        {"Standard"}
                      </h3>
                      <span style={{ fontSize: "13px", fontWeight: "600", color: "#E6E9F8", marginTop: "16px" }}>{t("vanaf")}</span>
                      <span
                        className="tf-price"
                        style={{
                          fontFamily: "var(--font-display)",
                          fontWeight: "700",
                          fontSize: "56px",
                          lineHeight: "1",
                          letterSpacing: "-0.02em",
                          marginTop: "4px",
                          color: "inherit",
                        }}
                      >
                        {t("€6.997")}
                      </span>
                      <span className="tf-pm" style={{ fontSize: "14px", fontWeight: "600", color: "#E6E9F8" }}>
                        {t("eenmalig, ex. btw")}
                      </span>
                      <div style={{ marginTop: "auto", paddingTop: "24px", width: "100%" }}>
                        <a
                          href="https://calendly.com/vrijblijvendgesprek/"
                          target="_blank"
                          rel="noopener"
                          className="tf-k4"
                          style={{
                            background: "#FFFFFF",
                            color: "#1F246C",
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
                          }}
                        >
                          {t("Plan je groeigesprek")}
                          <svg
                            className="tf-k4a"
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
                            <path d="M5 12h14M13 6l6 6-6 6"></path>
                          </svg>
                        </a>
                      </div>
                    </div>
                    <div
                      style={{
                        padding: "16px 24px",
                        borderTop: "1px solid #E4E6EA",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        gap: "12px",
                      }}
                    >
                      <strong style={{ fontSize: "15px", color: "#1F246C" }}>{t("Ontwerp op maat")}</strong>
                      <span style={{ flexShrink: "0", display: "inline-flex" }}>
                        <span
                          aria-hidden="true"
                          style={{
                            width: "32px",
                            height: "32px",
                            borderRadius: "50%",
                            background: "#EFE8FD",
                            color: "#8639FA",
                            display: "inline-flex",
                            alignItems: "center",
                            justifyContent: "center",
                          }}
                        >
                          <svg
                            width="16"
                            height="16"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2.6"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          >
                            <path d="M5 12.5l4.5 4.5L19 7.5"></path>
                          </svg>
                        </span>
                        <span
                          className="sr-only"
                          style={{ position: "absolute", width: "1px", height: "1px", overflow: "hidden", clip: "rect(0 0 0 0)" }}
                        >
                          {t("Inbegrepen")}
                        </span>
                      </span>
                    </div>
                    <div
                      style={{ padding: "16px 24px", borderTop: "1px solid #E4E6EA", display: "flex", flexDirection: "column", gap: "4px" }}
                    >
                      <strong style={{ fontSize: "13px", fontWeight: "600", color: "#5A6273" }}>{t("Pagina's")}</strong>
                      <span style={{ fontSize: "15px", fontWeight: "700", color: "#1F246C" }}>{t("Tot 15")}</span>
                    </div>
                    <div
                      style={{
                        padding: "16px 24px",
                        borderTop: "1px solid #E4E6EA",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        gap: "12px",
                      }}
                    >
                      <strong style={{ fontSize: "15px", color: "#1F246C" }}>
                        {t("SSL-certificaat")}
                        <Tip label={ta("Uitleg")}>{t("Zorgt voor een beveiligde verbinding: het slotje in de browser.")}</Tip>
                      </strong>
                      <span style={{ flexShrink: "0", display: "inline-flex" }}>
                        <span
                          aria-hidden="true"
                          style={{
                            width: "32px",
                            height: "32px",
                            borderRadius: "50%",
                            background: "#EFE8FD",
                            color: "#8639FA",
                            display: "inline-flex",
                            alignItems: "center",
                            justifyContent: "center",
                          }}
                        >
                          <svg
                            width="16"
                            height="16"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2.6"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          >
                            <path d="M5 12.5l4.5 4.5L19 7.5"></path>
                          </svg>
                        </span>
                        <span
                          className="sr-only"
                          style={{ position: "absolute", width: "1px", height: "1px", overflow: "hidden", clip: "rect(0 0 0 0)" }}
                        >
                          {t("Inbegrepen")}
                        </span>
                      </span>
                    </div>
                    <div
                      style={{ padding: "16px 24px", borderTop: "1px solid #E4E6EA", display: "flex", flexDirection: "column", gap: "4px" }}
                    >
                      <strong style={{ fontSize: "13px", fontWeight: "600", color: "#5A6273" }}>
                        {t("Betaal- en verzendmethodes instellen")}
                        <Tip label={ta("Uitleg")}>
                          {t("Mollie en Stripe zijn betaalproviders: daarmee betalen klanten veilig met iDEAL, creditcard en meer.")}
                        </Tip>
                      </strong>
                      <span style={{ fontSize: "15px", fontWeight: "700", color: "#1F246C" }}>{t("Mollie of Stripe")}</span>
                    </div>
                    <div
                      style={{
                        padding: "16px 24px",
                        borderTop: "1px solid #E4E6EA",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        gap: "12px",
                      }}
                    >
                      <strong style={{ fontSize: "15px", color: "#1F246C" }}>
                        {t("Basis-SEO")}
                        <Tip label={ta("Uitleg")}>
                          {t("SEO: zorgen dat Google je pagina's goed begrijpt en vindt. Performance: je site laadt snel.")}
                        </Tip>{" "}
                        {t("en performance-optimalisatie")}
                      </strong>
                      <span style={{ flexShrink: "0", display: "inline-flex" }}>
                        <span
                          aria-hidden="true"
                          style={{
                            width: "32px",
                            height: "32px",
                            borderRadius: "50%",
                            background: "#EFE8FD",
                            color: "#8639FA",
                            display: "inline-flex",
                            alignItems: "center",
                            justifyContent: "center",
                          }}
                        >
                          <svg
                            width="16"
                            height="16"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2.6"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          >
                            <path d="M5 12.5l4.5 4.5L19 7.5"></path>
                          </svg>
                        </span>
                        <span
                          className="sr-only"
                          style={{ position: "absolute", width: "1px", height: "1px", overflow: "hidden", clip: "rect(0 0 0 0)" }}
                        >
                          {t("Inbegrepen")}
                        </span>
                      </span>
                    </div>
                    <div
                      style={{
                        padding: "16px 24px",
                        borderTop: "1px solid #E4E6EA",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        gap: "12px",
                      }}
                    >
                      <strong style={{ fontSize: "15px", color: "#1F246C" }}>
                        {t("Mobile first")}
                        <Tip label={ta("Uitleg")}>
                          {t("We ontwerpen eerst voor de telefoon, omdat de meeste bezoekers daar binnenkomen.")}
                        </Tip>
                      </strong>
                      <span style={{ flexShrink: "0", display: "inline-flex" }}>
                        <span
                          aria-hidden="true"
                          style={{
                            width: "32px",
                            height: "32px",
                            borderRadius: "50%",
                            background: "#EFE8FD",
                            color: "#8639FA",
                            display: "inline-flex",
                            alignItems: "center",
                            justifyContent: "center",
                          }}
                        >
                          <svg
                            width="16"
                            height="16"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2.6"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          >
                            <path d="M5 12.5l4.5 4.5L19 7.5"></path>
                          </svg>
                        </span>
                        <span
                          className="sr-only"
                          style={{ position: "absolute", width: "1px", height: "1px", overflow: "hidden", clip: "rect(0 0 0 0)" }}
                        >
                          {t("Inbegrepen")}
                        </span>
                      </span>
                    </div>
                    <div
                      style={{
                        padding: "16px 24px",
                        borderTop: "1px solid #E4E6EA",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        gap: "12px",
                      }}
                    >
                      <strong style={{ fontSize: "15px", color: "#1F246C" }}>
                        {t("Responsive")}
                        <Tip label={ta("Uitleg")}>{t("Je site past zich automatisch aan elk scherm aan: telefoon, tablet en laptop.")}</Tip>
                      </strong>
                      <span style={{ flexShrink: "0", display: "inline-flex" }}>
                        <span
                          aria-hidden="true"
                          style={{
                            width: "32px",
                            height: "32px",
                            borderRadius: "50%",
                            background: "#EFE8FD",
                            color: "#8639FA",
                            display: "inline-flex",
                            alignItems: "center",
                            justifyContent: "center",
                          }}
                        >
                          <svg
                            width="16"
                            height="16"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2.6"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          >
                            <path d="M5 12.5l4.5 4.5L19 7.5"></path>
                          </svg>
                        </span>
                        <span
                          className="sr-only"
                          style={{ position: "absolute", width: "1px", height: "1px", overflow: "hidden", clip: "rect(0 0 0 0)" }}
                        >
                          {t("Inbegrepen")}
                        </span>
                      </span>
                    </div>
                    <div
                      style={{ padding: "16px 24px", borderTop: "1px solid #E4E6EA", display: "flex", flexDirection: "column", gap: "4px" }}
                    >
                      <strong style={{ fontSize: "13px", fontWeight: "600", color: "#5A6273" }}>
                        {t("E-mailmarketingintegratie")}
                        <Tip label={ta("Uitleg")}>
                          {t("Je site koppelen aan je e-mailprogramma, zodat inschrijvingen en klanten er automatisch in komen.")}
                        </Tip>
                      </strong>
                      <span style={{ fontSize: "15px", fontWeight: "700", color: "#1F246C" }}>
                        {t("Klaviyo of ActiveCampaign (basis)")}
                      </span>
                    </div>
                    <div
                      style={{ padding: "16px 24px", borderTop: "1px solid #E4E6EA", display: "flex", flexDirection: "column", gap: "4px" }}
                    >
                      <strong style={{ fontSize: "13px", fontWeight: "600", color: "#5A6273" }}>{t("Geschreven content")}</strong>
                      <span style={{ fontSize: "15px", fontWeight: "700", color: "#1F246C" }}>
                        {t("Door AI geschreven, op basis van jouw input")}
                      </span>
                    </div>
                    <div
                      style={{ padding: "16px 24px", borderTop: "1px solid #E4E6EA", display: "flex", flexDirection: "column", gap: "4px" }}
                    >
                      <strong style={{ fontSize: "13px", fontWeight: "600", color: "#5A6273" }}>{t("Algemene voorwaarden")}</strong>
                      <span style={{ fontSize: "15px", fontWeight: "700", color: "#1F246C" }}>{t("Klant levert aan")}</span>
                    </div>
                    <div
                      style={{ padding: "16px 24px", borderTop: "1px solid #E4E6EA", display: "flex", flexDirection: "column", gap: "4px" }}
                    >
                      <strong style={{ fontSize: "13px", fontWeight: "600", color: "#5A6273" }}>{t("Privacybeleid")}</strong>
                      <span style={{ fontSize: "15px", fontWeight: "700", color: "#1F246C" }}>{t("Klant levert aan")}</span>
                    </div>
                    <div
                      style={{ padding: "16px 24px", borderTop: "1px solid #E4E6EA", display: "flex", flexDirection: "column", gap: "4px" }}
                    >
                      <strong style={{ fontSize: "13px", fontWeight: "600", color: "#5A6273" }}>{t("Retour- en garantiebeleid")}</strong>
                      <span style={{ fontSize: "15px", fontWeight: "700", color: "#1F246C" }}>{t("Klant levert aan")}</span>
                    </div>
                    <div
                      style={{ padding: "16px 24px", borderTop: "1px solid #E4E6EA", display: "flex", flexDirection: "column", gap: "4px" }}
                    >
                      <strong style={{ fontSize: "13px", fontWeight: "600", color: "#5A6273" }}>{t("Social-media-accounts")}</strong>
                      <span style={{ fontSize: "15px", fontWeight: "700", color: "#1F246C" }}>{t("Klant levert aan")}</span>
                    </div>
                    <div
                      style={{ padding: "16px 24px", borderTop: "1px solid #E4E6EA", display: "flex", flexDirection: "column", gap: "4px" }}
                    >
                      <strong style={{ fontSize: "13px", fontWeight: "600", color: "#5A6273" }}>
                        {t("Cookiebot (indien nodig)")}
                        <Tip label={ta("Uitleg")}>
                          {t(
                            "Regelt de cookiemelding en de toestemming van bezoekers. Nodig als je site cookies plaatst voor bijvoorbeeld statistieken of advertenties.",
                          )}
                        </Tip>
                      </strong>
                      <span style={{ fontSize: "15px", fontWeight: "700", color: "#1F246C" }}>{t("€7 per maand")}</span>
                    </div>
                    <div
                      style={{ padding: "16px 24px", borderTop: "1px solid #E4E6EA", display: "flex", flexDirection: "column", gap: "4px" }}
                    >
                      <strong style={{ fontSize: "13px", fontWeight: "600", color: "#5A6273" }}>
                        {t("Domeinregistratie (verplicht)")}
                        <Tip label={ta("Uitleg")}>{t("Het vastleggen van je webadres, zoals jouwbedrijf.nl.")}</Tip>
                      </strong>
                      <span style={{ fontSize: "15px", fontWeight: "700", color: "#1F246C" }}>{t("Afhankelijk van domeinnaam")}</span>
                    </div>
                    <div
                      style={{ padding: "16px 24px", borderTop: "1px solid #E4E6EA", display: "flex", flexDirection: "column", gap: "4px" }}
                    >
                      <strong style={{ fontSize: "13px", fontWeight: "600", color: "#5A6273" }}>
                        {t("Hosting")}
                        <Tip label={ta("Uitleg")}>{t("De server waarop je website draait, zodat hij altijd online is.")}</Tip>
                      </strong>
                      <span style={{ fontSize: "15px", fontWeight: "700", color: "#1F246C" }}>
                        <a
                          href={href("DienstHosting")}
                          className="about-link"
                          style={{ display: "inline-flex", alignItems: "center", gap: "8px", color: "inherit", textDecoration: "none" }}
                        >
                          <span className="l2-txt">{t("Afhankelijk van hostingpakket")}</span>
                          <span
                            className="svc-arrow"
                            aria-hidden="true"
                            style={{
                              flexShrink: "0",
                              width: "28px",
                              height: "28px",
                              borderRadius: "999px",
                              border: "1px solid #D5DAE3",
                              display: "inline-flex",
                              alignItems: "center",
                              justifyContent: "center",
                            }}
                          >
                            <svg
                              width="13"
                              height="13"
                              viewBox="0 0 24 24"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="2.2"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            >
                              <path d="M5 12h14M13 6l6 6-6 6"></path>
                            </svg>
                          </span>
                        </a>
                      </span>
                    </div>
                    <div
                      style={{ padding: "16px 24px", borderTop: "1px solid #E4E6EA", display: "flex", flexDirection: "column", gap: "4px" }}
                    >
                      <strong style={{ fontSize: "13px", fontWeight: "600", color: "#5A6273" }}>{t("Levertijd")}</strong>
                      <span style={{ fontSize: "15px", fontWeight: "700", color: "#1F246C" }}>{t("Vanaf 1,5 maand*")}</span>
                    </div>
                    <div
                      style={{ padding: "16px 24px", borderTop: "1px solid #E4E6EA", display: "flex", flexDirection: "column", gap: "4px" }}
                    >
                      <strong style={{ fontSize: "13px", fontWeight: "600", color: "#5A6273" }}>{t("Meerwerk")}</strong>
                      <span style={{ fontSize: "15px", fontWeight: "700", color: "#1F246C" }}>{t("€130 p/uur")}</span>
                    </div>
                  </div>
                  <div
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
                    }}
                  >
                    <div
                      style={{
                        position: "relative",
                        background: "#FFFFFF",
                        color: "#1F246C",
                        borderRadius: "24px 24px 0 0",
                        padding: "40px 24px 28px",
                        height: "100%",
                        width: "100%",
                        boxSizing: "border-box",
                        display: "flex",
                        flexDirection: "column",
                        alignItems: "center",
                        textAlign: "center",
                        gap: "8px",
                      }}
                    >
                      <h3
                        className="tf-pname"
                        translate="no"
                        style={{
                          margin: "0",
                          fontFamily: "var(--font-display)",
                          fontWeight: "700",
                          fontSize: "34px",
                          lineHeight: "1.05",
                          color: "inherit",
                        }}
                      >
                        {"Premium"}
                      </h3>
                      <span style={{ fontSize: "13px", fontWeight: "600", color: "#5A6273", marginTop: "16px" }}>{t("vanaf")}</span>
                      <span
                        className="tf-price"
                        style={{
                          fontFamily: "var(--font-display)",
                          fontWeight: "700",
                          fontSize: "56px",
                          lineHeight: "1",
                          letterSpacing: "-0.02em",
                          marginTop: "4px",
                          color: "inherit",
                        }}
                      >
                        {t("€9.997")}
                      </span>
                      <span className="tf-pm" style={{ fontSize: "14px", fontWeight: "600", color: "#5A6273" }}>
                        {t("eenmalig, ex. btw")}
                      </span>
                      <div style={{ marginTop: "auto", paddingTop: "24px", width: "100%" }}>
                        <a
                          href="https://calendly.com/vrijblijvendgesprek/"
                          target="_blank"
                          rel="noopener"
                          className="k3-out"
                          style={{
                            background: "transparent",
                            color: "#1F246C",
                            border: "1px solid #1F246C",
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
                          }}
                        >
                          {t("Plan je groeigesprek")}
                          <svg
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
                            <path d="M5 12h14M13 6l6 6-6 6"></path>
                          </svg>
                        </a>
                      </div>
                    </div>
                    <div
                      style={{
                        padding: "16px 24px",
                        borderTop: "1px solid #E4E6EA",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        gap: "12px",
                      }}
                    >
                      <strong style={{ fontSize: "15px", color: "#1F246C" }}>{t("Ontwerp op maat")}</strong>
                      <span style={{ flexShrink: "0", display: "inline-flex" }}>
                        <span
                          aria-hidden="true"
                          style={{
                            width: "32px",
                            height: "32px",
                            borderRadius: "50%",
                            background: "#EFE8FD",
                            color: "#8639FA",
                            display: "inline-flex",
                            alignItems: "center",
                            justifyContent: "center",
                          }}
                        >
                          <svg
                            width="16"
                            height="16"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2.6"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          >
                            <path d="M5 12.5l4.5 4.5L19 7.5"></path>
                          </svg>
                        </span>
                        <span
                          className="sr-only"
                          style={{ position: "absolute", width: "1px", height: "1px", overflow: "hidden", clip: "rect(0 0 0 0)" }}
                        >
                          {t("Inbegrepen")}
                        </span>
                      </span>
                    </div>
                    <div
                      style={{ padding: "16px 24px", borderTop: "1px solid #E4E6EA", display: "flex", flexDirection: "column", gap: "4px" }}
                    >
                      <strong style={{ fontSize: "13px", fontWeight: "600", color: "#5A6273" }}>{t("Pagina's")}</strong>
                      <span style={{ fontSize: "15px", fontWeight: "700", color: "#1F246C" }}>{t("Tot 25")}</span>
                    </div>
                    <div
                      style={{
                        padding: "16px 24px",
                        borderTop: "1px solid #E4E6EA",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        gap: "12px",
                      }}
                    >
                      <strong style={{ fontSize: "15px", color: "#1F246C" }}>
                        {t("SSL-certificaat")}
                        <Tip label={ta("Uitleg")}>{t("Zorgt voor een beveiligde verbinding: het slotje in de browser.")}</Tip>
                      </strong>
                      <span style={{ flexShrink: "0", display: "inline-flex" }}>
                        <span
                          aria-hidden="true"
                          style={{
                            width: "32px",
                            height: "32px",
                            borderRadius: "50%",
                            background: "#EFE8FD",
                            color: "#8639FA",
                            display: "inline-flex",
                            alignItems: "center",
                            justifyContent: "center",
                          }}
                        >
                          <svg
                            width="16"
                            height="16"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2.6"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          >
                            <path d="M5 12.5l4.5 4.5L19 7.5"></path>
                          </svg>
                        </span>
                        <span
                          className="sr-only"
                          style={{ position: "absolute", width: "1px", height: "1px", overflow: "hidden", clip: "rect(0 0 0 0)" }}
                        >
                          {t("Inbegrepen")}
                        </span>
                      </span>
                    </div>
                    <div
                      style={{ padding: "16px 24px", borderTop: "1px solid #E4E6EA", display: "flex", flexDirection: "column", gap: "4px" }}
                    >
                      <strong style={{ fontSize: "13px", fontWeight: "600", color: "#5A6273" }}>
                        {t("Betaal- en verzendmethodes instellen")}
                        <Tip label={ta("Uitleg")}>
                          {t("Mollie en Stripe zijn betaalproviders: daarmee betalen klanten veilig met iDEAL, creditcard en meer.")}
                        </Tip>
                      </strong>
                      <span style={{ fontSize: "15px", fontWeight: "700", color: "#1F246C" }}>{t("Mollie of Stripe")}</span>
                    </div>
                    <div
                      style={{
                        padding: "16px 24px",
                        borderTop: "1px solid #E4E6EA",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        gap: "12px",
                      }}
                    >
                      <strong style={{ fontSize: "15px", color: "#1F246C" }}>
                        {t("Basis-SEO")}
                        <Tip label={ta("Uitleg")}>
                          {t("SEO: zorgen dat Google je pagina's goed begrijpt en vindt. Performance: je site laadt snel.")}
                        </Tip>{" "}
                        {t("en performance-optimalisatie")}
                      </strong>
                      <span style={{ flexShrink: "0", display: "inline-flex" }}>
                        <span
                          aria-hidden="true"
                          style={{
                            width: "32px",
                            height: "32px",
                            borderRadius: "50%",
                            background: "#EFE8FD",
                            color: "#8639FA",
                            display: "inline-flex",
                            alignItems: "center",
                            justifyContent: "center",
                          }}
                        >
                          <svg
                            width="16"
                            height="16"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2.6"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          >
                            <path d="M5 12.5l4.5 4.5L19 7.5"></path>
                          </svg>
                        </span>
                        <span
                          className="sr-only"
                          style={{ position: "absolute", width: "1px", height: "1px", overflow: "hidden", clip: "rect(0 0 0 0)" }}
                        >
                          {t("Inbegrepen")}
                        </span>
                      </span>
                    </div>
                    <div
                      style={{
                        padding: "16px 24px",
                        borderTop: "1px solid #E4E6EA",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        gap: "12px",
                      }}
                    >
                      <strong style={{ fontSize: "15px", color: "#1F246C" }}>
                        {t("Mobile first")}
                        <Tip label={ta("Uitleg")}>
                          {t("We ontwerpen eerst voor de telefoon, omdat de meeste bezoekers daar binnenkomen.")}
                        </Tip>
                      </strong>
                      <span style={{ flexShrink: "0", display: "inline-flex" }}>
                        <span
                          aria-hidden="true"
                          style={{
                            width: "32px",
                            height: "32px",
                            borderRadius: "50%",
                            background: "#EFE8FD",
                            color: "#8639FA",
                            display: "inline-flex",
                            alignItems: "center",
                            justifyContent: "center",
                          }}
                        >
                          <svg
                            width="16"
                            height="16"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2.6"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          >
                            <path d="M5 12.5l4.5 4.5L19 7.5"></path>
                          </svg>
                        </span>
                        <span
                          className="sr-only"
                          style={{ position: "absolute", width: "1px", height: "1px", overflow: "hidden", clip: "rect(0 0 0 0)" }}
                        >
                          {t("Inbegrepen")}
                        </span>
                      </span>
                    </div>
                    <div
                      style={{
                        padding: "16px 24px",
                        borderTop: "1px solid #E4E6EA",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        gap: "12px",
                      }}
                    >
                      <strong style={{ fontSize: "15px", color: "#1F246C" }}>
                        {t("Responsive")}
                        <Tip label={ta("Uitleg")}>{t("Je site past zich automatisch aan elk scherm aan: telefoon, tablet en laptop.")}</Tip>
                      </strong>
                      <span style={{ flexShrink: "0", display: "inline-flex" }}>
                        <span
                          aria-hidden="true"
                          style={{
                            width: "32px",
                            height: "32px",
                            borderRadius: "50%",
                            background: "#EFE8FD",
                            color: "#8639FA",
                            display: "inline-flex",
                            alignItems: "center",
                            justifyContent: "center",
                          }}
                        >
                          <svg
                            width="16"
                            height="16"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2.6"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          >
                            <path d="M5 12.5l4.5 4.5L19 7.5"></path>
                          </svg>
                        </span>
                        <span
                          className="sr-only"
                          style={{ position: "absolute", width: "1px", height: "1px", overflow: "hidden", clip: "rect(0 0 0 0)" }}
                        >
                          {t("Inbegrepen")}
                        </span>
                      </span>
                    </div>
                    <div
                      style={{ padding: "16px 24px", borderTop: "1px solid #E4E6EA", display: "flex", flexDirection: "column", gap: "4px" }}
                    >
                      <strong style={{ fontSize: "13px", fontWeight: "600", color: "#5A6273" }}>
                        {t("E-mailmarketingintegratie")}
                        <Tip label={ta("Uitleg")}>
                          {t("Je site koppelen aan je e-mailprogramma, zodat inschrijvingen en klanten er automatisch in komen.")}
                        </Tip>
                      </strong>
                      <span style={{ fontSize: "15px", fontWeight: "700", color: "#1F246C" }}>
                        {t("Klaviyo of ActiveCampaign (basis)")}
                      </span>
                    </div>
                    <div
                      style={{ padding: "16px 24px", borderTop: "1px solid #E4E6EA", display: "flex", flexDirection: "column", gap: "4px" }}
                    >
                      <strong style={{ fontSize: "13px", fontWeight: "600", color: "#5A6273" }}>{t("Geschreven content")}</strong>
                      <span style={{ fontSize: "15px", fontWeight: "700", color: "#1F246C" }}>
                        {t("Door AI geschreven, op basis van jouw input")}
                      </span>
                    </div>
                    <div
                      style={{ padding: "16px 24px", borderTop: "1px solid #E4E6EA", display: "flex", flexDirection: "column", gap: "4px" }}
                    >
                      <strong style={{ fontSize: "13px", fontWeight: "600", color: "#5A6273" }}>{t("Algemene voorwaarden")}</strong>
                      <span style={{ fontSize: "15px", fontWeight: "700", color: "#1F246C" }}>{t("Maatwerk door onze jurist")}</span>
                    </div>
                    <div
                      style={{ padding: "16px 24px", borderTop: "1px solid #E4E6EA", display: "flex", flexDirection: "column", gap: "4px" }}
                    >
                      <strong style={{ fontSize: "13px", fontWeight: "600", color: "#5A6273" }}>{t("Privacybeleid")}</strong>
                      <span style={{ fontSize: "15px", fontWeight: "700", color: "#1F246C" }}>{t("Maatwerk door onze jurist")}</span>
                    </div>
                    <div
                      style={{ padding: "16px 24px", borderTop: "1px solid #E4E6EA", display: "flex", flexDirection: "column", gap: "4px" }}
                    >
                      <strong style={{ fontSize: "13px", fontWeight: "600", color: "#5A6273" }}>{t("Retour- en garantiebeleid")}</strong>
                      <span style={{ fontSize: "15px", fontWeight: "700", color: "#1F246C" }}>{t("Maatwerk door onze jurist")}</span>
                    </div>
                    <div
                      style={{ padding: "16px 24px", borderTop: "1px solid #E4E6EA", display: "flex", flexDirection: "column", gap: "4px" }}
                    >
                      <strong style={{ fontSize: "13px", fontWeight: "600", color: "#5A6273" }}>{t("Social-media-accounts")}</strong>
                      <span style={{ fontSize: "15px", fontWeight: "700", color: "#1F246C" }}>{t("Klant levert aan")}</span>
                    </div>
                    <div
                      style={{ padding: "16px 24px", borderTop: "1px solid #E4E6EA", display: "flex", flexDirection: "column", gap: "4px" }}
                    >
                      <strong style={{ fontSize: "13px", fontWeight: "600", color: "#5A6273" }}>
                        {t("Cookiebot (indien nodig)")}
                        <Tip label={ta("Uitleg")}>
                          {t(
                            "Regelt de cookiemelding en de toestemming van bezoekers. Nodig als je site cookies plaatst voor bijvoorbeeld statistieken of advertenties.",
                          )}
                        </Tip>
                      </strong>
                      <span style={{ fontSize: "15px", fontWeight: "700", color: "#1F246C" }}>{t("€7 per maand")}</span>
                    </div>
                    <div
                      style={{ padding: "16px 24px", borderTop: "1px solid #E4E6EA", display: "flex", flexDirection: "column", gap: "4px" }}
                    >
                      <strong style={{ fontSize: "13px", fontWeight: "600", color: "#5A6273" }}>
                        {t("Domeinregistratie (verplicht)")}
                        <Tip label={ta("Uitleg")}>{t("Het vastleggen van je webadres, zoals jouwbedrijf.nl.")}</Tip>
                      </strong>
                      <span style={{ fontSize: "15px", fontWeight: "700", color: "#1F246C" }}>{t("Afhankelijk van domeinnaam")}</span>
                    </div>
                    <div
                      style={{ padding: "16px 24px", borderTop: "1px solid #E4E6EA", display: "flex", flexDirection: "column", gap: "4px" }}
                    >
                      <strong style={{ fontSize: "13px", fontWeight: "600", color: "#5A6273" }}>
                        {t("Hosting")}
                        <Tip label={ta("Uitleg")}>{t("De server waarop je website draait, zodat hij altijd online is.")}</Tip>
                      </strong>
                      <span style={{ fontSize: "15px", fontWeight: "700", color: "#1F246C" }}>
                        <a
                          href={href("DienstHosting")}
                          className="about-link"
                          style={{ display: "inline-flex", alignItems: "center", gap: "8px", color: "inherit", textDecoration: "none" }}
                        >
                          <span className="l2-txt">{t("Afhankelijk van hostingpakket")}</span>
                          <span
                            className="svc-arrow"
                            aria-hidden="true"
                            style={{
                              flexShrink: "0",
                              width: "28px",
                              height: "28px",
                              borderRadius: "999px",
                              border: "1px solid #D5DAE3",
                              display: "inline-flex",
                              alignItems: "center",
                              justifyContent: "center",
                            }}
                          >
                            <svg
                              width="13"
                              height="13"
                              viewBox="0 0 24 24"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="2.2"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            >
                              <path d="M5 12h14M13 6l6 6-6 6"></path>
                            </svg>
                          </span>
                        </a>
                      </span>
                    </div>
                    <div
                      style={{ padding: "16px 24px", borderTop: "1px solid #E4E6EA", display: "flex", flexDirection: "column", gap: "4px" }}
                    >
                      <strong style={{ fontSize: "13px", fontWeight: "600", color: "#5A6273" }}>{t("Levertijd")}</strong>
                      <span style={{ fontSize: "15px", fontWeight: "700", color: "#1F246C" }}>{t("Vanaf 2 maanden*")}</span>
                    </div>
                    <div
                      style={{ padding: "16px 24px", borderTop: "1px solid #E4E6EA", display: "flex", flexDirection: "column", gap: "4px" }}
                    >
                      <strong style={{ fontSize: "13px", fontWeight: "600", color: "#5A6273" }}>{t("Meerwerk")}</strong>
                      <span style={{ fontSize: "15px", fontWeight: "700", color: "#1F246C" }}>{t("€130 p/uur")}</span>
                    </div>
                  </div>
                </div>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "16px" }}>
                  <button
                    type="button"
                    className="gal-btn"
                    aria-label={ta("Vorig pakket")}
                    onClick={h.tfmPrev}
                    style={{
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
                      opacity: h.tfmPrevOp,
                    }}
                  >
                    <svg
                      width="20"
                      height="20"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M19 12H5"></path>
                      <path d="M11 6l-6 6 6 6"></path>
                    </svg>
                  </button>
                  <span
                    translate="no"
                    aria-live="polite"
                    style={{ minWidth: "48px", textAlign: "center", fontSize: "15px", fontWeight: "600", color: "#1F246C" }}
                  >
                    {h.tfmCounter}
                  </span>
                  <button
                    type="button"
                    className="gal-btn"
                    aria-label={ta("Volgend pakket")}
                    onClick={h.tfmNext}
                    style={{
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
                      opacity: h.tfmNextOp,
                    }}
                  >
                    <svg
                      width="20"
                      height="20"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M5 12h14"></path>
                      <path d="M13 6l6 6-6 6"></path>
                    </svg>
                  </button>
                </div>
              </div>
            </>
          )}
          {h.wdIsShop && (
            <>
              <div className="tf-scroll" style={{ width: "100%", maxWidth: "1200px", margin: "0 auto", paddingTop: "16px" }}>
                <div
                  className="tf-table tf-combo"
                  data-sel={h.tfmPlan}
                  style={{ background: "transparent", borderRadius: "24px", overflow: "visible" }}
                >
                  <div
                    className="tf-row tf-cardrow"
                    style={{ display: "grid", gridTemplateColumns: "minmax(0, 1.6fr) repeat(3, minmax(0, 1fr))", alignItems: "stretch" }}
                  >
                    <div></div>
                    <div className="tf-pcell" style={{ display: "flex" }}>
                      <div
                        style={{
                          position: "relative",
                          background: "#FFFFFF",
                          color: "#1F246C",
                          borderRadius: "24px 24px 0 0",
                          padding: "40px 24px 28px",
                          height: "100%",
                          width: "100%",
                          boxSizing: "border-box",
                          display: "flex",
                          flexDirection: "column",
                          alignItems: "center",
                          textAlign: "center",
                          gap: "8px",
                        }}
                      >
                        <h3
                          className="tf-pname"
                          translate="no"
                          style={{
                            margin: "0",
                            fontFamily: "var(--font-display)",
                            fontWeight: "700",
                            fontSize: "34px",
                            lineHeight: "1.05",
                            color: "inherit",
                          }}
                        >
                          {"Basic"}
                        </h3>
                        <span style={{ fontSize: "13px", fontWeight: "600", color: "#5A6273", marginTop: "16px" }}>{t("vanaf")}</span>
                        <span
                          className="tf-price"
                          style={{
                            fontFamily: "var(--font-display)",
                            fontWeight: "700",
                            fontSize: "56px",
                            lineHeight: "1",
                            letterSpacing: "-0.02em",
                            marginTop: "4px",
                            color: "inherit",
                          }}
                        >
                          {t("€4.497")}
                        </span>
                        <span className="tf-pm" style={{ fontSize: "14px", fontWeight: "600", color: "#5A6273" }}>
                          {t("eenmalig, ex. btw")}
                        </span>
                        <div style={{ marginTop: "auto", paddingTop: "24px", width: "100%" }}>
                          <a
                            href="https://calendly.com/vrijblijvendgesprek/"
                            target="_blank"
                            rel="noopener"
                            className="k3-out"
                            style={{
                              background: "transparent",
                              color: "#1F246C",
                              border: "1px solid #1F246C",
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
                            }}
                          >
                            {t("Plan je groeigesprek")}
                            <svg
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
                              <path d="M5 12h14M13 6l6 6-6 6"></path>
                            </svg>
                          </a>
                        </div>
                      </div>
                    </div>
                    <div className="tf-pcell" style={{ display: "flex" }}>
                      <div
                        style={{
                          position: "relative",
                          background: "linear-gradient(160deg, #8639FA 0%, #0F8AE5 100%)",
                          color: "#FFFFFF",
                          borderRadius: "24px 24px 0 0",
                          padding: "40px 24px 28px",
                          height: "100%",
                          width: "100%",
                          boxSizing: "border-box",
                          display: "flex",
                          flexDirection: "column",
                          alignItems: "center",
                          textAlign: "center",
                          gap: "8px",
                        }}
                      >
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
                          {t("Meest gekozen")}
                        </span>
                        <h3
                          className="tf-pname"
                          translate="no"
                          style={{
                            margin: "0",
                            fontFamily: "var(--font-display)",
                            fontWeight: "700",
                            fontSize: "34px",
                            lineHeight: "1.05",
                            color: "inherit",
                          }}
                        >
                          {"Standard"}
                        </h3>
                        <span style={{ fontSize: "13px", fontWeight: "600", color: "#E6E9F8", marginTop: "16px" }}>{t("vanaf")}</span>
                        <span
                          className="tf-price"
                          style={{
                            fontFamily: "var(--font-display)",
                            fontWeight: "700",
                            fontSize: "56px",
                            lineHeight: "1",
                            letterSpacing: "-0.02em",
                            marginTop: "4px",
                            color: "inherit",
                          }}
                        >
                          {t("€6.997")}
                        </span>
                        <span className="tf-pm" style={{ fontSize: "14px", fontWeight: "600", color: "#E6E9F8" }}>
                          {t("eenmalig, ex. btw")}
                        </span>
                        <div style={{ marginTop: "auto", paddingTop: "24px", width: "100%" }}>
                          <a
                            href="https://calendly.com/vrijblijvendgesprek/"
                            target="_blank"
                            rel="noopener"
                            className="tf-k4"
                            style={{
                              background: "#FFFFFF",
                              color: "#1F246C",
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
                            }}
                          >
                            {t("Plan je groeigesprek")}
                            <svg
                              className="tf-k4a"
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
                              <path d="M5 12h14M13 6l6 6-6 6"></path>
                            </svg>
                          </a>
                        </div>
                      </div>
                    </div>
                    <div className="tf-pcell" style={{ display: "flex" }}>
                      <div
                        style={{
                          position: "relative",
                          background: "#FFFFFF",
                          color: "#1F246C",
                          borderRadius: "24px 24px 0 0",
                          padding: "40px 24px 28px",
                          height: "100%",
                          width: "100%",
                          boxSizing: "border-box",
                          display: "flex",
                          flexDirection: "column",
                          alignItems: "center",
                          textAlign: "center",
                          gap: "8px",
                        }}
                      >
                        <h3
                          className="tf-pname"
                          translate="no"
                          style={{
                            margin: "0",
                            fontFamily: "var(--font-display)",
                            fontWeight: "700",
                            fontSize: "34px",
                            lineHeight: "1.05",
                            color: "inherit",
                          }}
                        >
                          {"Premium"}
                        </h3>
                        <span style={{ fontSize: "13px", fontWeight: "600", color: "#5A6273", marginTop: "16px" }}>{t("vanaf")}</span>
                        <span
                          className="tf-price"
                          style={{
                            fontFamily: "var(--font-display)",
                            fontWeight: "700",
                            fontSize: "56px",
                            lineHeight: "1",
                            letterSpacing: "-0.02em",
                            marginTop: "4px",
                            color: "inherit",
                          }}
                        >
                          {t("€9.997")}
                        </span>
                        <span className="tf-pm" style={{ fontSize: "14px", fontWeight: "600", color: "#5A6273" }}>
                          {t("eenmalig, ex. btw")}
                        </span>
                        <div style={{ marginTop: "auto", paddingTop: "24px", width: "100%" }}>
                          <a
                            href="https://calendly.com/vrijblijvendgesprek/"
                            target="_blank"
                            rel="noopener"
                            className="k3-out"
                            style={{
                              background: "transparent",
                              color: "#1F246C",
                              border: "1px solid #1F246C",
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
                            }}
                          >
                            {t("Plan je groeigesprek")}
                            <svg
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
                              <path d="M5 12h14M13 6l6 6-6 6"></path>
                            </svg>
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div
                    className="tf-row"
                    style={{
                      display: "grid",
                      gridTemplateColumns: "minmax(0, 1.6fr) repeat(3, minmax(0, 1fr))",
                      borderTop: "1px solid #E4E6EA",
                    }}
                  >
                    <div style={{ padding: "20px 24px", display: "flex", alignItems: "center" }}>
                      <strong style={{ fontSize: "15px", color: "#1F246C" }}>{t("Ontwerp")}</strong>
                    </div>
                    <div
                      className="tf-cell"
                      data-plan="0"
                      style={{
                        borderLeft: "1px solid #E4E6EA",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        textAlign: "center",
                        padding: "20px 12px",
                        fontSize: "14px",
                        fontWeight: "600",
                        color: "#1F246C",
                      }}
                    >
                      {t("Op basis van bestaand theme")}
                    </div>
                    <div
                      className="tf-cell"
                      data-plan="1"
                      style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        textAlign: "center",
                        padding: "20px 12px",
                        fontSize: "14px",
                        fontWeight: "600",
                        color: "#1F246C",
                        background: "#F6F2FF",
                      }}
                    >
                      {t("Volledig op maat")}
                    </div>
                    <div
                      className="tf-cell"
                      data-plan="2"
                      style={{
                        borderLeft: "1px solid #E4E6EA",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        textAlign: "center",
                        padding: "20px 12px",
                        fontSize: "14px",
                        fontWeight: "600",
                        color: "#1F246C",
                      }}
                    >
                      {t("Volledig op maat, op basis van huisstijlhandboek")}
                    </div>
                  </div>
                  <div
                    className="tf-row"
                    style={{
                      display: "grid",
                      gridTemplateColumns: "minmax(0, 1.6fr) repeat(3, minmax(0, 1fr))",
                      borderTop: "1px solid #E4E6EA",
                    }}
                  >
                    <div style={{ padding: "20px 24px", display: "flex", alignItems: "center" }}>
                      <strong style={{ fontSize: "15px", color: "#1F246C" }}>{t("Shopify-setup en configuratie")}</strong>
                    </div>
                    <div
                      className="tf-cell"
                      data-plan="0"
                      style={{
                        borderLeft: "1px solid #E4E6EA",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        textAlign: "center",
                        padding: "20px 12px",
                        fontSize: "14px",
                        fontWeight: "600",
                        color: "#1F246C",
                      }}
                    >
                      <span
                        aria-hidden="true"
                        style={{
                          width: "36px",
                          height: "36px",
                          borderRadius: "50%",
                          background: "#EFE8FD",
                          color: "#8639FA",
                          display: "inline-flex",
                          alignItems: "center",
                          justifyContent: "center",
                        }}
                      >
                        <svg
                          width="16"
                          height="16"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2.6"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <path d="M5 12.5l4.5 4.5L19 7.5"></path>
                        </svg>
                      </span>
                      <span
                        className="sr-only"
                        style={{ position: "absolute", width: "1px", height: "1px", overflow: "hidden", clip: "rect(0 0 0 0)" }}
                      >
                        {t("Inbegrepen")}
                      </span>
                    </div>
                    <div
                      className="tf-cell"
                      data-plan="1"
                      style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        textAlign: "center",
                        padding: "20px 12px",
                        fontSize: "14px",
                        fontWeight: "600",
                        color: "#1F246C",
                        background: "#F6F2FF",
                      }}
                    >
                      <span
                        aria-hidden="true"
                        style={{
                          width: "36px",
                          height: "36px",
                          borderRadius: "50%",
                          background: "#EFE8FD",
                          color: "#8639FA",
                          display: "inline-flex",
                          alignItems: "center",
                          justifyContent: "center",
                        }}
                      >
                        <svg
                          width="16"
                          height="16"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2.6"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <path d="M5 12.5l4.5 4.5L19 7.5"></path>
                        </svg>
                      </span>
                      <span
                        className="sr-only"
                        style={{ position: "absolute", width: "1px", height: "1px", overflow: "hidden", clip: "rect(0 0 0 0)" }}
                      >
                        {t("Inbegrepen")}
                      </span>
                    </div>
                    <div
                      className="tf-cell"
                      data-plan="2"
                      style={{
                        borderLeft: "1px solid #E4E6EA",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        textAlign: "center",
                        padding: "20px 12px",
                        fontSize: "14px",
                        fontWeight: "600",
                        color: "#1F246C",
                      }}
                    >
                      {t("Incl. geavanceerde instellingen")}
                    </div>
                  </div>
                  <div
                    className="tf-row"
                    style={{
                      display: "grid",
                      gridTemplateColumns: "minmax(0, 1.6fr) repeat(3, minmax(0, 1fr))",
                      borderTop: "1px solid #E4E6EA",
                    }}
                  >
                    <div style={{ padding: "20px 24px", display: "flex", alignItems: "center" }}>
                      <strong style={{ fontSize: "15px", color: "#1F246C" }}>
                        {t("Producten toevoegen")}
                        <Tip label={ta("Uitleg")}>
                          {t("API, CSV en JSON zijn manieren om al je productgegevens in één keer te importeren.")}
                        </Tip>
                      </strong>
                    </div>
                    <div
                      className="tf-cell"
                      data-plan="0"
                      style={{
                        borderLeft: "1px solid #E4E6EA",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        textAlign: "center",
                        padding: "20px 12px",
                        fontSize: "14px",
                        fontWeight: "600",
                        color: "#1F246C",
                      }}
                    >
                      {t("Klant vult zelf in (met uitleg)")}
                    </div>
                    <div
                      className="tf-cell"
                      data-plan="1"
                      style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        textAlign: "center",
                        padding: "20px 12px",
                        fontSize: "14px",
                        fontWeight: "600",
                        color: "#1F246C",
                        background: "#F6F2FF",
                      }}
                    >
                      {t("Tot 50 (import via API of CSV/JSON)")}
                      <Tip label={ta("Uitleg")} plain>
                        {t(
                          "API: een koppeling waarmee twee systemen automatisch gegevens uitwisselen, bijvoorbeeld je voorraad en je webshop.",
                        )}
                      </Tip>
                    </div>
                    <div
                      className="tf-cell"
                      data-plan="2"
                      style={{
                        borderLeft: "1px solid #E4E6EA",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        textAlign: "center",
                        padding: "20px 12px",
                        fontSize: "14px",
                        fontWeight: "600",
                        color: "#1F246C",
                      }}
                    >
                      {t("Tot 100+ (import via API of CSV/JSON)")}
                    </div>
                  </div>
                  <div
                    className="tf-row"
                    style={{
                      display: "grid",
                      gridTemplateColumns: "minmax(0, 1.6fr) repeat(3, minmax(0, 1fr))",
                      borderTop: "1px solid #E4E6EA",
                    }}
                  >
                    <div style={{ padding: "20px 24px", display: "flex", alignItems: "center" }}>
                      <strong style={{ fontSize: "15px", color: "#1F246C" }}>
                        {t("SSL-certificaat")}
                        <Tip label={ta("Uitleg")}>{t("Zorgt voor een beveiligde verbinding: het slotje in de browser.")}</Tip>
                      </strong>
                    </div>
                    <div
                      className="tf-cell"
                      data-plan="0"
                      style={{
                        borderLeft: "1px solid #E4E6EA",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        textAlign: "center",
                        padding: "20px 12px",
                        fontSize: "14px",
                        fontWeight: "600",
                        color: "#1F246C",
                      }}
                    >
                      <span
                        aria-hidden="true"
                        style={{
                          width: "36px",
                          height: "36px",
                          borderRadius: "50%",
                          background: "#EFE8FD",
                          color: "#8639FA",
                          display: "inline-flex",
                          alignItems: "center",
                          justifyContent: "center",
                        }}
                      >
                        <svg
                          width="16"
                          height="16"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2.6"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <path d="M5 12.5l4.5 4.5L19 7.5"></path>
                        </svg>
                      </span>
                      <span
                        className="sr-only"
                        style={{ position: "absolute", width: "1px", height: "1px", overflow: "hidden", clip: "rect(0 0 0 0)" }}
                      >
                        {t("Inbegrepen")}
                      </span>
                    </div>
                    <div
                      className="tf-cell"
                      data-plan="1"
                      style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        textAlign: "center",
                        padding: "20px 12px",
                        fontSize: "14px",
                        fontWeight: "600",
                        color: "#1F246C",
                        background: "#F6F2FF",
                      }}
                    >
                      <span
                        aria-hidden="true"
                        style={{
                          width: "36px",
                          height: "36px",
                          borderRadius: "50%",
                          background: "#EFE8FD",
                          color: "#8639FA",
                          display: "inline-flex",
                          alignItems: "center",
                          justifyContent: "center",
                        }}
                      >
                        <svg
                          width="16"
                          height="16"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2.6"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <path d="M5 12.5l4.5 4.5L19 7.5"></path>
                        </svg>
                      </span>
                      <span
                        className="sr-only"
                        style={{ position: "absolute", width: "1px", height: "1px", overflow: "hidden", clip: "rect(0 0 0 0)" }}
                      >
                        {t("Inbegrepen")}
                      </span>
                    </div>
                    <div
                      className="tf-cell"
                      data-plan="2"
                      style={{
                        borderLeft: "1px solid #E4E6EA",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        textAlign: "center",
                        padding: "20px 12px",
                        fontSize: "14px",
                        fontWeight: "600",
                        color: "#1F246C",
                      }}
                    >
                      <span
                        aria-hidden="true"
                        style={{
                          width: "36px",
                          height: "36px",
                          borderRadius: "50%",
                          background: "#EFE8FD",
                          color: "#8639FA",
                          display: "inline-flex",
                          alignItems: "center",
                          justifyContent: "center",
                        }}
                      >
                        <svg
                          width="16"
                          height="16"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2.6"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <path d="M5 12.5l4.5 4.5L19 7.5"></path>
                        </svg>
                      </span>
                      <span
                        className="sr-only"
                        style={{ position: "absolute", width: "1px", height: "1px", overflow: "hidden", clip: "rect(0 0 0 0)" }}
                      >
                        {t("Inbegrepen")}
                      </span>
                    </div>
                  </div>
                  <div
                    className="tf-row"
                    style={{
                      display: "grid",
                      gridTemplateColumns: "minmax(0, 1.6fr) repeat(3, minmax(0, 1fr))",
                      borderTop: "1px solid #E4E6EA",
                    }}
                  >
                    <div style={{ padding: "20px 24px", display: "flex", alignItems: "center" }}>
                      <strong style={{ fontSize: "15px", color: "#1F246C" }}>
                        {t("Betaal- en verzendmethodes instellen")}
                        <Tip label={ta("Uitleg")}>
                          {t("Mollie en Stripe zijn betaalproviders: daarmee betalen klanten veilig met iDEAL, creditcard en meer.")}
                        </Tip>
                      </strong>
                    </div>
                    <div
                      className="tf-cell"
                      data-plan="0"
                      style={{
                        borderLeft: "1px solid #E4E6EA",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        textAlign: "center",
                        padding: "20px 12px",
                        fontSize: "14px",
                        fontWeight: "600",
                        color: "#1F246C",
                      }}
                    >
                      {t("Mollie of Stripe")}
                    </div>
                    <div
                      className="tf-cell"
                      data-plan="1"
                      style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        textAlign: "center",
                        padding: "20px 12px",
                        fontSize: "14px",
                        fontWeight: "600",
                        color: "#1F246C",
                        background: "#F6F2FF",
                      }}
                    >
                      {t("Mollie of Stripe")}
                    </div>
                    <div
                      className="tf-cell"
                      data-plan="2"
                      style={{
                        borderLeft: "1px solid #E4E6EA",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        textAlign: "center",
                        padding: "20px 12px",
                        fontSize: "14px",
                        fontWeight: "600",
                        color: "#1F246C",
                      }}
                    >
                      {t("Mollie of Stripe")}
                    </div>
                  </div>
                  <div
                    className="tf-row"
                    style={{
                      display: "grid",
                      gridTemplateColumns: "minmax(0, 1.6fr) repeat(3, minmax(0, 1fr))",
                      borderTop: "1px solid #E4E6EA",
                    }}
                  >
                    <div style={{ padding: "20px 24px", display: "flex", alignItems: "center" }}>
                      <strong style={{ fontSize: "15px", color: "#1F246C" }}>
                        {t("Basis-SEO")}
                        <Tip label={ta("Uitleg")}>
                          {t("SEO: zorgen dat Google je pagina's goed begrijpt en vindt. Performance: je site laadt snel.")}
                        </Tip>{" "}
                        {t("en performance-optimalisatie")}
                      </strong>
                    </div>
                    <div
                      className="tf-cell"
                      data-plan="0"
                      style={{
                        borderLeft: "1px solid #E4E6EA",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        textAlign: "center",
                        padding: "20px 12px",
                        fontSize: "14px",
                        fontWeight: "600",
                        color: "#1F246C",
                      }}
                    >
                      <span
                        aria-hidden="true"
                        style={{
                          width: "36px",
                          height: "36px",
                          borderRadius: "50%",
                          background: "#EFE8FD",
                          color: "#8639FA",
                          display: "inline-flex",
                          alignItems: "center",
                          justifyContent: "center",
                        }}
                      >
                        <svg
                          width="16"
                          height="16"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2.6"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <path d="M5 12.5l4.5 4.5L19 7.5"></path>
                        </svg>
                      </span>
                      <span
                        className="sr-only"
                        style={{ position: "absolute", width: "1px", height: "1px", overflow: "hidden", clip: "rect(0 0 0 0)" }}
                      >
                        {t("Inbegrepen")}
                      </span>
                    </div>
                    <div
                      className="tf-cell"
                      data-plan="1"
                      style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        textAlign: "center",
                        padding: "20px 12px",
                        fontSize: "14px",
                        fontWeight: "600",
                        color: "#1F246C",
                        background: "#F6F2FF",
                      }}
                    >
                      <span
                        aria-hidden="true"
                        style={{
                          width: "36px",
                          height: "36px",
                          borderRadius: "50%",
                          background: "#EFE8FD",
                          color: "#8639FA",
                          display: "inline-flex",
                          alignItems: "center",
                          justifyContent: "center",
                        }}
                      >
                        <svg
                          width="16"
                          height="16"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2.6"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <path d="M5 12.5l4.5 4.5L19 7.5"></path>
                        </svg>
                      </span>
                      <span
                        className="sr-only"
                        style={{ position: "absolute", width: "1px", height: "1px", overflow: "hidden", clip: "rect(0 0 0 0)" }}
                      >
                        {t("Inbegrepen")}
                      </span>
                    </div>
                    <div
                      className="tf-cell"
                      data-plan="2"
                      style={{
                        borderLeft: "1px solid #E4E6EA",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        textAlign: "center",
                        padding: "20px 12px",
                        fontSize: "14px",
                        fontWeight: "600",
                        color: "#1F246C",
                      }}
                    >
                      <span
                        aria-hidden="true"
                        style={{
                          width: "36px",
                          height: "36px",
                          borderRadius: "50%",
                          background: "#EFE8FD",
                          color: "#8639FA",
                          display: "inline-flex",
                          alignItems: "center",
                          justifyContent: "center",
                        }}
                      >
                        <svg
                          width="16"
                          height="16"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2.6"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <path d="M5 12.5l4.5 4.5L19 7.5"></path>
                        </svg>
                      </span>
                      <span
                        className="sr-only"
                        style={{ position: "absolute", width: "1px", height: "1px", overflow: "hidden", clip: "rect(0 0 0 0)" }}
                      >
                        {t("Inbegrepen")}
                      </span>
                    </div>
                  </div>
                  <div
                    className="tf-row"
                    style={{
                      display: "grid",
                      gridTemplateColumns: "minmax(0, 1.6fr) repeat(3, minmax(0, 1fr))",
                      borderTop: "1px solid #E4E6EA",
                    }}
                  >
                    <div style={{ padding: "20px 24px", display: "flex", alignItems: "center" }}>
                      <strong style={{ fontSize: "15px", color: "#1F246C" }}>
                        {t("Mobile first design")}
                        <Tip label={ta("Uitleg")}>
                          {t("We ontwerpen eerst voor de telefoon, omdat de meeste bezoekers daar binnenkomen.")}
                        </Tip>
                      </strong>
                    </div>
                    <div
                      className="tf-cell"
                      data-plan="0"
                      style={{
                        borderLeft: "1px solid #E4E6EA",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        textAlign: "center",
                        padding: "20px 12px",
                        fontSize: "14px",
                        fontWeight: "600",
                        color: "#1F246C",
                      }}
                    >
                      <span
                        aria-hidden="true"
                        style={{
                          width: "36px",
                          height: "36px",
                          borderRadius: "50%",
                          background: "#EFE8FD",
                          color: "#8639FA",
                          display: "inline-flex",
                          alignItems: "center",
                          justifyContent: "center",
                        }}
                      >
                        <svg
                          width="16"
                          height="16"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2.6"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <path d="M5 12.5l4.5 4.5L19 7.5"></path>
                        </svg>
                      </span>
                      <span
                        className="sr-only"
                        style={{ position: "absolute", width: "1px", height: "1px", overflow: "hidden", clip: "rect(0 0 0 0)" }}
                      >
                        {t("Inbegrepen")}
                      </span>
                    </div>
                    <div
                      className="tf-cell"
                      data-plan="1"
                      style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        textAlign: "center",
                        padding: "20px 12px",
                        fontSize: "14px",
                        fontWeight: "600",
                        color: "#1F246C",
                        background: "#F6F2FF",
                      }}
                    >
                      <span
                        aria-hidden="true"
                        style={{
                          width: "36px",
                          height: "36px",
                          borderRadius: "50%",
                          background: "#EFE8FD",
                          color: "#8639FA",
                          display: "inline-flex",
                          alignItems: "center",
                          justifyContent: "center",
                        }}
                      >
                        <svg
                          width="16"
                          height="16"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2.6"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <path d="M5 12.5l4.5 4.5L19 7.5"></path>
                        </svg>
                      </span>
                      <span
                        className="sr-only"
                        style={{ position: "absolute", width: "1px", height: "1px", overflow: "hidden", clip: "rect(0 0 0 0)" }}
                      >
                        {t("Inbegrepen")}
                      </span>
                    </div>
                    <div
                      className="tf-cell"
                      data-plan="2"
                      style={{
                        borderLeft: "1px solid #E4E6EA",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        textAlign: "center",
                        padding: "20px 12px",
                        fontSize: "14px",
                        fontWeight: "600",
                        color: "#1F246C",
                      }}
                    >
                      <span
                        aria-hidden="true"
                        style={{
                          width: "36px",
                          height: "36px",
                          borderRadius: "50%",
                          background: "#EFE8FD",
                          color: "#8639FA",
                          display: "inline-flex",
                          alignItems: "center",
                          justifyContent: "center",
                        }}
                      >
                        <svg
                          width="16"
                          height="16"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2.6"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <path d="M5 12.5l4.5 4.5L19 7.5"></path>
                        </svg>
                      </span>
                      <span
                        className="sr-only"
                        style={{ position: "absolute", width: "1px", height: "1px", overflow: "hidden", clip: "rect(0 0 0 0)" }}
                      >
                        {t("Inbegrepen")}
                      </span>
                    </div>
                  </div>
                  <div
                    className="tf-row"
                    style={{
                      display: "grid",
                      gridTemplateColumns: "minmax(0, 1.6fr) repeat(3, minmax(0, 1fr))",
                      borderTop: "1px solid #E4E6EA",
                    }}
                  >
                    <div style={{ padding: "20px 24px", display: "flex", alignItems: "center" }}>
                      <strong style={{ fontSize: "15px", color: "#1F246C" }}>
                        {t("Responsive")}
                        <Tip label={ta("Uitleg")}>{t("Je site past zich automatisch aan elk scherm aan: telefoon, tablet en laptop.")}</Tip>
                      </strong>
                    </div>
                    <div
                      className="tf-cell"
                      data-plan="0"
                      style={{
                        borderLeft: "1px solid #E4E6EA",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        textAlign: "center",
                        padding: "20px 12px",
                        fontSize: "14px",
                        fontWeight: "600",
                        color: "#1F246C",
                      }}
                    >
                      <span
                        aria-hidden="true"
                        style={{
                          width: "36px",
                          height: "36px",
                          borderRadius: "50%",
                          background: "#EFE8FD",
                          color: "#8639FA",
                          display: "inline-flex",
                          alignItems: "center",
                          justifyContent: "center",
                        }}
                      >
                        <svg
                          width="16"
                          height="16"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2.6"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <path d="M5 12.5l4.5 4.5L19 7.5"></path>
                        </svg>
                      </span>
                      <span
                        className="sr-only"
                        style={{ position: "absolute", width: "1px", height: "1px", overflow: "hidden", clip: "rect(0 0 0 0)" }}
                      >
                        {t("Inbegrepen")}
                      </span>
                    </div>
                    <div
                      className="tf-cell"
                      data-plan="1"
                      style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        textAlign: "center",
                        padding: "20px 12px",
                        fontSize: "14px",
                        fontWeight: "600",
                        color: "#1F246C",
                        background: "#F6F2FF",
                      }}
                    >
                      <span
                        aria-hidden="true"
                        style={{
                          width: "36px",
                          height: "36px",
                          borderRadius: "50%",
                          background: "#EFE8FD",
                          color: "#8639FA",
                          display: "inline-flex",
                          alignItems: "center",
                          justifyContent: "center",
                        }}
                      >
                        <svg
                          width="16"
                          height="16"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2.6"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <path d="M5 12.5l4.5 4.5L19 7.5"></path>
                        </svg>
                      </span>
                      <span
                        className="sr-only"
                        style={{ position: "absolute", width: "1px", height: "1px", overflow: "hidden", clip: "rect(0 0 0 0)" }}
                      >
                        {t("Inbegrepen")}
                      </span>
                    </div>
                    <div
                      className="tf-cell"
                      data-plan="2"
                      style={{
                        borderLeft: "1px solid #E4E6EA",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        textAlign: "center",
                        padding: "20px 12px",
                        fontSize: "14px",
                        fontWeight: "600",
                        color: "#1F246C",
                      }}
                    >
                      <span
                        aria-hidden="true"
                        style={{
                          width: "36px",
                          height: "36px",
                          borderRadius: "50%",
                          background: "#EFE8FD",
                          color: "#8639FA",
                          display: "inline-flex",
                          alignItems: "center",
                          justifyContent: "center",
                        }}
                      >
                        <svg
                          width="16"
                          height="16"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2.6"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <path d="M5 12.5l4.5 4.5L19 7.5"></path>
                        </svg>
                      </span>
                      <span
                        className="sr-only"
                        style={{ position: "absolute", width: "1px", height: "1px", overflow: "hidden", clip: "rect(0 0 0 0)" }}
                      >
                        {t("Inbegrepen")}
                      </span>
                    </div>
                  </div>
                  <div
                    className="tf-row"
                    style={{
                      display: "grid",
                      gridTemplateColumns: "minmax(0, 1.6fr) repeat(3, minmax(0, 1fr))",
                      borderTop: "1px solid #E4E6EA",
                    }}
                  >
                    <div style={{ padding: "20px 24px", display: "flex", alignItems: "center" }}>
                      <strong style={{ fontSize: "15px", color: "#1F246C" }}>{t("Correcties en verbeteringen")}</strong>
                    </div>
                    <div
                      className="tf-cell"
                      data-plan="0"
                      style={{
                        borderLeft: "1px solid #E4E6EA",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        textAlign: "center",
                        padding: "20px 12px",
                        fontSize: "14px",
                        fontWeight: "600",
                        color: "#1F246C",
                      }}
                    >
                      {t("Tot 1 week na oplevering")}
                    </div>
                    <div
                      className="tf-cell"
                      data-plan="1"
                      style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        textAlign: "center",
                        padding: "20px 12px",
                        fontSize: "14px",
                        fontWeight: "600",
                        color: "#1F246C",
                        background: "#F6F2FF",
                      }}
                    >
                      {t("Tot 2 weken na oplevering")}
                    </div>
                    <div
                      className="tf-cell"
                      data-plan="2"
                      style={{
                        borderLeft: "1px solid #E4E6EA",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        textAlign: "center",
                        padding: "20px 12px",
                        fontSize: "14px",
                        fontWeight: "600",
                        color: "#1F246C",
                      }}
                    >
                      {t("Tot 1 maand na oplevering")}
                    </div>
                  </div>
                  <div
                    className="tf-row"
                    style={{
                      display: "grid",
                      gridTemplateColumns: "minmax(0, 1.6fr) repeat(3, minmax(0, 1fr))",
                      borderTop: "1px solid #E4E6EA",
                    }}
                  >
                    <div style={{ padding: "20px 24px", display: "flex", alignItems: "center" }}>
                      <strong style={{ fontSize: "15px", color: "#1F246C" }}>
                        {t("E-mailmarketingintegratie")}
                        <Tip label={ta("Uitleg")}>
                          {t("Je site koppelen aan je e-mailprogramma, zodat inschrijvingen en klanten er automatisch in komen.")}
                        </Tip>
                      </strong>
                    </div>
                    <div
                      className="tf-cell"
                      data-plan="0"
                      style={{
                        borderLeft: "1px solid #E4E6EA",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        textAlign: "center",
                        padding: "20px 12px",
                        fontSize: "14px",
                        fontWeight: "600",
                        color: "#1F246C",
                      }}
                    >
                      {t("Shopify Email (basisinstelling)")}
                    </div>
                    <div
                      className="tf-cell"
                      data-plan="1"
                      style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        textAlign: "center",
                        padding: "20px 12px",
                        fontSize: "14px",
                        fontWeight: "600",
                        color: "#1F246C",
                        background: "#F6F2FF",
                      }}
                    >
                      {t("Klaviyo of ActiveCampaign (basisinstelling)")}
                    </div>
                    <div
                      className="tf-cell"
                      data-plan="2"
                      style={{
                        borderLeft: "1px solid #E4E6EA",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        textAlign: "center",
                        padding: "20px 12px",
                        fontSize: "14px",
                        fontWeight: "600",
                        color: "#1F246C",
                      }}
                    >
                      {t("Klaviyo of ActiveCampaign (basisinstelling)")}
                    </div>
                  </div>
                  <div
                    className="tf-row"
                    style={{
                      display: "grid",
                      gridTemplateColumns: "minmax(0, 1.6fr) repeat(3, minmax(0, 1fr))",
                      borderTop: "1px solid #E4E6EA",
                    }}
                  >
                    <div style={{ padding: "20px 24px", display: "flex", alignItems: "center" }}>
                      <strong style={{ fontSize: "15px", color: "#1F246C" }}>{t("Training en overdracht")}</strong>
                    </div>
                    <div
                      className="tf-cell"
                      data-plan="0"
                      style={{
                        borderLeft: "1px solid #E4E6EA",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        textAlign: "center",
                        padding: "20px 12px",
                        fontSize: "14px",
                        fontWeight: "600",
                        color: "#1F246C",
                      }}
                    >
                      {t("Korte uitleg + theme-documentatie")}
                    </div>
                    <div
                      className="tf-cell"
                      data-plan="1"
                      style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        textAlign: "center",
                        padding: "20px 12px",
                        fontSize: "14px",
                        fontWeight: "600",
                        color: "#1F246C",
                        background: "#F6F2FF",
                      }}
                    >
                      {t("Persoonlijke walkthrough")}
                    </div>
                    <div
                      className="tf-cell"
                      data-plan="2"
                      style={{
                        borderLeft: "1px solid #E4E6EA",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        textAlign: "center",
                        padding: "20px 12px",
                        fontSize: "14px",
                        fontWeight: "600",
                        color: "#1F246C",
                      }}
                    >
                      {t("Persoonlijke walkthrough + video-opname + e-mailsupport")}
                    </div>
                  </div>
                  <div
                    className="tf-row"
                    style={{
                      display: "grid",
                      gridTemplateColumns: "minmax(0, 1.6fr) repeat(3, minmax(0, 1fr))",
                      borderTop: "1px solid #E4E6EA",
                    }}
                  >
                    <div style={{ padding: "20px 24px", display: "flex", alignItems: "center" }}>
                      <strong style={{ fontSize: "15px", color: "#1F246C" }}>{t("Strategie en begeleiding")}</strong>
                    </div>
                    <div
                      className="tf-cell"
                      data-plan="0"
                      style={{
                        borderLeft: "1px solid #E4E6EA",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        textAlign: "center",
                        padding: "20px 12px",
                        fontSize: "14px",
                        fontWeight: "600",
                        color: "#1F246C",
                      }}
                    >
                      <span aria-hidden="true" style={{ color: "#B8BFCC" }}>
                        {t("–")}
                      </span>
                      <span
                        className="sr-only"
                        style={{ position: "absolute", width: "1px", height: "1px", overflow: "hidden", clip: "rect(0 0 0 0)" }}
                      >
                        {t("Niet inbegrepen")}
                      </span>
                    </div>
                    <div
                      className="tf-cell"
                      data-plan="1"
                      style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        textAlign: "center",
                        padding: "20px 12px",
                        fontSize: "14px",
                        fontWeight: "600",
                        color: "#1F246C",
                        background: "#F6F2FF",
                      }}
                    >
                      <span aria-hidden="true" style={{ color: "#B8BFCC" }}>
                        {t("–")}
                      </span>
                      <span
                        className="sr-only"
                        style={{ position: "absolute", width: "1px", height: "1px", overflow: "hidden", clip: "rect(0 0 0 0)" }}
                      >
                        {t("Niet inbegrepen")}
                      </span>
                    </div>
                    <div
                      className="tf-cell"
                      data-plan="2"
                      style={{
                        borderLeft: "1px solid #E4E6EA",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        textAlign: "center",
                        padding: "20px 12px",
                        fontSize: "14px",
                        fontWeight: "600",
                        color: "#1F246C",
                      }}
                    >
                      {t("Incl. 2 sessies")}
                    </div>
                  </div>
                  <div
                    className="tf-row"
                    style={{
                      display: "grid",
                      gridTemplateColumns: "minmax(0, 1.6fr) repeat(3, minmax(0, 1fr))",
                      borderTop: "1px solid #E4E6EA",
                    }}
                  >
                    <div style={{ padding: "20px 24px", display: "flex", alignItems: "center" }}>
                      <strong style={{ fontSize: "15px", color: "#1F246C" }}>{t("Geschreven content")}</strong>
                    </div>
                    <div
                      className="tf-cell"
                      data-plan="0"
                      style={{
                        borderLeft: "1px solid #E4E6EA",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        textAlign: "center",
                        padding: "20px 12px",
                        fontSize: "14px",
                        fontWeight: "600",
                        color: "#1F246C",
                      }}
                    >
                      {t("Door AI geschreven, op basis van jouw input")}
                    </div>
                    <div
                      className="tf-cell"
                      data-plan="1"
                      style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        textAlign: "center",
                        padding: "20px 12px",
                        fontSize: "14px",
                        fontWeight: "600",
                        color: "#1F246C",
                        background: "#F6F2FF",
                      }}
                    >
                      {t("Door AI geschreven, op basis van jouw input")}
                    </div>
                    <div
                      className="tf-cell"
                      data-plan="2"
                      style={{
                        borderLeft: "1px solid #E4E6EA",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        textAlign: "center",
                        padding: "20px 12px",
                        fontSize: "14px",
                        fontWeight: "600",
                        color: "#1F246C",
                      }}
                    >
                      {t("Door AI geschreven, op basis van jouw input")}
                    </div>
                  </div>
                  <div
                    className="tf-row"
                    style={{
                      display: "grid",
                      gridTemplateColumns: "minmax(0, 1.6fr) repeat(3, minmax(0, 1fr))",
                      borderTop: "1px solid #E4E6EA",
                    }}
                  >
                    <div style={{ padding: "20px 24px", display: "flex", alignItems: "center" }}>
                      <strong style={{ fontSize: "15px", color: "#1F246C" }}>{t("Algemene voorwaarden")}</strong>
                    </div>
                    <div
                      className="tf-cell"
                      data-plan="0"
                      style={{
                        borderLeft: "1px solid #E4E6EA",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        textAlign: "center",
                        padding: "20px 12px",
                        fontSize: "14px",
                        fontWeight: "600",
                        color: "#1F246C",
                      }}
                    >
                      {t("Klant levert aan")}
                    </div>
                    <div
                      className="tf-cell"
                      data-plan="1"
                      style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        textAlign: "center",
                        padding: "20px 12px",
                        fontSize: "14px",
                        fontWeight: "600",
                        color: "#1F246C",
                        background: "#F6F2FF",
                      }}
                    >
                      {t("Klant levert aan")}
                    </div>
                    <div
                      className="tf-cell"
                      data-plan="2"
                      style={{
                        borderLeft: "1px solid #E4E6EA",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        textAlign: "center",
                        padding: "20px 12px",
                        fontSize: "14px",
                        fontWeight: "600",
                        color: "#1F246C",
                      }}
                    >
                      {t("Maatwerk door onze jurist")}
                    </div>
                  </div>
                  <div
                    className="tf-row"
                    style={{
                      display: "grid",
                      gridTemplateColumns: "minmax(0, 1.6fr) repeat(3, minmax(0, 1fr))",
                      borderTop: "1px solid #E4E6EA",
                    }}
                  >
                    <div style={{ padding: "20px 24px", display: "flex", alignItems: "center" }}>
                      <strong style={{ fontSize: "15px", color: "#1F246C" }}>{t("Privacybeleid")}</strong>
                    </div>
                    <div
                      className="tf-cell"
                      data-plan="0"
                      style={{
                        borderLeft: "1px solid #E4E6EA",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        textAlign: "center",
                        padding: "20px 12px",
                        fontSize: "14px",
                        fontWeight: "600",
                        color: "#1F246C",
                      }}
                    >
                      {t("Klant levert aan")}
                    </div>
                    <div
                      className="tf-cell"
                      data-plan="1"
                      style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        textAlign: "center",
                        padding: "20px 12px",
                        fontSize: "14px",
                        fontWeight: "600",
                        color: "#1F246C",
                        background: "#F6F2FF",
                      }}
                    >
                      {t("Klant levert aan")}
                    </div>
                    <div
                      className="tf-cell"
                      data-plan="2"
                      style={{
                        borderLeft: "1px solid #E4E6EA",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        textAlign: "center",
                        padding: "20px 12px",
                        fontSize: "14px",
                        fontWeight: "600",
                        color: "#1F246C",
                      }}
                    >
                      {t("Maatwerk door onze jurist")}
                    </div>
                  </div>
                  <div
                    className="tf-row"
                    style={{
                      display: "grid",
                      gridTemplateColumns: "minmax(0, 1.6fr) repeat(3, minmax(0, 1fr))",
                      borderTop: "1px solid #E4E6EA",
                    }}
                  >
                    <div style={{ padding: "20px 24px", display: "flex", alignItems: "center" }}>
                      <strong style={{ fontSize: "15px", color: "#1F246C" }}>{t("Retour- en garantiebeleid")}</strong>
                    </div>
                    <div
                      className="tf-cell"
                      data-plan="0"
                      style={{
                        borderLeft: "1px solid #E4E6EA",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        textAlign: "center",
                        padding: "20px 12px",
                        fontSize: "14px",
                        fontWeight: "600",
                        color: "#1F246C",
                      }}
                    >
                      {t("Klant levert aan")}
                    </div>
                    <div
                      className="tf-cell"
                      data-plan="1"
                      style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        textAlign: "center",
                        padding: "20px 12px",
                        fontSize: "14px",
                        fontWeight: "600",
                        color: "#1F246C",
                        background: "#F6F2FF",
                      }}
                    >
                      {t("Klant levert aan")}
                    </div>
                    <div
                      className="tf-cell"
                      data-plan="2"
                      style={{
                        borderLeft: "1px solid #E4E6EA",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        textAlign: "center",
                        padding: "20px 12px",
                        fontSize: "14px",
                        fontWeight: "600",
                        color: "#1F246C",
                      }}
                    >
                      {t("Maatwerk door onze jurist")}
                    </div>
                  </div>
                  <div
                    className="tf-row"
                    style={{
                      display: "grid",
                      gridTemplateColumns: "minmax(0, 1.6fr) repeat(3, minmax(0, 1fr))",
                      borderTop: "1px solid #E4E6EA",
                    }}
                  >
                    <div style={{ padding: "20px 24px", display: "flex", alignItems: "center" }}>
                      <strong style={{ fontSize: "15px", color: "#1F246C" }}>{t("Social-media-accounts")}</strong>
                    </div>
                    <div
                      className="tf-cell"
                      data-plan="0"
                      style={{
                        borderLeft: "1px solid #E4E6EA",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        textAlign: "center",
                        padding: "20px 12px",
                        fontSize: "14px",
                        fontWeight: "600",
                        color: "#1F246C",
                      }}
                    >
                      {t("Klant levert aan")}
                    </div>
                    <div
                      className="tf-cell"
                      data-plan="1"
                      style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        textAlign: "center",
                        padding: "20px 12px",
                        fontSize: "14px",
                        fontWeight: "600",
                        color: "#1F246C",
                        background: "#F6F2FF",
                      }}
                    >
                      {t("Klant levert aan")}
                    </div>
                    <div
                      className="tf-cell"
                      data-plan="2"
                      style={{
                        borderLeft: "1px solid #E4E6EA",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        textAlign: "center",
                        padding: "20px 12px",
                        fontSize: "14px",
                        fontWeight: "600",
                        color: "#1F246C",
                      }}
                    >
                      {t("Wij maken de accounts aan indien nodig")}
                    </div>
                  </div>
                  <div
                    className="tf-row"
                    style={{
                      display: "grid",
                      gridTemplateColumns: "minmax(0, 1.6fr) repeat(3, minmax(0, 1fr))",
                      borderTop: "1px solid #E4E6EA",
                    }}
                  >
                    <div style={{ padding: "20px 24px", display: "flex", alignItems: "center" }}>
                      <strong style={{ fontSize: "15px", color: "#1F246C" }}>
                        {t("Cookiebot (indien nodig)")}
                        <Tip label={ta("Uitleg")}>
                          {t(
                            "Regelt de cookiemelding en de toestemming van bezoekers. Nodig als je site cookies plaatst voor bijvoorbeeld statistieken of advertenties.",
                          )}
                        </Tip>
                      </strong>
                    </div>
                    <div
                      className="tf-cell"
                      data-plan="0"
                      style={{
                        borderLeft: "1px solid #E4E6EA",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        textAlign: "center",
                        padding: "20px 12px",
                        fontSize: "14px",
                        fontWeight: "600",
                        color: "#1F246C",
                      }}
                    >
                      {t("€7 per maand")}
                    </div>
                    <div
                      className="tf-cell"
                      data-plan="1"
                      style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        textAlign: "center",
                        padding: "20px 12px",
                        fontSize: "14px",
                        fontWeight: "600",
                        color: "#1F246C",
                        background: "#F6F2FF",
                      }}
                    >
                      {t("€7 per maand")}
                    </div>
                    <div
                      className="tf-cell"
                      data-plan="2"
                      style={{
                        borderLeft: "1px solid #E4E6EA",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        textAlign: "center",
                        padding: "20px 12px",
                        fontSize: "14px",
                        fontWeight: "600",
                        color: "#1F246C",
                      }}
                    >
                      {t("€7 per maand")}
                    </div>
                  </div>
                  <div
                    className="tf-row"
                    style={{
                      display: "grid",
                      gridTemplateColumns: "minmax(0, 1.6fr) repeat(3, minmax(0, 1fr))",
                      borderTop: "1px solid #E4E6EA",
                    }}
                  >
                    <div style={{ padding: "20px 24px", display: "flex", alignItems: "center" }}>
                      <strong style={{ fontSize: "15px", color: "#1F246C" }}>
                        {t("Hosting (via Shopify)")}
                        <Tip label={ta("Uitleg")}>{t("De server waarop je website draait, zodat hij altijd online is.")}</Tip>
                      </strong>
                    </div>
                    <div
                      className="tf-cell"
                      data-plan="0"
                      style={{
                        borderLeft: "1px solid #E4E6EA",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        textAlign: "center",
                        padding: "20px 12px",
                        fontSize: "14px",
                        fontWeight: "600",
                        color: "#1F246C",
                      }}
                    >
                      <a
                        href="https://www.shopify.com/nl/prijzen"
                        target="_blank"
                        rel="noopener"
                        className="about-link"
                        style={{ display: "inline-flex", alignItems: "center", gap: "8px", color: "inherit", textDecoration: "none" }}
                      >
                        <span className="l2-txt">{t("Via je Shopify-abonnement")}</span>
                        <span
                          className="svc-arrow"
                          aria-hidden="true"
                          style={{
                            flexShrink: "0",
                            width: "28px",
                            height: "28px",
                            borderRadius: "999px",
                            border: "1px solid #D5DAE3",
                            display: "inline-flex",
                            alignItems: "center",
                            justifyContent: "center",
                          }}
                        >
                          <svg
                            width="13"
                            height="13"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2.2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          >
                            <path d="M7 17L17 7M9 7h8v8"></path>
                          </svg>
                        </span>
                      </a>
                    </div>
                    <div
                      className="tf-cell"
                      data-plan="1"
                      style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        textAlign: "center",
                        padding: "20px 12px",
                        fontSize: "14px",
                        fontWeight: "600",
                        color: "#1F246C",
                        background: "#F6F2FF",
                      }}
                    >
                      <a
                        href="https://www.shopify.com/nl/prijzen"
                        target="_blank"
                        rel="noopener"
                        className="about-link"
                        style={{ display: "inline-flex", alignItems: "center", gap: "8px", color: "inherit", textDecoration: "none" }}
                      >
                        <span className="l2-txt">{t("Via je Shopify-abonnement")}</span>
                        <span
                          className="svc-arrow"
                          aria-hidden="true"
                          style={{
                            flexShrink: "0",
                            width: "28px",
                            height: "28px",
                            borderRadius: "999px",
                            border: "1px solid #D5DAE3",
                            display: "inline-flex",
                            alignItems: "center",
                            justifyContent: "center",
                          }}
                        >
                          <svg
                            width="13"
                            height="13"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2.2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          >
                            <path d="M7 17L17 7M9 7h8v8"></path>
                          </svg>
                        </span>
                      </a>
                    </div>
                    <div
                      className="tf-cell"
                      data-plan="2"
                      style={{
                        borderLeft: "1px solid #E4E6EA",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        textAlign: "center",
                        padding: "20px 12px",
                        fontSize: "14px",
                        fontWeight: "600",
                        color: "#1F246C",
                      }}
                    >
                      <a
                        href="https://www.shopify.com/nl/prijzen"
                        target="_blank"
                        rel="noopener"
                        className="about-link"
                        style={{ display: "inline-flex", alignItems: "center", gap: "8px", color: "inherit", textDecoration: "none" }}
                      >
                        <span className="l2-txt">{t("Via je Shopify-abonnement")}</span>
                        <span
                          className="svc-arrow"
                          aria-hidden="true"
                          style={{
                            flexShrink: "0",
                            width: "28px",
                            height: "28px",
                            borderRadius: "999px",
                            border: "1px solid #D5DAE3",
                            display: "inline-flex",
                            alignItems: "center",
                            justifyContent: "center",
                          }}
                        >
                          <svg
                            width="13"
                            height="13"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2.2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          >
                            <path d="M7 17L17 7M9 7h8v8"></path>
                          </svg>
                        </span>
                      </a>
                    </div>
                  </div>
                  <div
                    className="tf-row"
                    style={{
                      display: "grid",
                      gridTemplateColumns: "minmax(0, 1.6fr) repeat(3, minmax(0, 1fr))",
                      borderTop: "1px solid #E4E6EA",
                    }}
                  >
                    <div style={{ padding: "20px 24px", display: "flex", alignItems: "center" }}>
                      <strong style={{ fontSize: "15px", color: "#1F246C" }}>
                        {t("Domeinregistratie")}
                        <Tip label={ta("Uitleg")}>{t("Het vastleggen van je webadres, zoals jouwbedrijf.nl.")}</Tip>
                      </strong>
                    </div>
                    <div
                      className="tf-cell"
                      data-plan="0"
                      style={{
                        borderLeft: "1px solid #E4E6EA",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        textAlign: "center",
                        padding: "20px 12px",
                        fontSize: "14px",
                        fontWeight: "600",
                        color: "#1F246C",
                      }}
                    >
                      {t("Afhankelijk van domeinnaam")}
                    </div>
                    <div
                      className="tf-cell"
                      data-plan="1"
                      style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        textAlign: "center",
                        padding: "20px 12px",
                        fontSize: "14px",
                        fontWeight: "600",
                        color: "#1F246C",
                        background: "#F6F2FF",
                      }}
                    >
                      {t("Afhankelijk van domeinnaam")}
                    </div>
                    <div
                      className="tf-cell"
                      data-plan="2"
                      style={{
                        borderLeft: "1px solid #E4E6EA",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        textAlign: "center",
                        padding: "20px 12px",
                        fontSize: "14px",
                        fontWeight: "600",
                        color: "#1F246C",
                      }}
                    >
                      {t("Afhankelijk van domeinnaam")}
                    </div>
                  </div>
                  <div
                    className="tf-row"
                    style={{
                      display: "grid",
                      gridTemplateColumns: "minmax(0, 1.6fr) repeat(3, minmax(0, 1fr))",
                      borderTop: "1px solid #E4E6EA",
                    }}
                  >
                    <div style={{ padding: "20px 24px", display: "flex", alignItems: "center" }}>
                      <strong style={{ fontSize: "15px", color: "#1F246C" }}>{t("Levertijd")}</strong>
                    </div>
                    <div
                      className="tf-cell"
                      data-plan="0"
                      style={{
                        borderLeft: "1px solid #E4E6EA",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        textAlign: "center",
                        padding: "20px 12px",
                        fontSize: "14px",
                        fontWeight: "600",
                        color: "#1F246C",
                      }}
                    >
                      {t("Vanaf 1 maand*")}
                    </div>
                    <div
                      className="tf-cell"
                      data-plan="1"
                      style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        textAlign: "center",
                        padding: "20px 12px",
                        fontSize: "14px",
                        fontWeight: "600",
                        color: "#1F246C",
                        background: "#F6F2FF",
                      }}
                    >
                      {t("Vanaf 1,5 maand*")}
                    </div>
                    <div
                      className="tf-cell"
                      data-plan="2"
                      style={{
                        borderLeft: "1px solid #E4E6EA",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        textAlign: "center",
                        padding: "20px 12px",
                        fontSize: "14px",
                        fontWeight: "600",
                        color: "#1F246C",
                      }}
                    >
                      {t("Vanaf 2 maanden*")}
                    </div>
                  </div>
                  <div
                    className="tf-row"
                    style={{
                      display: "grid",
                      gridTemplateColumns: "minmax(0, 1.6fr) repeat(3, minmax(0, 1fr))",
                      borderTop: "1px solid #E4E6EA",
                    }}
                  >
                    <div style={{ padding: "20px 24px", display: "flex", alignItems: "center" }}>
                      <strong style={{ fontSize: "15px", color: "#1F246C" }}>{t("Meerwerk")}</strong>
                    </div>
                    <div
                      className="tf-cell"
                      data-plan="0"
                      style={{
                        borderLeft: "1px solid #E4E6EA",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        textAlign: "center",
                        padding: "20px 12px",
                        fontSize: "14px",
                        fontWeight: "600",
                        color: "#1F246C",
                      }}
                    >
                      {t("€130 p/uur")}
                    </div>
                    <div
                      className="tf-cell"
                      data-plan="1"
                      style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        textAlign: "center",
                        padding: "20px 12px",
                        fontSize: "14px",
                        fontWeight: "600",
                        color: "#1F246C",
                        background: "#F6F2FF",
                      }}
                    >
                      {t("€130 p/uur")}
                    </div>
                    <div
                      className="tf-cell"
                      data-plan="2"
                      style={{
                        borderLeft: "1px solid #E4E6EA",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        textAlign: "center",
                        padding: "20px 12px",
                        fontSize: "14px",
                        fontWeight: "600",
                        color: "#1F246C",
                      }}
                    >
                      {t("€130 p/uur")}
                    </div>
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
                  <div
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
                    }}
                  >
                    <div
                      style={{
                        position: "relative",
                        background: "#FFFFFF",
                        color: "#1F246C",
                        borderRadius: "24px 24px 0 0",
                        padding: "40px 24px 28px",
                        height: "100%",
                        width: "100%",
                        boxSizing: "border-box",
                        display: "flex",
                        flexDirection: "column",
                        alignItems: "center",
                        textAlign: "center",
                        gap: "8px",
                      }}
                    >
                      <h3
                        className="tf-pname"
                        translate="no"
                        style={{
                          margin: "0",
                          fontFamily: "var(--font-display)",
                          fontWeight: "700",
                          fontSize: "34px",
                          lineHeight: "1.05",
                          color: "inherit",
                        }}
                      >
                        {"Basic"}
                      </h3>
                      <span style={{ fontSize: "13px", fontWeight: "600", color: "#5A6273", marginTop: "16px" }}>{t("vanaf")}</span>
                      <span
                        className="tf-price"
                        style={{
                          fontFamily: "var(--font-display)",
                          fontWeight: "700",
                          fontSize: "56px",
                          lineHeight: "1",
                          letterSpacing: "-0.02em",
                          marginTop: "4px",
                          color: "inherit",
                        }}
                      >
                        {t("€4.497")}
                      </span>
                      <span className="tf-pm" style={{ fontSize: "14px", fontWeight: "600", color: "#5A6273" }}>
                        {t("eenmalig, ex. btw")}
                      </span>
                      <div style={{ marginTop: "auto", paddingTop: "24px", width: "100%" }}>
                        <a
                          href="https://calendly.com/vrijblijvendgesprek/"
                          target="_blank"
                          rel="noopener"
                          className="k3-out"
                          style={{
                            background: "transparent",
                            color: "#1F246C",
                            border: "1px solid #1F246C",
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
                          }}
                        >
                          {t("Plan je groeigesprek")}
                          <svg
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
                            <path d="M5 12h14M13 6l6 6-6 6"></path>
                          </svg>
                        </a>
                      </div>
                    </div>
                    <div
                      style={{ padding: "16px 24px", borderTop: "1px solid #E4E6EA", display: "flex", flexDirection: "column", gap: "4px" }}
                    >
                      <strong style={{ fontSize: "13px", fontWeight: "600", color: "#5A6273" }}>{t("Ontwerp")}</strong>
                      <span style={{ fontSize: "15px", fontWeight: "700", color: "#1F246C" }}>{t("Op basis van bestaand theme")}</span>
                    </div>
                    <div
                      style={{
                        padding: "16px 24px",
                        borderTop: "1px solid #E4E6EA",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        gap: "12px",
                      }}
                    >
                      <strong style={{ fontSize: "15px", color: "#1F246C" }}>{t("Shopify-setup en configuratie")}</strong>
                      <span style={{ flexShrink: "0", display: "inline-flex" }}>
                        <span
                          aria-hidden="true"
                          style={{
                            width: "32px",
                            height: "32px",
                            borderRadius: "50%",
                            background: "#EFE8FD",
                            color: "#8639FA",
                            display: "inline-flex",
                            alignItems: "center",
                            justifyContent: "center",
                          }}
                        >
                          <svg
                            width="16"
                            height="16"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2.6"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          >
                            <path d="M5 12.5l4.5 4.5L19 7.5"></path>
                          </svg>
                        </span>
                        <span
                          className="sr-only"
                          style={{ position: "absolute", width: "1px", height: "1px", overflow: "hidden", clip: "rect(0 0 0 0)" }}
                        >
                          {t("Inbegrepen")}
                        </span>
                      </span>
                    </div>
                    <div
                      style={{ padding: "16px 24px", borderTop: "1px solid #E4E6EA", display: "flex", flexDirection: "column", gap: "4px" }}
                    >
                      <strong style={{ fontSize: "13px", fontWeight: "600", color: "#5A6273" }}>
                        {t("Producten toevoegen")}
                        <Tip label={ta("Uitleg")}>
                          {t("API, CSV en JSON zijn manieren om al je productgegevens in één keer te importeren.")}
                        </Tip>
                      </strong>
                      <span style={{ fontSize: "15px", fontWeight: "700", color: "#1F246C" }}>{t("Klant vult zelf in (met uitleg)")}</span>
                    </div>
                    <div
                      style={{
                        padding: "16px 24px",
                        borderTop: "1px solid #E4E6EA",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        gap: "12px",
                      }}
                    >
                      <strong style={{ fontSize: "15px", color: "#1F246C" }}>
                        {t("SSL-certificaat")}
                        <Tip label={ta("Uitleg")}>{t("Zorgt voor een beveiligde verbinding: het slotje in de browser.")}</Tip>
                      </strong>
                      <span style={{ flexShrink: "0", display: "inline-flex" }}>
                        <span
                          aria-hidden="true"
                          style={{
                            width: "32px",
                            height: "32px",
                            borderRadius: "50%",
                            background: "#EFE8FD",
                            color: "#8639FA",
                            display: "inline-flex",
                            alignItems: "center",
                            justifyContent: "center",
                          }}
                        >
                          <svg
                            width="16"
                            height="16"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2.6"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          >
                            <path d="M5 12.5l4.5 4.5L19 7.5"></path>
                          </svg>
                        </span>
                        <span
                          className="sr-only"
                          style={{ position: "absolute", width: "1px", height: "1px", overflow: "hidden", clip: "rect(0 0 0 0)" }}
                        >
                          {t("Inbegrepen")}
                        </span>
                      </span>
                    </div>
                    <div
                      style={{ padding: "16px 24px", borderTop: "1px solid #E4E6EA", display: "flex", flexDirection: "column", gap: "4px" }}
                    >
                      <strong style={{ fontSize: "13px", fontWeight: "600", color: "#5A6273" }}>
                        {t("Betaal- en verzendmethodes instellen")}
                        <Tip label={ta("Uitleg")}>
                          {t("Mollie en Stripe zijn betaalproviders: daarmee betalen klanten veilig met iDEAL, creditcard en meer.")}
                        </Tip>
                      </strong>
                      <span style={{ fontSize: "15px", fontWeight: "700", color: "#1F246C" }}>{t("Mollie of Stripe")}</span>
                    </div>
                    <div
                      style={{
                        padding: "16px 24px",
                        borderTop: "1px solid #E4E6EA",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        gap: "12px",
                      }}
                    >
                      <strong style={{ fontSize: "15px", color: "#1F246C" }}>
                        {t("Basis-SEO")}
                        <Tip label={ta("Uitleg")}>
                          {t("SEO: zorgen dat Google je pagina's goed begrijpt en vindt. Performance: je site laadt snel.")}
                        </Tip>{" "}
                        {t("en performance-optimalisatie")}
                      </strong>
                      <span style={{ flexShrink: "0", display: "inline-flex" }}>
                        <span
                          aria-hidden="true"
                          style={{
                            width: "32px",
                            height: "32px",
                            borderRadius: "50%",
                            background: "#EFE8FD",
                            color: "#8639FA",
                            display: "inline-flex",
                            alignItems: "center",
                            justifyContent: "center",
                          }}
                        >
                          <svg
                            width="16"
                            height="16"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2.6"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          >
                            <path d="M5 12.5l4.5 4.5L19 7.5"></path>
                          </svg>
                        </span>
                        <span
                          className="sr-only"
                          style={{ position: "absolute", width: "1px", height: "1px", overflow: "hidden", clip: "rect(0 0 0 0)" }}
                        >
                          {t("Inbegrepen")}
                        </span>
                      </span>
                    </div>
                    <div
                      style={{
                        padding: "16px 24px",
                        borderTop: "1px solid #E4E6EA",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        gap: "12px",
                      }}
                    >
                      <strong style={{ fontSize: "15px", color: "#1F246C" }}>
                        {t("Mobile first design")}
                        <Tip label={ta("Uitleg")}>
                          {t("We ontwerpen eerst voor de telefoon, omdat de meeste bezoekers daar binnenkomen.")}
                        </Tip>
                      </strong>
                      <span style={{ flexShrink: "0", display: "inline-flex" }}>
                        <span
                          aria-hidden="true"
                          style={{
                            width: "32px",
                            height: "32px",
                            borderRadius: "50%",
                            background: "#EFE8FD",
                            color: "#8639FA",
                            display: "inline-flex",
                            alignItems: "center",
                            justifyContent: "center",
                          }}
                        >
                          <svg
                            width="16"
                            height="16"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2.6"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          >
                            <path d="M5 12.5l4.5 4.5L19 7.5"></path>
                          </svg>
                        </span>
                        <span
                          className="sr-only"
                          style={{ position: "absolute", width: "1px", height: "1px", overflow: "hidden", clip: "rect(0 0 0 0)" }}
                        >
                          {t("Inbegrepen")}
                        </span>
                      </span>
                    </div>
                    <div
                      style={{
                        padding: "16px 24px",
                        borderTop: "1px solid #E4E6EA",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        gap: "12px",
                      }}
                    >
                      <strong style={{ fontSize: "15px", color: "#1F246C" }}>
                        {t("Responsive")}
                        <Tip label={ta("Uitleg")}>{t("Je site past zich automatisch aan elk scherm aan: telefoon, tablet en laptop.")}</Tip>
                      </strong>
                      <span style={{ flexShrink: "0", display: "inline-flex" }}>
                        <span
                          aria-hidden="true"
                          style={{
                            width: "32px",
                            height: "32px",
                            borderRadius: "50%",
                            background: "#EFE8FD",
                            color: "#8639FA",
                            display: "inline-flex",
                            alignItems: "center",
                            justifyContent: "center",
                          }}
                        >
                          <svg
                            width="16"
                            height="16"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2.6"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          >
                            <path d="M5 12.5l4.5 4.5L19 7.5"></path>
                          </svg>
                        </span>
                        <span
                          className="sr-only"
                          style={{ position: "absolute", width: "1px", height: "1px", overflow: "hidden", clip: "rect(0 0 0 0)" }}
                        >
                          {t("Inbegrepen")}
                        </span>
                      </span>
                    </div>
                    <div
                      style={{ padding: "16px 24px", borderTop: "1px solid #E4E6EA", display: "flex", flexDirection: "column", gap: "4px" }}
                    >
                      <strong style={{ fontSize: "13px", fontWeight: "600", color: "#5A6273" }}>{t("Correcties en verbeteringen")}</strong>
                      <span style={{ fontSize: "15px", fontWeight: "700", color: "#1F246C" }}>{t("Tot 1 week na oplevering")}</span>
                    </div>
                    <div
                      style={{ padding: "16px 24px", borderTop: "1px solid #E4E6EA", display: "flex", flexDirection: "column", gap: "4px" }}
                    >
                      <strong style={{ fontSize: "13px", fontWeight: "600", color: "#5A6273" }}>
                        {t("E-mailmarketingintegratie")}
                        <Tip label={ta("Uitleg")}>
                          {t("Je site koppelen aan je e-mailprogramma, zodat inschrijvingen en klanten er automatisch in komen.")}
                        </Tip>
                      </strong>
                      <span style={{ fontSize: "15px", fontWeight: "700", color: "#1F246C" }}>{t("Shopify Email (basisinstelling)")}</span>
                    </div>
                    <div
                      style={{ padding: "16px 24px", borderTop: "1px solid #E4E6EA", display: "flex", flexDirection: "column", gap: "4px" }}
                    >
                      <strong style={{ fontSize: "13px", fontWeight: "600", color: "#5A6273" }}>{t("Training en overdracht")}</strong>
                      <span style={{ fontSize: "15px", fontWeight: "700", color: "#1F246C" }}>
                        {t("Korte uitleg + theme-documentatie")}
                      </span>
                    </div>
                    <div
                      style={{
                        padding: "16px 24px",
                        borderTop: "1px solid #E4E6EA",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        gap: "12px",
                      }}
                    >
                      <strong style={{ fontSize: "15px", color: "#1F246C" }}>{t("Strategie en begeleiding")}</strong>
                      <span style={{ flexShrink: "0", display: "inline-flex" }}>
                        <span aria-hidden="true" style={{ color: "#B8BFCC" }}>
                          {t("–")}
                        </span>
                        <span
                          className="sr-only"
                          style={{ position: "absolute", width: "1px", height: "1px", overflow: "hidden", clip: "rect(0 0 0 0)" }}
                        >
                          {t("Niet inbegrepen")}
                        </span>
                      </span>
                    </div>
                    <div
                      style={{ padding: "16px 24px", borderTop: "1px solid #E4E6EA", display: "flex", flexDirection: "column", gap: "4px" }}
                    >
                      <strong style={{ fontSize: "13px", fontWeight: "600", color: "#5A6273" }}>{t("Geschreven content")}</strong>
                      <span style={{ fontSize: "15px", fontWeight: "700", color: "#1F246C" }}>
                        {t("Door AI geschreven, op basis van jouw input")}
                      </span>
                    </div>
                    <div
                      style={{ padding: "16px 24px", borderTop: "1px solid #E4E6EA", display: "flex", flexDirection: "column", gap: "4px" }}
                    >
                      <strong style={{ fontSize: "13px", fontWeight: "600", color: "#5A6273" }}>{t("Algemene voorwaarden")}</strong>
                      <span style={{ fontSize: "15px", fontWeight: "700", color: "#1F246C" }}>{t("Klant levert aan")}</span>
                    </div>
                    <div
                      style={{ padding: "16px 24px", borderTop: "1px solid #E4E6EA", display: "flex", flexDirection: "column", gap: "4px" }}
                    >
                      <strong style={{ fontSize: "13px", fontWeight: "600", color: "#5A6273" }}>{t("Privacybeleid")}</strong>
                      <span style={{ fontSize: "15px", fontWeight: "700", color: "#1F246C" }}>{t("Klant levert aan")}</span>
                    </div>
                    <div
                      style={{ padding: "16px 24px", borderTop: "1px solid #E4E6EA", display: "flex", flexDirection: "column", gap: "4px" }}
                    >
                      <strong style={{ fontSize: "13px", fontWeight: "600", color: "#5A6273" }}>{t("Retour- en garantiebeleid")}</strong>
                      <span style={{ fontSize: "15px", fontWeight: "700", color: "#1F246C" }}>{t("Klant levert aan")}</span>
                    </div>
                    <div
                      style={{ padding: "16px 24px", borderTop: "1px solid #E4E6EA", display: "flex", flexDirection: "column", gap: "4px" }}
                    >
                      <strong style={{ fontSize: "13px", fontWeight: "600", color: "#5A6273" }}>{t("Social-media-accounts")}</strong>
                      <span style={{ fontSize: "15px", fontWeight: "700", color: "#1F246C" }}>{t("Klant levert aan")}</span>
                    </div>
                    <div
                      style={{ padding: "16px 24px", borderTop: "1px solid #E4E6EA", display: "flex", flexDirection: "column", gap: "4px" }}
                    >
                      <strong style={{ fontSize: "13px", fontWeight: "600", color: "#5A6273" }}>
                        {t("Cookiebot (indien nodig)")}
                        <Tip label={ta("Uitleg")}>
                          {t(
                            "Regelt de cookiemelding en de toestemming van bezoekers. Nodig als je site cookies plaatst voor bijvoorbeeld statistieken of advertenties.",
                          )}
                        </Tip>
                      </strong>
                      <span style={{ fontSize: "15px", fontWeight: "700", color: "#1F246C" }}>{t("€7 per maand")}</span>
                    </div>
                    <div
                      style={{ padding: "16px 24px", borderTop: "1px solid #E4E6EA", display: "flex", flexDirection: "column", gap: "4px" }}
                    >
                      <strong style={{ fontSize: "13px", fontWeight: "600", color: "#5A6273" }}>
                        {t("Hosting (via Shopify)")}
                        <Tip label={ta("Uitleg")}>{t("De server waarop je website draait, zodat hij altijd online is.")}</Tip>
                      </strong>
                      <span style={{ fontSize: "15px", fontWeight: "700", color: "#1F246C" }}>
                        <a
                          href="https://www.shopify.com/nl/prijzen"
                          target="_blank"
                          rel="noopener"
                          className="about-link"
                          style={{ display: "inline-flex", alignItems: "center", gap: "8px", color: "inherit", textDecoration: "none" }}
                        >
                          <span className="l2-txt">{t("Via je Shopify-abonnement")}</span>
                          <span
                            className="svc-arrow"
                            aria-hidden="true"
                            style={{
                              flexShrink: "0",
                              width: "28px",
                              height: "28px",
                              borderRadius: "999px",
                              border: "1px solid #D5DAE3",
                              display: "inline-flex",
                              alignItems: "center",
                              justifyContent: "center",
                            }}
                          >
                            <svg
                              width="13"
                              height="13"
                              viewBox="0 0 24 24"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="2.2"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            >
                              <path d="M7 17L17 7M9 7h8v8"></path>
                            </svg>
                          </span>
                        </a>
                      </span>
                    </div>
                    <div
                      style={{ padding: "16px 24px", borderTop: "1px solid #E4E6EA", display: "flex", flexDirection: "column", gap: "4px" }}
                    >
                      <strong style={{ fontSize: "13px", fontWeight: "600", color: "#5A6273" }}>
                        {t("Domeinregistratie")}
                        <Tip label={ta("Uitleg")}>{t("Het vastleggen van je webadres, zoals jouwbedrijf.nl.")}</Tip>
                      </strong>
                      <span style={{ fontSize: "15px", fontWeight: "700", color: "#1F246C" }}>{t("Afhankelijk van domeinnaam")}</span>
                    </div>
                    <div
                      style={{ padding: "16px 24px", borderTop: "1px solid #E4E6EA", display: "flex", flexDirection: "column", gap: "4px" }}
                    >
                      <strong style={{ fontSize: "13px", fontWeight: "600", color: "#5A6273" }}>{t("Levertijd")}</strong>
                      <span style={{ fontSize: "15px", fontWeight: "700", color: "#1F246C" }}>{t("Vanaf 1 maand*")}</span>
                    </div>
                    <div
                      style={{ padding: "16px 24px", borderTop: "1px solid #E4E6EA", display: "flex", flexDirection: "column", gap: "4px" }}
                    >
                      <strong style={{ fontSize: "13px", fontWeight: "600", color: "#5A6273" }}>{t("Meerwerk")}</strong>
                      <span style={{ fontSize: "15px", fontWeight: "700", color: "#1F246C" }}>{t("€130 p/uur")}</span>
                    </div>
                  </div>
                  <div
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
                      boxShadow: "0 0 0 2px #8639FA",
                    }}
                  >
                    <div
                      style={{
                        position: "relative",
                        background: "linear-gradient(160deg, #8639FA 0%, #0F8AE5 100%)",
                        color: "#FFFFFF",
                        borderRadius: "24px 24px 0 0",
                        padding: "40px 24px 28px",
                        height: "100%",
                        width: "100%",
                        boxSizing: "border-box",
                        display: "flex",
                        flexDirection: "column",
                        alignItems: "center",
                        textAlign: "center",
                        gap: "8px",
                      }}
                    >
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
                        {t("Meest gekozen")}
                      </span>
                      <h3
                        className="tf-pname"
                        translate="no"
                        style={{
                          margin: "0",
                          fontFamily: "var(--font-display)",
                          fontWeight: "700",
                          fontSize: "34px",
                          lineHeight: "1.05",
                          color: "inherit",
                        }}
                      >
                        {"Standard"}
                      </h3>
                      <span style={{ fontSize: "13px", fontWeight: "600", color: "#E6E9F8", marginTop: "16px" }}>{t("vanaf")}</span>
                      <span
                        className="tf-price"
                        style={{
                          fontFamily: "var(--font-display)",
                          fontWeight: "700",
                          fontSize: "56px",
                          lineHeight: "1",
                          letterSpacing: "-0.02em",
                          marginTop: "4px",
                          color: "inherit",
                        }}
                      >
                        {t("€6.997")}
                      </span>
                      <span className="tf-pm" style={{ fontSize: "14px", fontWeight: "600", color: "#E6E9F8" }}>
                        {t("eenmalig, ex. btw")}
                      </span>
                      <div style={{ marginTop: "auto", paddingTop: "24px", width: "100%" }}>
                        <a
                          href="https://calendly.com/vrijblijvendgesprek/"
                          target="_blank"
                          rel="noopener"
                          className="tf-k4"
                          style={{
                            background: "#FFFFFF",
                            color: "#1F246C",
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
                          }}
                        >
                          {t("Plan je groeigesprek")}
                          <svg
                            className="tf-k4a"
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
                            <path d="M5 12h14M13 6l6 6-6 6"></path>
                          </svg>
                        </a>
                      </div>
                    </div>
                    <div
                      style={{ padding: "16px 24px", borderTop: "1px solid #E4E6EA", display: "flex", flexDirection: "column", gap: "4px" }}
                    >
                      <strong style={{ fontSize: "13px", fontWeight: "600", color: "#5A6273" }}>{t("Ontwerp")}</strong>
                      <span style={{ fontSize: "15px", fontWeight: "700", color: "#1F246C" }}>{t("Volledig op maat")}</span>
                    </div>
                    <div
                      style={{
                        padding: "16px 24px",
                        borderTop: "1px solid #E4E6EA",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        gap: "12px",
                      }}
                    >
                      <strong style={{ fontSize: "15px", color: "#1F246C" }}>{t("Shopify-setup en configuratie")}</strong>
                      <span style={{ flexShrink: "0", display: "inline-flex" }}>
                        <span
                          aria-hidden="true"
                          style={{
                            width: "32px",
                            height: "32px",
                            borderRadius: "50%",
                            background: "#EFE8FD",
                            color: "#8639FA",
                            display: "inline-flex",
                            alignItems: "center",
                            justifyContent: "center",
                          }}
                        >
                          <svg
                            width="16"
                            height="16"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2.6"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          >
                            <path d="M5 12.5l4.5 4.5L19 7.5"></path>
                          </svg>
                        </span>
                        <span
                          className="sr-only"
                          style={{ position: "absolute", width: "1px", height: "1px", overflow: "hidden", clip: "rect(0 0 0 0)" }}
                        >
                          {t("Inbegrepen")}
                        </span>
                      </span>
                    </div>
                    <div
                      style={{ padding: "16px 24px", borderTop: "1px solid #E4E6EA", display: "flex", flexDirection: "column", gap: "4px" }}
                    >
                      <strong style={{ fontSize: "13px", fontWeight: "600", color: "#5A6273" }}>
                        {t("Producten toevoegen")}
                        <Tip label={ta("Uitleg")}>
                          {t("API, CSV en JSON zijn manieren om al je productgegevens in één keer te importeren.")}
                        </Tip>
                      </strong>
                      <span style={{ fontSize: "15px", fontWeight: "700", color: "#1F246C" }}>
                        {t("Tot 50 (import via API of CSV/JSON)")}
                      </span>
                    </div>
                    <div
                      style={{
                        padding: "16px 24px",
                        borderTop: "1px solid #E4E6EA",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        gap: "12px",
                      }}
                    >
                      <strong style={{ fontSize: "15px", color: "#1F246C" }}>
                        {t("SSL-certificaat")}
                        <Tip label={ta("Uitleg")}>{t("Zorgt voor een beveiligde verbinding: het slotje in de browser.")}</Tip>
                      </strong>
                      <span style={{ flexShrink: "0", display: "inline-flex" }}>
                        <span
                          aria-hidden="true"
                          style={{
                            width: "32px",
                            height: "32px",
                            borderRadius: "50%",
                            background: "#EFE8FD",
                            color: "#8639FA",
                            display: "inline-flex",
                            alignItems: "center",
                            justifyContent: "center",
                          }}
                        >
                          <svg
                            width="16"
                            height="16"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2.6"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          >
                            <path d="M5 12.5l4.5 4.5L19 7.5"></path>
                          </svg>
                        </span>
                        <span
                          className="sr-only"
                          style={{ position: "absolute", width: "1px", height: "1px", overflow: "hidden", clip: "rect(0 0 0 0)" }}
                        >
                          {t("Inbegrepen")}
                        </span>
                      </span>
                    </div>
                    <div
                      style={{ padding: "16px 24px", borderTop: "1px solid #E4E6EA", display: "flex", flexDirection: "column", gap: "4px" }}
                    >
                      <strong style={{ fontSize: "13px", fontWeight: "600", color: "#5A6273" }}>
                        {t("Betaal- en verzendmethodes instellen")}
                        <Tip label={ta("Uitleg")}>
                          {t("Mollie en Stripe zijn betaalproviders: daarmee betalen klanten veilig met iDEAL, creditcard en meer.")}
                        </Tip>
                      </strong>
                      <span style={{ fontSize: "15px", fontWeight: "700", color: "#1F246C" }}>{t("Mollie of Stripe")}</span>
                    </div>
                    <div
                      style={{
                        padding: "16px 24px",
                        borderTop: "1px solid #E4E6EA",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        gap: "12px",
                      }}
                    >
                      <strong style={{ fontSize: "15px", color: "#1F246C" }}>
                        {t("Basis-SEO")}
                        <Tip label={ta("Uitleg")}>
                          {t("SEO: zorgen dat Google je pagina's goed begrijpt en vindt. Performance: je site laadt snel.")}
                        </Tip>{" "}
                        {t("en performance-optimalisatie")}
                      </strong>
                      <span style={{ flexShrink: "0", display: "inline-flex" }}>
                        <span
                          aria-hidden="true"
                          style={{
                            width: "32px",
                            height: "32px",
                            borderRadius: "50%",
                            background: "#EFE8FD",
                            color: "#8639FA",
                            display: "inline-flex",
                            alignItems: "center",
                            justifyContent: "center",
                          }}
                        >
                          <svg
                            width="16"
                            height="16"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2.6"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          >
                            <path d="M5 12.5l4.5 4.5L19 7.5"></path>
                          </svg>
                        </span>
                        <span
                          className="sr-only"
                          style={{ position: "absolute", width: "1px", height: "1px", overflow: "hidden", clip: "rect(0 0 0 0)" }}
                        >
                          {t("Inbegrepen")}
                        </span>
                      </span>
                    </div>
                    <div
                      style={{
                        padding: "16px 24px",
                        borderTop: "1px solid #E4E6EA",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        gap: "12px",
                      }}
                    >
                      <strong style={{ fontSize: "15px", color: "#1F246C" }}>
                        {t("Mobile first design")}
                        <Tip label={ta("Uitleg")}>
                          {t("We ontwerpen eerst voor de telefoon, omdat de meeste bezoekers daar binnenkomen.")}
                        </Tip>
                      </strong>
                      <span style={{ flexShrink: "0", display: "inline-flex" }}>
                        <span
                          aria-hidden="true"
                          style={{
                            width: "32px",
                            height: "32px",
                            borderRadius: "50%",
                            background: "#EFE8FD",
                            color: "#8639FA",
                            display: "inline-flex",
                            alignItems: "center",
                            justifyContent: "center",
                          }}
                        >
                          <svg
                            width="16"
                            height="16"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2.6"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          >
                            <path d="M5 12.5l4.5 4.5L19 7.5"></path>
                          </svg>
                        </span>
                        <span
                          className="sr-only"
                          style={{ position: "absolute", width: "1px", height: "1px", overflow: "hidden", clip: "rect(0 0 0 0)" }}
                        >
                          {t("Inbegrepen")}
                        </span>
                      </span>
                    </div>
                    <div
                      style={{
                        padding: "16px 24px",
                        borderTop: "1px solid #E4E6EA",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        gap: "12px",
                      }}
                    >
                      <strong style={{ fontSize: "15px", color: "#1F246C" }}>
                        {t("Responsive")}
                        <Tip label={ta("Uitleg")}>{t("Je site past zich automatisch aan elk scherm aan: telefoon, tablet en laptop.")}</Tip>
                      </strong>
                      <span style={{ flexShrink: "0", display: "inline-flex" }}>
                        <span
                          aria-hidden="true"
                          style={{
                            width: "32px",
                            height: "32px",
                            borderRadius: "50%",
                            background: "#EFE8FD",
                            color: "#8639FA",
                            display: "inline-flex",
                            alignItems: "center",
                            justifyContent: "center",
                          }}
                        >
                          <svg
                            width="16"
                            height="16"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2.6"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          >
                            <path d="M5 12.5l4.5 4.5L19 7.5"></path>
                          </svg>
                        </span>
                        <span
                          className="sr-only"
                          style={{ position: "absolute", width: "1px", height: "1px", overflow: "hidden", clip: "rect(0 0 0 0)" }}
                        >
                          {t("Inbegrepen")}
                        </span>
                      </span>
                    </div>
                    <div
                      style={{ padding: "16px 24px", borderTop: "1px solid #E4E6EA", display: "flex", flexDirection: "column", gap: "4px" }}
                    >
                      <strong style={{ fontSize: "13px", fontWeight: "600", color: "#5A6273" }}>{t("Correcties en verbeteringen")}</strong>
                      <span style={{ fontSize: "15px", fontWeight: "700", color: "#1F246C" }}>{t("Tot 2 weken na oplevering")}</span>
                    </div>
                    <div
                      style={{ padding: "16px 24px", borderTop: "1px solid #E4E6EA", display: "flex", flexDirection: "column", gap: "4px" }}
                    >
                      <strong style={{ fontSize: "13px", fontWeight: "600", color: "#5A6273" }}>
                        {t("E-mailmarketingintegratie")}
                        <Tip label={ta("Uitleg")}>
                          {t("Je site koppelen aan je e-mailprogramma, zodat inschrijvingen en klanten er automatisch in komen.")}
                        </Tip>
                      </strong>
                      <span style={{ fontSize: "15px", fontWeight: "700", color: "#1F246C" }}>
                        {t("Klaviyo of ActiveCampaign (basisinstelling)")}
                      </span>
                    </div>
                    <div
                      style={{ padding: "16px 24px", borderTop: "1px solid #E4E6EA", display: "flex", flexDirection: "column", gap: "4px" }}
                    >
                      <strong style={{ fontSize: "13px", fontWeight: "600", color: "#5A6273" }}>{t("Training en overdracht")}</strong>
                      <span style={{ fontSize: "15px", fontWeight: "700", color: "#1F246C" }}>{t("Persoonlijke walkthrough")}</span>
                    </div>
                    <div
                      style={{
                        padding: "16px 24px",
                        borderTop: "1px solid #E4E6EA",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        gap: "12px",
                      }}
                    >
                      <strong style={{ fontSize: "15px", color: "#1F246C" }}>{t("Strategie en begeleiding")}</strong>
                      <span style={{ flexShrink: "0", display: "inline-flex" }}>
                        <span aria-hidden="true" style={{ color: "#B8BFCC" }}>
                          {t("–")}
                        </span>
                        <span
                          className="sr-only"
                          style={{ position: "absolute", width: "1px", height: "1px", overflow: "hidden", clip: "rect(0 0 0 0)" }}
                        >
                          {t("Niet inbegrepen")}
                        </span>
                      </span>
                    </div>
                    <div
                      style={{ padding: "16px 24px", borderTop: "1px solid #E4E6EA", display: "flex", flexDirection: "column", gap: "4px" }}
                    >
                      <strong style={{ fontSize: "13px", fontWeight: "600", color: "#5A6273" }}>{t("Geschreven content")}</strong>
                      <span style={{ fontSize: "15px", fontWeight: "700", color: "#1F246C" }}>
                        {t("Door AI geschreven, op basis van jouw input")}
                      </span>
                    </div>
                    <div
                      style={{ padding: "16px 24px", borderTop: "1px solid #E4E6EA", display: "flex", flexDirection: "column", gap: "4px" }}
                    >
                      <strong style={{ fontSize: "13px", fontWeight: "600", color: "#5A6273" }}>{t("Algemene voorwaarden")}</strong>
                      <span style={{ fontSize: "15px", fontWeight: "700", color: "#1F246C" }}>{t("Klant levert aan")}</span>
                    </div>
                    <div
                      style={{ padding: "16px 24px", borderTop: "1px solid #E4E6EA", display: "flex", flexDirection: "column", gap: "4px" }}
                    >
                      <strong style={{ fontSize: "13px", fontWeight: "600", color: "#5A6273" }}>{t("Privacybeleid")}</strong>
                      <span style={{ fontSize: "15px", fontWeight: "700", color: "#1F246C" }}>{t("Klant levert aan")}</span>
                    </div>
                    <div
                      style={{ padding: "16px 24px", borderTop: "1px solid #E4E6EA", display: "flex", flexDirection: "column", gap: "4px" }}
                    >
                      <strong style={{ fontSize: "13px", fontWeight: "600", color: "#5A6273" }}>{t("Retour- en garantiebeleid")}</strong>
                      <span style={{ fontSize: "15px", fontWeight: "700", color: "#1F246C" }}>{t("Klant levert aan")}</span>
                    </div>
                    <div
                      style={{ padding: "16px 24px", borderTop: "1px solid #E4E6EA", display: "flex", flexDirection: "column", gap: "4px" }}
                    >
                      <strong style={{ fontSize: "13px", fontWeight: "600", color: "#5A6273" }}>{t("Social-media-accounts")}</strong>
                      <span style={{ fontSize: "15px", fontWeight: "700", color: "#1F246C" }}>{t("Klant levert aan")}</span>
                    </div>
                    <div
                      style={{ padding: "16px 24px", borderTop: "1px solid #E4E6EA", display: "flex", flexDirection: "column", gap: "4px" }}
                    >
                      <strong style={{ fontSize: "13px", fontWeight: "600", color: "#5A6273" }}>
                        {t("Cookiebot (indien nodig)")}
                        <Tip label={ta("Uitleg")}>
                          {t(
                            "Regelt de cookiemelding en de toestemming van bezoekers. Nodig als je site cookies plaatst voor bijvoorbeeld statistieken of advertenties.",
                          )}
                        </Tip>
                      </strong>
                      <span style={{ fontSize: "15px", fontWeight: "700", color: "#1F246C" }}>{t("€7 per maand")}</span>
                    </div>
                    <div
                      style={{ padding: "16px 24px", borderTop: "1px solid #E4E6EA", display: "flex", flexDirection: "column", gap: "4px" }}
                    >
                      <strong style={{ fontSize: "13px", fontWeight: "600", color: "#5A6273" }}>
                        {t("Hosting (via Shopify)")}
                        <Tip label={ta("Uitleg")}>{t("De server waarop je website draait, zodat hij altijd online is.")}</Tip>
                      </strong>
                      <span style={{ fontSize: "15px", fontWeight: "700", color: "#1F246C" }}>
                        <a
                          href="https://www.shopify.com/nl/prijzen"
                          target="_blank"
                          rel="noopener"
                          className="about-link"
                          style={{ display: "inline-flex", alignItems: "center", gap: "8px", color: "inherit", textDecoration: "none" }}
                        >
                          <span className="l2-txt">{t("Via je Shopify-abonnement")}</span>
                          <span
                            className="svc-arrow"
                            aria-hidden="true"
                            style={{
                              flexShrink: "0",
                              width: "28px",
                              height: "28px",
                              borderRadius: "999px",
                              border: "1px solid #D5DAE3",
                              display: "inline-flex",
                              alignItems: "center",
                              justifyContent: "center",
                            }}
                          >
                            <svg
                              width="13"
                              height="13"
                              viewBox="0 0 24 24"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="2.2"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            >
                              <path d="M7 17L17 7M9 7h8v8"></path>
                            </svg>
                          </span>
                        </a>
                      </span>
                    </div>
                    <div
                      style={{ padding: "16px 24px", borderTop: "1px solid #E4E6EA", display: "flex", flexDirection: "column", gap: "4px" }}
                    >
                      <strong style={{ fontSize: "13px", fontWeight: "600", color: "#5A6273" }}>
                        {t("Domeinregistratie")}
                        <Tip label={ta("Uitleg")}>{t("Het vastleggen van je webadres, zoals jouwbedrijf.nl.")}</Tip>
                      </strong>
                      <span style={{ fontSize: "15px", fontWeight: "700", color: "#1F246C" }}>{t("Afhankelijk van domeinnaam")}</span>
                    </div>
                    <div
                      style={{ padding: "16px 24px", borderTop: "1px solid #E4E6EA", display: "flex", flexDirection: "column", gap: "4px" }}
                    >
                      <strong style={{ fontSize: "13px", fontWeight: "600", color: "#5A6273" }}>{t("Levertijd")}</strong>
                      <span style={{ fontSize: "15px", fontWeight: "700", color: "#1F246C" }}>{t("Vanaf 1,5 maand*")}</span>
                    </div>
                    <div
                      style={{ padding: "16px 24px", borderTop: "1px solid #E4E6EA", display: "flex", flexDirection: "column", gap: "4px" }}
                    >
                      <strong style={{ fontSize: "13px", fontWeight: "600", color: "#5A6273" }}>{t("Meerwerk")}</strong>
                      <span style={{ fontSize: "15px", fontWeight: "700", color: "#1F246C" }}>{t("€130 p/uur")}</span>
                    </div>
                  </div>
                  <div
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
                    }}
                  >
                    <div
                      style={{
                        position: "relative",
                        background: "#FFFFFF",
                        color: "#1F246C",
                        borderRadius: "24px 24px 0 0",
                        padding: "40px 24px 28px",
                        height: "100%",
                        width: "100%",
                        boxSizing: "border-box",
                        display: "flex",
                        flexDirection: "column",
                        alignItems: "center",
                        textAlign: "center",
                        gap: "8px",
                      }}
                    >
                      <h3
                        className="tf-pname"
                        translate="no"
                        style={{
                          margin: "0",
                          fontFamily: "var(--font-display)",
                          fontWeight: "700",
                          fontSize: "34px",
                          lineHeight: "1.05",
                          color: "inherit",
                        }}
                      >
                        {"Premium"}
                      </h3>
                      <span style={{ fontSize: "13px", fontWeight: "600", color: "#5A6273", marginTop: "16px" }}>{t("vanaf")}</span>
                      <span
                        className="tf-price"
                        style={{
                          fontFamily: "var(--font-display)",
                          fontWeight: "700",
                          fontSize: "56px",
                          lineHeight: "1",
                          letterSpacing: "-0.02em",
                          marginTop: "4px",
                          color: "inherit",
                        }}
                      >
                        {t("€9.997")}
                      </span>
                      <span className="tf-pm" style={{ fontSize: "14px", fontWeight: "600", color: "#5A6273" }}>
                        {t("eenmalig, ex. btw")}
                      </span>
                      <div style={{ marginTop: "auto", paddingTop: "24px", width: "100%" }}>
                        <a
                          href="https://calendly.com/vrijblijvendgesprek/"
                          target="_blank"
                          rel="noopener"
                          className="k3-out"
                          style={{
                            background: "transparent",
                            color: "#1F246C",
                            border: "1px solid #1F246C",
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
                          }}
                        >
                          {t("Plan je groeigesprek")}
                          <svg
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
                            <path d="M5 12h14M13 6l6 6-6 6"></path>
                          </svg>
                        </a>
                      </div>
                    </div>
                    <div
                      style={{ padding: "16px 24px", borderTop: "1px solid #E4E6EA", display: "flex", flexDirection: "column", gap: "4px" }}
                    >
                      <strong style={{ fontSize: "13px", fontWeight: "600", color: "#5A6273" }}>{t("Ontwerp")}</strong>
                      <span style={{ fontSize: "15px", fontWeight: "700", color: "#1F246C" }}>
                        {t("Volledig op maat, op basis van huisstijlhandboek")}
                      </span>
                    </div>
                    <div
                      style={{ padding: "16px 24px", borderTop: "1px solid #E4E6EA", display: "flex", flexDirection: "column", gap: "4px" }}
                    >
                      <strong style={{ fontSize: "13px", fontWeight: "600", color: "#5A6273" }}>
                        {t("Shopify-setup en configuratie")}
                      </strong>
                      <span style={{ fontSize: "15px", fontWeight: "700", color: "#1F246C" }}>{t("Incl. geavanceerde instellingen")}</span>
                    </div>
                    <div
                      style={{ padding: "16px 24px", borderTop: "1px solid #E4E6EA", display: "flex", flexDirection: "column", gap: "4px" }}
                    >
                      <strong style={{ fontSize: "13px", fontWeight: "600", color: "#5A6273" }}>
                        {t("Producten toevoegen")}
                        <Tip label={ta("Uitleg")}>
                          {t("API, CSV en JSON zijn manieren om al je productgegevens in één keer te importeren.")}
                        </Tip>
                      </strong>
                      <span style={{ fontSize: "15px", fontWeight: "700", color: "#1F246C" }}>
                        {t("Tot 100+ (import via API of CSV/JSON)")}
                      </span>
                    </div>
                    <div
                      style={{
                        padding: "16px 24px",
                        borderTop: "1px solid #E4E6EA",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        gap: "12px",
                      }}
                    >
                      <strong style={{ fontSize: "15px", color: "#1F246C" }}>
                        {t("SSL-certificaat")}
                        <Tip label={ta("Uitleg")}>{t("Zorgt voor een beveiligde verbinding: het slotje in de browser.")}</Tip>
                      </strong>
                      <span style={{ flexShrink: "0", display: "inline-flex" }}>
                        <span
                          aria-hidden="true"
                          style={{
                            width: "32px",
                            height: "32px",
                            borderRadius: "50%",
                            background: "#EFE8FD",
                            color: "#8639FA",
                            display: "inline-flex",
                            alignItems: "center",
                            justifyContent: "center",
                          }}
                        >
                          <svg
                            width="16"
                            height="16"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2.6"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          >
                            <path d="M5 12.5l4.5 4.5L19 7.5"></path>
                          </svg>
                        </span>
                        <span
                          className="sr-only"
                          style={{ position: "absolute", width: "1px", height: "1px", overflow: "hidden", clip: "rect(0 0 0 0)" }}
                        >
                          {t("Inbegrepen")}
                        </span>
                      </span>
                    </div>
                    <div
                      style={{ padding: "16px 24px", borderTop: "1px solid #E4E6EA", display: "flex", flexDirection: "column", gap: "4px" }}
                    >
                      <strong style={{ fontSize: "13px", fontWeight: "600", color: "#5A6273" }}>
                        {t("Betaal- en verzendmethodes instellen")}
                        <Tip label={ta("Uitleg")}>
                          {t("Mollie en Stripe zijn betaalproviders: daarmee betalen klanten veilig met iDEAL, creditcard en meer.")}
                        </Tip>
                      </strong>
                      <span style={{ fontSize: "15px", fontWeight: "700", color: "#1F246C" }}>{t("Mollie of Stripe")}</span>
                    </div>
                    <div
                      style={{
                        padding: "16px 24px",
                        borderTop: "1px solid #E4E6EA",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        gap: "12px",
                      }}
                    >
                      <strong style={{ fontSize: "15px", color: "#1F246C" }}>
                        {t("Basis-SEO")}
                        <Tip label={ta("Uitleg")}>
                          {t("SEO: zorgen dat Google je pagina's goed begrijpt en vindt. Performance: je site laadt snel.")}
                        </Tip>{" "}
                        {t("en performance-optimalisatie")}
                      </strong>
                      <span style={{ flexShrink: "0", display: "inline-flex" }}>
                        <span
                          aria-hidden="true"
                          style={{
                            width: "32px",
                            height: "32px",
                            borderRadius: "50%",
                            background: "#EFE8FD",
                            color: "#8639FA",
                            display: "inline-flex",
                            alignItems: "center",
                            justifyContent: "center",
                          }}
                        >
                          <svg
                            width="16"
                            height="16"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2.6"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          >
                            <path d="M5 12.5l4.5 4.5L19 7.5"></path>
                          </svg>
                        </span>
                        <span
                          className="sr-only"
                          style={{ position: "absolute", width: "1px", height: "1px", overflow: "hidden", clip: "rect(0 0 0 0)" }}
                        >
                          {t("Inbegrepen")}
                        </span>
                      </span>
                    </div>
                    <div
                      style={{
                        padding: "16px 24px",
                        borderTop: "1px solid #E4E6EA",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        gap: "12px",
                      }}
                    >
                      <strong style={{ fontSize: "15px", color: "#1F246C" }}>
                        {t("Mobile first design")}
                        <Tip label={ta("Uitleg")}>
                          {t("We ontwerpen eerst voor de telefoon, omdat de meeste bezoekers daar binnenkomen.")}
                        </Tip>
                      </strong>
                      <span style={{ flexShrink: "0", display: "inline-flex" }}>
                        <span
                          aria-hidden="true"
                          style={{
                            width: "32px",
                            height: "32px",
                            borderRadius: "50%",
                            background: "#EFE8FD",
                            color: "#8639FA",
                            display: "inline-flex",
                            alignItems: "center",
                            justifyContent: "center",
                          }}
                        >
                          <svg
                            width="16"
                            height="16"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2.6"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          >
                            <path d="M5 12.5l4.5 4.5L19 7.5"></path>
                          </svg>
                        </span>
                        <span
                          className="sr-only"
                          style={{ position: "absolute", width: "1px", height: "1px", overflow: "hidden", clip: "rect(0 0 0 0)" }}
                        >
                          {t("Inbegrepen")}
                        </span>
                      </span>
                    </div>
                    <div
                      style={{
                        padding: "16px 24px",
                        borderTop: "1px solid #E4E6EA",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        gap: "12px",
                      }}
                    >
                      <strong style={{ fontSize: "15px", color: "#1F246C" }}>
                        {t("Responsive")}
                        <Tip label={ta("Uitleg")}>{t("Je site past zich automatisch aan elk scherm aan: telefoon, tablet en laptop.")}</Tip>
                      </strong>
                      <span style={{ flexShrink: "0", display: "inline-flex" }}>
                        <span
                          aria-hidden="true"
                          style={{
                            width: "32px",
                            height: "32px",
                            borderRadius: "50%",
                            background: "#EFE8FD",
                            color: "#8639FA",
                            display: "inline-flex",
                            alignItems: "center",
                            justifyContent: "center",
                          }}
                        >
                          <svg
                            width="16"
                            height="16"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2.6"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          >
                            <path d="M5 12.5l4.5 4.5L19 7.5"></path>
                          </svg>
                        </span>
                        <span
                          className="sr-only"
                          style={{ position: "absolute", width: "1px", height: "1px", overflow: "hidden", clip: "rect(0 0 0 0)" }}
                        >
                          {t("Inbegrepen")}
                        </span>
                      </span>
                    </div>
                    <div
                      style={{ padding: "16px 24px", borderTop: "1px solid #E4E6EA", display: "flex", flexDirection: "column", gap: "4px" }}
                    >
                      <strong style={{ fontSize: "13px", fontWeight: "600", color: "#5A6273" }}>{t("Correcties en verbeteringen")}</strong>
                      <span style={{ fontSize: "15px", fontWeight: "700", color: "#1F246C" }}>{t("Tot 1 maand na oplevering")}</span>
                    </div>
                    <div
                      style={{ padding: "16px 24px", borderTop: "1px solid #E4E6EA", display: "flex", flexDirection: "column", gap: "4px" }}
                    >
                      <strong style={{ fontSize: "13px", fontWeight: "600", color: "#5A6273" }}>
                        {t("E-mailmarketingintegratie")}
                        <Tip label={ta("Uitleg")}>
                          {t("Je site koppelen aan je e-mailprogramma, zodat inschrijvingen en klanten er automatisch in komen.")}
                        </Tip>
                      </strong>
                      <span style={{ fontSize: "15px", fontWeight: "700", color: "#1F246C" }}>
                        {t("Klaviyo of ActiveCampaign (basisinstelling)")}
                      </span>
                    </div>
                    <div
                      style={{ padding: "16px 24px", borderTop: "1px solid #E4E6EA", display: "flex", flexDirection: "column", gap: "4px" }}
                    >
                      <strong style={{ fontSize: "13px", fontWeight: "600", color: "#5A6273" }}>{t("Training en overdracht")}</strong>
                      <span style={{ fontSize: "15px", fontWeight: "700", color: "#1F246C" }}>
                        {t("Persoonlijke walkthrough + video-opname + e-mailsupport")}
                      </span>
                    </div>
                    <div
                      style={{ padding: "16px 24px", borderTop: "1px solid #E4E6EA", display: "flex", flexDirection: "column", gap: "4px" }}
                    >
                      <strong style={{ fontSize: "13px", fontWeight: "600", color: "#5A6273" }}>{t("Strategie en begeleiding")}</strong>
                      <span style={{ fontSize: "15px", fontWeight: "700", color: "#1F246C" }}>{t("Incl. 2 sessies")}</span>
                    </div>
                    <div
                      style={{ padding: "16px 24px", borderTop: "1px solid #E4E6EA", display: "flex", flexDirection: "column", gap: "4px" }}
                    >
                      <strong style={{ fontSize: "13px", fontWeight: "600", color: "#5A6273" }}>{t("Geschreven content")}</strong>
                      <span style={{ fontSize: "15px", fontWeight: "700", color: "#1F246C" }}>
                        {t("Door AI geschreven, op basis van jouw input")}
                      </span>
                    </div>
                    <div
                      style={{ padding: "16px 24px", borderTop: "1px solid #E4E6EA", display: "flex", flexDirection: "column", gap: "4px" }}
                    >
                      <strong style={{ fontSize: "13px", fontWeight: "600", color: "#5A6273" }}>{t("Algemene voorwaarden")}</strong>
                      <span style={{ fontSize: "15px", fontWeight: "700", color: "#1F246C" }}>{t("Maatwerk door onze jurist")}</span>
                    </div>
                    <div
                      style={{ padding: "16px 24px", borderTop: "1px solid #E4E6EA", display: "flex", flexDirection: "column", gap: "4px" }}
                    >
                      <strong style={{ fontSize: "13px", fontWeight: "600", color: "#5A6273" }}>{t("Privacybeleid")}</strong>
                      <span style={{ fontSize: "15px", fontWeight: "700", color: "#1F246C" }}>{t("Maatwerk door onze jurist")}</span>
                    </div>
                    <div
                      style={{ padding: "16px 24px", borderTop: "1px solid #E4E6EA", display: "flex", flexDirection: "column", gap: "4px" }}
                    >
                      <strong style={{ fontSize: "13px", fontWeight: "600", color: "#5A6273" }}>{t("Retour- en garantiebeleid")}</strong>
                      <span style={{ fontSize: "15px", fontWeight: "700", color: "#1F246C" }}>{t("Maatwerk door onze jurist")}</span>
                    </div>
                    <div
                      style={{ padding: "16px 24px", borderTop: "1px solid #E4E6EA", display: "flex", flexDirection: "column", gap: "4px" }}
                    >
                      <strong style={{ fontSize: "13px", fontWeight: "600", color: "#5A6273" }}>{t("Social-media-accounts")}</strong>
                      <span style={{ fontSize: "15px", fontWeight: "700", color: "#1F246C" }}>
                        {t("Wij maken de accounts aan indien nodig")}
                      </span>
                    </div>
                    <div
                      style={{ padding: "16px 24px", borderTop: "1px solid #E4E6EA", display: "flex", flexDirection: "column", gap: "4px" }}
                    >
                      <strong style={{ fontSize: "13px", fontWeight: "600", color: "#5A6273" }}>
                        {t("Cookiebot (indien nodig)")}
                        <Tip label={ta("Uitleg")}>
                          {t(
                            "Regelt de cookiemelding en de toestemming van bezoekers. Nodig als je site cookies plaatst voor bijvoorbeeld statistieken of advertenties.",
                          )}
                        </Tip>
                      </strong>
                      <span style={{ fontSize: "15px", fontWeight: "700", color: "#1F246C" }}>{t("€7 per maand")}</span>
                    </div>
                    <div
                      style={{ padding: "16px 24px", borderTop: "1px solid #E4E6EA", display: "flex", flexDirection: "column", gap: "4px" }}
                    >
                      <strong style={{ fontSize: "13px", fontWeight: "600", color: "#5A6273" }}>
                        {t("Hosting (via Shopify)")}
                        <Tip label={ta("Uitleg")}>{t("De server waarop je website draait, zodat hij altijd online is.")}</Tip>
                      </strong>
                      <span style={{ fontSize: "15px", fontWeight: "700", color: "#1F246C" }}>
                        <a
                          href="https://www.shopify.com/nl/prijzen"
                          target="_blank"
                          rel="noopener"
                          className="about-link"
                          style={{ display: "inline-flex", alignItems: "center", gap: "8px", color: "inherit", textDecoration: "none" }}
                        >
                          <span className="l2-txt">{t("Via je Shopify-abonnement")}</span>
                          <span
                            className="svc-arrow"
                            aria-hidden="true"
                            style={{
                              flexShrink: "0",
                              width: "28px",
                              height: "28px",
                              borderRadius: "999px",
                              border: "1px solid #D5DAE3",
                              display: "inline-flex",
                              alignItems: "center",
                              justifyContent: "center",
                            }}
                          >
                            <svg
                              width="13"
                              height="13"
                              viewBox="0 0 24 24"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="2.2"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            >
                              <path d="M7 17L17 7M9 7h8v8"></path>
                            </svg>
                          </span>
                        </a>
                      </span>
                    </div>
                    <div
                      style={{ padding: "16px 24px", borderTop: "1px solid #E4E6EA", display: "flex", flexDirection: "column", gap: "4px" }}
                    >
                      <strong style={{ fontSize: "13px", fontWeight: "600", color: "#5A6273" }}>
                        {t("Domeinregistratie")}
                        <Tip label={ta("Uitleg")}>{t("Het vastleggen van je webadres, zoals jouwbedrijf.nl.")}</Tip>
                      </strong>
                      <span style={{ fontSize: "15px", fontWeight: "700", color: "#1F246C" }}>{t("Afhankelijk van domeinnaam")}</span>
                    </div>
                    <div
                      style={{ padding: "16px 24px", borderTop: "1px solid #E4E6EA", display: "flex", flexDirection: "column", gap: "4px" }}
                    >
                      <strong style={{ fontSize: "13px", fontWeight: "600", color: "#5A6273" }}>{t("Levertijd")}</strong>
                      <span style={{ fontSize: "15px", fontWeight: "700", color: "#1F246C" }}>{t("Vanaf 2 maanden*")}</span>
                    </div>
                    <div
                      style={{ padding: "16px 24px", borderTop: "1px solid #E4E6EA", display: "flex", flexDirection: "column", gap: "4px" }}
                    >
                      <strong style={{ fontSize: "13px", fontWeight: "600", color: "#5A6273" }}>{t("Meerwerk")}</strong>
                      <span style={{ fontSize: "15px", fontWeight: "700", color: "#1F246C" }}>{t("€130 p/uur")}</span>
                    </div>
                  </div>
                </div>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "16px" }}>
                  <button
                    type="button"
                    className="gal-btn"
                    aria-label={ta("Vorig pakket")}
                    onClick={h.tfmPrev}
                    style={{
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
                      opacity: h.tfmPrevOp,
                    }}
                  >
                    <svg
                      width="20"
                      height="20"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M19 12H5"></path>
                      <path d="M11 6l-6 6 6 6"></path>
                    </svg>
                  </button>
                  <span
                    translate="no"
                    aria-live="polite"
                    style={{ minWidth: "48px", textAlign: "center", fontSize: "15px", fontWeight: "600", color: "#1F246C" }}
                  >
                    {h.tfmCounter}
                  </span>
                  <button
                    type="button"
                    className="gal-btn"
                    aria-label={ta("Volgend pakket")}
                    onClick={h.tfmNext}
                    style={{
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
                      opacity: h.tfmNextOp,
                    }}
                  >
                    <svg
                      width="20"
                      height="20"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M5 12h14"></path>
                      <path d="M13 6l6 6-6 6"></path>
                    </svg>
                  </button>
                </div>
              </div>
            </>
          )}
          <p style={{ margin: "0 auto", maxWidth: "1200px", width: "100%", fontSize: "13px", color: "#5A6273" }}>
            {t("* Afhankelijk van tijdige aanlevering door jou.")}
          </p>
        </div>
      </section>
      <section id="hosting" className="pj-wrap pj-sec" style={{ background: "#FFFFFF", padding: "112px 40px 112px" }}>
        <div
          className="wd-host2"
          style={{
            maxWidth: "1280px",
            margin: "0 auto",
            display: "grid",
            gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
            gap: "24px",
            alignItems: "stretch",
          }}
        >
          <div
            className="wd-host"
            style={{
              margin: "0",
              boxSizing: "border-box",
              display: "flex",
              flexDirection: "column",
              gap: "32px",
              background: "#F2F8FE",
              borderRadius: "24px",
              padding: "48px",
            }}
          >
            <div style={{ display: "flex", flexDirection: "column", gap: "16px", alignItems: "flex-start" }}>
              <span
                translate="no"
                style={{
                  fontSize: "13px",
                  fontWeight: "700",
                  letterSpacing: "0.1em",
                  textTransform: "uppercase",
                  color: "#0B6DB8",
                  background: "#E3F1FD",
                  padding: "8px 12px",
                  borderRadius: "999px",
                }}
              >
                {"Hosting"}
              </span>
              <h2
                style={{
                  margin: "0",
                  color: "#1F246C",
                  fontFamily: "var(--font-display)",
                  fontWeight: "700",
                  fontSize: "clamp(28px, 2.8vw, 38px)",
                  lineHeight: "1.05",
                  letterSpacing: "-0.025em",
                }}
              >
                {t("Live? Dan houden wij je site")}{" "}
                <Accent from="#8639FA" to="#0F8AE5">
                  <span
                    className="grad-text"
                    style={{
                      background: "linear-gradient(90deg, #8639FA 0%, #0F8AE5 100%)",
                      WebkitBackgroundClip: "text",
                      backgroundClip: "text",
                      WebkitTextFillColor: "transparent",
                    }}
                  >
                    {t("in de lucht.")}
                  </span>
                </Accent>
              </h2>
              <p style={{ margin: "0", fontSize: "17px", lineHeight: "1.65", color: "#3A4150", maxWidth: "560px" }}>
                {t(
                  "Je nieuwe site draait het best bij ons. We zetten hem op onze eigen servers in Amsterdam en houden hem snel, veilig en up-to-date. Zo heb je één aanspreekpunt voor je hele website.",
                )}
              </p>
              <span style={{ fontSize: "15px", fontWeight: "600", color: "#5A6273" }}>{t("Vanaf €10,99 per maand, ex. btw")}</span>
              <a
                href={href("DienstHosting")}
                className="k3-out"
                style={{
                  marginTop: "8px",
                  display: "inline-flex",
                  alignItems: "center",
                  minHeight: "52px",
                  padding: "0 28px",
                  borderRadius: "8px",
                  border: "1px solid #1F246C",
                  color: "#1F246C",
                  textDecoration: "none",
                  fontWeight: "700",
                  fontSize: "17px",
                }}
              >
                {t("Bekijk hosting")}
                <svg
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
                  <path d="M5 12h14M13 6l6 6-6 6"></path>
                </svg>
              </a>
            </div>
            <ul style={{ margin: "0", padding: "0", listStyle: "none", display: "flex", flexDirection: "column", gap: "12px" }}>
              <li
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "16px",
                  background: "#FFFFFF",
                  borderRadius: "16px",
                  padding: "16px 20px",
                  fontWeight: "600",
                  fontSize: "17px",
                  color: "#1F246C",
                }}
              >
                <span
                  aria-hidden="true"
                  style={{
                    flex: "none",
                    width: "32px",
                    height: "32px",
                    borderRadius: "999px",
                    background: "linear-gradient(135deg, #8639FA 0%, #0F8AE5 100%)",
                    display: "inline-flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#FFFFFF"
                    strokeWidth="3"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M5 12.5l4.5 4.5L19 7.5"></path>
                  </svg>
                </span>
                <span>
                  {t("99,9% uptime-garantie")}
                  <Tip label={ta("Uitleg")} plain>
                    {t("Uptime: de tijd dat je website online en bereikbaar is.")}
                  </Tip>
                </span>
              </li>
              <li
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "16px",
                  background: "#FFFFFF",
                  borderRadius: "16px",
                  padding: "16px 20px",
                  fontWeight: "600",
                  fontSize: "17px",
                  color: "#1F246C",
                }}
              >
                <span
                  aria-hidden="true"
                  style={{
                    flex: "none",
                    width: "32px",
                    height: "32px",
                    borderRadius: "999px",
                    background: "linear-gradient(135deg, #8639FA 0%, #0F8AE5 100%)",
                    display: "inline-flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#FFFFFF"
                    strokeWidth="3"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M5 12.5l4.5 4.5L19 7.5"></path>
                  </svg>
                </span>
                <span>{t("Servers in Amsterdam")}</span>
              </li>
              <li
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "16px",
                  background: "#FFFFFF",
                  borderRadius: "16px",
                  padding: "16px 20px",
                  fontWeight: "600",
                  fontSize: "17px",
                  color: "#1F246C",
                }}
              >
                <span
                  aria-hidden="true"
                  style={{
                    flex: "none",
                    width: "32px",
                    height: "32px",
                    borderRadius: "999px",
                    background: "linear-gradient(135deg, #8639FA 0%, #0F8AE5 100%)",
                    display: "inline-flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#FFFFFF"
                    strokeWidth="3"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M5 12.5l4.5 4.5L19 7.5"></path>
                  </svg>
                </span>
                <span>
                  {t("SSL-certificaat")}
                  <Tip label={ta("Uitleg")} plain>
                    {t("SSL-certificaat: zorgt voor het slotje in de browser en een beveiligde verbinding (https).")}
                  </Tip>{" "}
                  {t("inbegrepen")}
                </span>
              </li>
              <li
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "16px",
                  background: "#FFFFFF",
                  borderRadius: "16px",
                  padding: "16px 20px",
                  fontWeight: "600",
                  fontSize: "17px",
                  color: "#1F246C",
                }}
              >
                <span
                  aria-hidden="true"
                  style={{
                    flex: "none",
                    width: "32px",
                    height: "32px",
                    borderRadius: "999px",
                    background: "linear-gradient(135deg, #8639FA 0%, #0F8AE5 100%)",
                    display: "inline-flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#FFFFFF"
                    strokeWidth="3"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M5 12.5l4.5 4.5L19 7.5"></path>
                  </svg>
                </span>
                <span>{t("Support op werkdagen")}</span>
              </li>
            </ul>
          </div>
          <div
            className="wd-host"
            style={{
              margin: "0",
              boxSizing: "border-box",
              display: "flex",
              flexDirection: "column",
              gap: "32px",
              background: "#F2F8FE",
              borderRadius: "24px",
              padding: "48px",
            }}
          >
            <div style={{ display: "flex", flexDirection: "column", gap: "16px", alignItems: "flex-start" }}>
              <span
                translate="no"
                style={{
                  fontSize: "13px",
                  fontWeight: "700",
                  letterSpacing: "0.1em",
                  textTransform: "uppercase",
                  color: "#6B2BD9",
                  background: "#EFE8FD",
                  padding: "8px 12px",
                  borderRadius: "999px",
                }}
              >
                {"Onderhoud"}
              </span>
              <h2
                style={{
                  margin: "0",
                  color: "#1F246C",
                  fontFamily: "var(--font-display)",
                  fontWeight: "700",
                  fontSize: "clamp(28px, 2.8vw, 38px)",
                  lineHeight: "1.05",
                  letterSpacing: "-0.025em",
                }}
              >
                {t("Na de livegang blijft je site")}{" "}
                <Accent from="#8639FA" to="#0F8AE5">
                  <span
                    className="grad-text"
                    style={{
                      background: "linear-gradient(90deg, #8639FA 0%, #0F8AE5 100%)",
                      WebkitBackgroundClip: "text",
                      backgroundClip: "text",
                      WebkitTextFillColor: "transparent",
                    }}
                  >
                    {t("in topvorm.")}
                  </span>
                </Accent>
              </h2>
              <p style={{ margin: "0", fontSize: "17px", lineHeight: "1.65", color: "#3A4150", maxWidth: "560px" }}>
                {t(
                  "Met een onderhoudsabonnement houden wij je website veilig, snel en up-to-date. Een kleine aanpassing nodig? Dan stuur je ons een berichtje en regelen wij het.",
                )}
              </p>
              <span style={{ fontSize: "15px", fontWeight: "600", color: "#5A6273" }}>{t("Vanaf €100 per maand, ex. btw")}</span>
              <a
                href={href("DienstOnderhoud")}
                className="k3-out"
                style={{
                  marginTop: "8px",
                  display: "inline-flex",
                  alignItems: "center",
                  minHeight: "52px",
                  padding: "0 28px",
                  borderRadius: "8px",
                  border: "1px solid #1F246C",
                  color: "#1F246C",
                  textDecoration: "none",
                  fontWeight: "700",
                  fontSize: "17px",
                }}
              >
                {t("Bekijk onderhoud")}
                <svg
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
                  <path d="M5 12h14M13 6l6 6-6 6"></path>
                </svg>
              </a>
            </div>
            <ul style={{ margin: "0", padding: "0", listStyle: "none", display: "flex", flexDirection: "column", gap: "12px" }}>
              <li
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "16px",
                  background: "#FFFFFF",
                  borderRadius: "16px",
                  padding: "16px 20px",
                  fontWeight: "600",
                  fontSize: "17px",
                  color: "#1F246C",
                }}
              >
                <span
                  aria-hidden="true"
                  style={{
                    flex: "none",
                    width: "32px",
                    height: "32px",
                    borderRadius: "999px",
                    background: "linear-gradient(135deg, #8639FA 0%, #0F8AE5 100%)",
                    display: "inline-flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#FFFFFF"
                    strokeWidth="3"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M5 12.5l4.5 4.5L19 7.5"></path>
                  </svg>
                </span>
                <span>{t("Updates en beveiliging")}</span>
              </li>
              <li
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "16px",
                  background: "#FFFFFF",
                  borderRadius: "16px",
                  padding: "16px 20px",
                  fontWeight: "600",
                  fontSize: "17px",
                  color: "#1F246C",
                }}
              >
                <span
                  aria-hidden="true"
                  style={{
                    flex: "none",
                    width: "32px",
                    height: "32px",
                    borderRadius: "999px",
                    background: "linear-gradient(135deg, #8639FA 0%, #0F8AE5 100%)",
                    display: "inline-flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#FFFFFF"
                    strokeWidth="3"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M5 12.5l4.5 4.5L19 7.5"></path>
                  </svg>
                </span>
                <span>
                  {t("Regelmatige back-ups")}
                  <Tip label={ta("Uitleg")} plain>
                    {t("Back-up: een reservekopie van je website, zodat we alles snel kunnen terugzetten als er iets misgaat.")}
                  </Tip>
                </span>
              </li>
              <li
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "16px",
                  background: "#FFFFFF",
                  borderRadius: "16px",
                  padding: "16px 20px",
                  fontWeight: "600",
                  fontSize: "17px",
                  color: "#1F246C",
                }}
              >
                <span
                  aria-hidden="true"
                  style={{
                    flex: "none",
                    width: "32px",
                    height: "32px",
                    borderRadius: "999px",
                    background: "linear-gradient(135deg, #8639FA 0%, #0F8AE5 100%)",
                    display: "inline-flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#FFFFFF"
                    strokeWidth="3"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M5 12.5l4.5 4.5L19 7.5"></path>
                  </svg>
                </span>
                <span>{t("Kleine aanpassingen geregeld")}</span>
              </li>
              <li
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "16px",
                  background: "#FFFFFF",
                  borderRadius: "16px",
                  padding: "16px 20px",
                  fontWeight: "600",
                  fontSize: "17px",
                  color: "#1F246C",
                }}
              >
                <span
                  aria-hidden="true"
                  style={{
                    flex: "none",
                    width: "32px",
                    height: "32px",
                    borderRadius: "999px",
                    background: "linear-gradient(135deg, #8639FA 0%, #0F8AE5 100%)",
                    display: "inline-flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#FFFFFF"
                    strokeWidth="3"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M5 12.5l4.5 4.5L19 7.5"></path>
                  </svg>
                </span>
                <span>{t("Eén vast aanspreekpunt")}</span>
              </li>
            </ul>
          </div>
        </div>
      </section>
      <section id="goed-om-te-weten" className="pj-wrap pj-sec" style={{ background: "#FFFFFF", padding: "112px 40px 112px" }}>
        <div style={{ maxWidth: "900px", margin: "0 auto", display: "flex", flexDirection: "column", gap: "32px" }}>
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "16px", textAlign: "center" }}>
            <h2
              style={{
                margin: "0",
                color: "#1F246C",
                fontFamily: "var(--font-display)",
                fontWeight: "700",
                fontSize: "clamp(34px, 4vw, 52px)",
                lineHeight: "1",
                letterSpacing: "-0.025em",
              }}
            >
              {t("Goed om te")}{" "}
              <Accent from="#8639FA" to="#0F8AE5">
                <span
                  className="grad-text"
                  style={{
                    background: "linear-gradient(90deg, #8639FA 0%, #0F8AE5 100%)",
                    WebkitBackgroundClip: "text",
                    backgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                  }}
                >
                  {t("weten.")}
                </span>
              </Accent>
            </h2>
            <p style={{ margin: "0", fontSize: "17px", lineHeight: "1.65", color: "#3A4150" }}>
              {t("Duidelijkheid vooraf, zodat je precies weet waar je aan toe bent.")}
            </p>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
            <details className="tf-faq" style={{ background: "#F2F8FE", borderRadius: "16px", padding: "0 24px" }}>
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
                {t("Hoe lang duurt het?")}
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
              <p style={{ margin: "0 0 12px", fontSize: "15px", lineHeight: "1.65", color: "#3A4150" }}>
                {t("Basic vanaf 1 maand, Standard vanaf 1,5 maand en Premium vanaf 2 maanden.")}
              </p>
              <p style={{ margin: "0 0 20px", fontSize: "15px", lineHeight: "1.65", color: "#3A4150" }}>
                {t("De levertijd hangt af van hoe snel jij teksten, beelden en feedback aanlevert.")}
              </p>
            </details>
            <details className="tf-faq" style={{ background: "#F2F8FE", borderRadius: "16px", padding: "0 24px" }}>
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
                {t("Wat komt er nog bij?")}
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
              <p style={{ margin: "0 0 12px", fontSize: "15px", lineHeight: "1.65", color: "#3A4150" }}>
                {t("Je domeinnaam en hosting")}
                <Tip label={ta("Uitleg")}>
                  {t("De server waarop je website draait, zodat hij altijd online is.")}
                </Tip>{" "}
                {t("betaal je apart. De kosten hangen af van je domeinnaam en je hostingpakket.")}
              </p>
              <p style={{ margin: "0 0 20px", fontSize: "15px", lineHeight: "1.65", color: "#3A4150" }}>
                {t("Plaatst je site cookies voor statistieken of advertenties? Dan komt er Cookiebot")}
                <Tip label={ta("Uitleg")}>
                  {t("Regelt de cookiemelding en de toestemming van bezoekers. Nodig als je site cookies plaatst voor bijvoorbeeld statistieken of advertenties.")}
                </Tip>{" "}
                {t("bij, voor €7 per maand.")}
              </p>
            </details>
            <details className="tf-faq" style={{ background: "#F2F8FE", borderRadius: "16px", padding: "0 24px" }}>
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
                {t("Wat er niet in zit")}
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
              <p style={{ margin: "0 0 20px", fontSize: "15px", lineHeight: "1.65", color: "#3A4150" }}>
                {t("Werk dat niet in je pakket staat, doen we als meerwerk voor €130 per uur, altijd pas na jouw akkoord.")}
              </p>
            </details>
          </div>
        </div>
      </section>
      <section
        id="start"
        className="pj-wrap cta-arrows"
        style={{ background: "linear-gradient(90deg, #8639FA 0%, #0F8AE5 100%)", color: "#FFFFFF", padding: "96px 40px" }}
      >
        <div
          className="pj-cta"
          style={{
            maxWidth: "1080px",
            margin: "0 auto",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            textAlign: "center",
            gap: "24px",
          }}
        >
          <p
            style={{
              margin: "0",
              fontFamily: "var(--font-display)",
              fontSize: "22px",
              fontWeight: "700",
              fontStyle: "italic",
              color: "#FAE84E",
            }}
          >
            {t("Ambition, delivered.")}
          </p>
          <h2
            style={{
              margin: "0",
              color: "#FFFFFF",
              fontFamily: "var(--font-display)",
              fontWeight: "700",
              fontSize: "clamp(40px, 5vw, 64px)",
              lineHeight: "1",
              letterSpacing: "-0.025em",
            }}
          >
            {t("Klaar om te")}{" "}
            <Accent from="#FFFFFF" to="#FFFFFF">
              <span style={{ color: "#FFFFFF" }}>{t("groeien?")}</span>
            </Accent>
          </h2>
          <p style={{ margin: "0", maxWidth: "560px", fontSize: "18px", lineHeight: "1.6", color: "#FFFFFF" }}>
            {t("Vertel ons waar je naartoe wilt. Wij laten zien hoe je er komt.")}
          </p>
          <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "16px", paddingTop: "8px" }}>
            <a
              href="https://calendly.com/vrijblijvendgesprek/"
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
              <svg
                className="slide-arrow"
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
                <path d="M5 12h14M13 6l6 6-6 6"></path>
              </svg>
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
              <svg
                className="slide-arrow"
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
                <path d="M5 12h14M13 6l6 6-6 6"></path>
              </svg>
            </a>
          </div>
          <div className="cta-team" style={{ display: "flex", alignItems: "center", gap: "16px", paddingTop: "8px" }}>
            <span style={{ display: "flex" }}>
              <span
                style={{
                  position: "relative",
                  width: "52px",
                  height: "52px",
                  borderRadius: "50%",
                  overflow: "hidden",
                  background: "#EFE8FD",
                  border: "3px solid #FFFFFF",
                  boxSizing: "border-box",
                  marginLeft: "0px",
                  zIndex: "10",
                  flexShrink: "0",
                }}
              >
                <img
                  src="/media/team/small/karim.webp"
                  alt=""
                  style={{ position: "absolute", left: "-14%", top: "0", width: "128%", height: "auto" }}
                />
              </span>
              <span
                style={{
                  position: "relative",
                  width: "52px",
                  height: "52px",
                  borderRadius: "50%",
                  overflow: "hidden",
                  background: "#FFF6C7",
                  border: "3px solid #FFFFFF",
                  boxSizing: "border-box",
                  marginLeft: "-16px",
                  zIndex: "9",
                  flexShrink: "0",
                }}
              >
                <img
                  src="/media/team/small/deborah.webp"
                  alt=""
                  style={{ position: "absolute", left: "-5%", top: "0", width: "110%", height: "auto" }}
                />
              </span>
              <span
                style={{
                  position: "relative",
                  width: "52px",
                  height: "52px",
                  borderRadius: "50%",
                  overflow: "hidden",
                  background: "#E3F1FD",
                  border: "3px solid #FFFFFF",
                  boxSizing: "border-box",
                  marginLeft: "-16px",
                  zIndex: "8",
                  flexShrink: "0",
                }}
              >
                <img
                  src="/media/team/small/abdelmonim.webp"
                  alt=""
                  style={{ position: "absolute", left: "-14%", top: "0", width: "128%", height: "auto" }}
                />
              </span>
              <span
                style={{
                  position: "relative",
                  width: "52px",
                  height: "52px",
                  borderRadius: "50%",
                  overflow: "hidden",
                  background: "#FFF6C7",
                  border: "3px solid #FFFFFF",
                  boxSizing: "border-box",
                  marginLeft: "-16px",
                  zIndex: "7",
                  flexShrink: "0",
                }}
              >
                <img
                  src="/media/team/small/niek.webp"
                  alt=""
                  style={{ position: "absolute", left: "-14%", top: "0", width: "128%", height: "auto" }}
                />
              </span>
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
