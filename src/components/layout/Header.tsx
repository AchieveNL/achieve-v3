"use client";

import { useTr } from "@/i18n/I18nProvider";
import { useEffect, useRef, useState, type MouseEvent } from "react";
import { localeNames, navSection, pathFor, type Locale } from "@/i18n/config";
import { ServicesMenu } from "@/components/layout/ServicesMenu";

/** Languages in the language menu, in this order. */
const LANGS: Locale[] = ["nl", "en", "es", "fr", "de", "pl", "tr", "ar"];

/** "Tarieven" dropdown, grouped like the Diensten menu: link (pricing anchor or page), key for the hover picture, name, picture, vanaf-price. */
type Price = { a: string; page?: "DienstCRO"; svc: string; name: string; img: string; price: string };
const PRICE_GROUPS: { label: string; items: Price[] }[] = [
  {
    label: "Merk en website",
    items: [
      { a: "strategy", svc: "brand-strategy", name: "Brand Strategy", img: "strategy", price: "€1.747" },
      { a: "brand", svc: "brand-book", name: "Brand Book", img: "brand-book", price: "€1.497" },
      { a: "legal", svc: "legal", name: "Legal", img: "legal", price: "€197" },
      { a: "custom", svc: "custom-website", name: "Custom website", img: "web-development", price: "€4.497" },
      { a: "shopify", svc: "shopify-webshop", name: "Shopify webshop", img: "web-development", price: "€4.497" },
    ],
  },
  {
    label: "Content en social",
    items: [
      { a: "video", svc: "video-marketing", name: "Video Marketing", img: "video-marketing", price: "€1.447" },
      { a: "ugc", svc: "ugc-marketing", name: "UGC Marketing", img: "ugc-marketing", price: "€997" },
      { a: "smm", svc: "social-media-management", name: "Social Media Management", img: "social-media-management", price: "€497" },
    ],
  },
  {
    label: "Adverteren",
    items: [
      { a: "sea", svc: "search-engine-advertising", name: "Search Engine Advertising", img: "search-engine-advertising", price: "€1.197" },
      { a: "sma", svc: "social-media-advertising", name: "Social Media Advertising", img: "social-media-advertising", price: "€897" },
      { a: "aia", svc: "ai-advertising", name: "AI-native advertising", img: "ai-advertising", price: "€999" },
    ],
  },
  {
    label: "Converteren en meten",
    items: [
      { a: "email", svc: "email-marketing", name: "Email Marketing", img: "email-marketing", price: "€997" },
      { a: "pakketten", page: "DienstCRO", svc: "cro", name: "Conversion Rate Optimization", img: "web-development", price: "€797" },
      { a: "dash", svc: "dashboard", name: "Dashboard", img: "dashboard", price: "€997" },
    ],
  },
];

const navLink = { color: "#0E1116", textDecoration: "none", padding: "12px 12px", fontWeight: "500" };
const ddLink = { ...navLink, display: "inline-flex", alignItems: "center", gap: "8px" };

function Flag({ l }: { l: Locale }) {
  return (
    <span style={{ display: "inline-flex", width: "18px", height: "18px", flexShrink: "0" }} aria-hidden="true">
      <img src={`/media/flags/${l}.png`} alt="" width="18" height="18" style={{ display: "block", width: "18px", height: "18px" }} />
    </span>
  );
}

function Chevron() {
  return (
    <svg
      className="nav-dd-chev"
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M6 9l6 6 6-6"></path>
    </svg>
  );
}

function Arrow({ className }: { className: string }) {
  return (
    <svg
      className={className}
      width="16"
      height="16"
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

export function Header() {
  const { t, ta, href } = useTr();

  const { locale, page } = useTr();
  const headRef = useRef<HTMLDivElement>(null);
  const [langOpen, setLangOpen] = useState(false);
  const [navOpen, setNavOpen] = useState(false);
  const [dienstenOpen, setDienstenOpen] = useState(false);
  const [tarievenOpen, setTarievenOpen] = useState(false);
  const navOpenRef = useRef(false);
  /** Already on the home page: the logo glides back to the top (with a short press), instead of doing nothing. */
  const onLogo = (e: MouseEvent<HTMLAnchorElement>) => {
    if (page !== "Main" || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    const a = e.currentTarget;
    a.classList.remove("is-pressed");
    void a.offsetWidth; // restart the press animation on repeated clicks
    a.classList.add("is-pressed");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
    setNavOpen(false);
  };
  useEffect(() => {
    navOpenRef.current = navOpen;
  }, [navOpen]);

  // Hide the sticky header while scrolling down on tablet/phone, show it again when scrolling up.
  useEffect(() => {
    let lastY = window.scrollY || 0;
    const onScroll = () => {
      const el = headRef.current;
      if (!el) return;
      const y = window.scrollY || 0;
      const d = y - lastY;
      if (window.innerWidth > 1024 || navOpenRef.current || y < 80) el.classList.remove("is-hidden");
      else if (d > 6) el.classList.add("is-hidden");
      else if (d < -6) el.classList.remove("is-hidden");
      if (Math.abs(d) > 6 || y < 80) lastY = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close the language menu on outside click / Escape.
  useEffect(() => {
    if (!langOpen) return;
    const onDoc = () => setLangOpen(false);
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setLangOpen(false);
    document.addEventListener("click", onDoc);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("click", onDoc);
      document.removeEventListener("keydown", onKey);
    };
  }, [langOpen]);

  const tapMobile = (set: (f: (v: boolean) => boolean) => void) => (e: MouseEvent) => {
    if (window.innerWidth <= 1024) {
      e.preventDefault();
      set((v) => !v);
    }
  };
  const pick = (l: Locale) => () => {
    setLangOpen(false);
    window.location.assign(pathFor(l, page) + window.location.hash);
  };

  /** Language button with its menu; shown in the bar on phones (lang-m) and in the menu on desktop. */
  const langMenu = (
    <>
      <button
        type="button"
        onClick={() => setLangOpen((v) => !v)}
        aria-haspopup="true"
        aria-expanded={langOpen}
        aria-label={ta(String(`Taal kiezen, huidige taal ${localeNames[locale]}`))}
        style={{
          font: "inherit",
          fontWeight: "700",
          fontSize: "15px",
          color: "#0E1116",
          background: "transparent",
          border: "none",
          padding: "12px 12px",
          minHeight: "44px",
          display: "flex",
          alignItems: "center",
          gap: "8px",
          cursor: "pointer",
        }}
      >
        <Flag l={locale} />
        <span>{t(String(locale.toUpperCase()))}</span>
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M6 9l6 6 6-6"></path>
        </svg>
      </button>
      {langOpen && (
        <div
          style={{
            position: "absolute",
            top: "100%",
            right: "0",
            zIndex: "10",
            background: "#FFFFFF",
            border: "1px solid #E4E6EA",
            borderRadius: "5px",
            boxShadow: "0 10px 28px rgba(31, 36, 108, 0.18)",
            padding: "8px",
            display: "flex",
            flexDirection: "column",
            minWidth: "150px",
          }}
        >
          {LANGS.map((l) => (
            <button
              key={l}
              type="button"
              onClick={pick(l)}
              style={{
                font: "inherit",
                fontSize: "15px",
                color: "#0E1116",
                border: "none",
                borderRadius: "4px",
                padding: "12px 16px",
                textAlign: "left",
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                gap: "12px",
                fontWeight: locale === l ? "700" : "400",
                background: locale === l ? "#F2F8FE" : "transparent",
              }}
            >
              <Flag l={l} />
              {l === "ar" ? (
                <span lang="ar" dir="rtl">
                  {t(localeNames[l])}
                </span>
              ) : (
                t(localeNames[l])
              )}
            </button>
          ))}
        </div>
      )}
    </>
  );

  const current = (p: string) => ({
    "aria-current": navSection(page) === p ? ("page" as const) : undefined,
    className: navSection(page) === p ? "nav-current" : undefined,
  });

  return (
    <>
      <div
        className="site-head"
        ref={headRef}
        style={{
          position: "sticky",
          top: "0",
          zIndex: "50",
          background: "rgba(255, 255, 255, 0.55)",
          WebkitBackdropFilter: "blur(18px) saturate(160%)",
          backdropFilter: "blur(18px) saturate(160%)",
          borderBottom: "1px solid rgba(31, 36, 108, 0.08)",
        }}
      >
        <header
          style={{
            maxWidth: "1280px",
            margin: "0 auto",
            padding: "20px 40px",
            display: "flex",
            flexWrap: "wrap",
            gap: "20px",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <a
            href={href("Main")}
            className="logo-link"
            onClick={onLogo}
            style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "2px", color: "#1F246C", textDecoration: "none", padding: "4px 0" }}
          >
            <span style={{ fontFamily: "var(--font-logo)", fontWeight: "700", fontSize: "28px", letterSpacing: "0.14em", paddingLeft: "0.14em", lineHeight: "1" }}>
              {t("ACHIEVE")}
            </span>
            <span
              style={{ fontFamily: "var(--font-logo-sub)", fontWeight: "400", fontSize: "11.5px", letterSpacing: "0.28em", paddingLeft: "0.28em", lineHeight: "1" }}
            >
              {t("DIGITAL AGENCY")}
            </span>
          </a>
          <div className="nav-tools" style={{ alignItems: "center", gap: "4px" }}>
            <div className="lang-m" style={{ position: "relative" }}>
              {langMenu}
            </div>
            <button
              type="button"
              className="nav-burger"
              onClick={() => setNavOpen((v) => !v)}
              aria-expanded={navOpen}
              aria-controls="hoofdmenu"
              aria-label={ta("Menu")}
              style={{
                font: "inherit",
                width: "48px",
                height: "48px",
                border: "none",
                borderRadius: "8px",
                background: "transparent",
                padding: "0",
                color: "#1F246C",
                alignItems: "center",
                justifyContent: "center",
                cursor: "pointer",
              }}
            >
              {navOpen ? (
                <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                  <path d="M5 5l14 14M19 5L5 19"></path>
                </svg>
              ) : (
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                  <path d="M3 6.5h18M3 12h18M3 17.5h18"></path>
                </svg>
              )}
            </button>
          </div>
          <nav
            id="hoofdmenu"
            aria-label={ta("Hoofdmenu")}
            className={`main-nav ${navOpen ? "is-open" : ""}`}
            style={{ display: "flex", flexWrap: "wrap", gap: "4px", alignItems: "center" }}
          >
            <div className={`nav-dd ${dienstenOpen ? "is-open" : ""}`}>
              <a href={href("Main", "diensten")} aria-haspopup="true" aria-expanded={dienstenOpen} onClick={tapMobile(setDienstenOpen)} style={ddLink}>
                {t("Diensten")}
                <Chevron />
              </a>
              <ServicesMenu />
            </div>
            <a href={href("Projecten")} {...current("Projecten")} style={navLink}>
              {t("Projecten")}
            </a>
            <div className={`nav-dd ${tarievenOpen ? "is-open" : ""}`}>
              <a href={href("Tarieven")} aria-haspopup="true" aria-expanded={tarievenOpen} onClick={tapMobile(setTarievenOpen)} style={ddLink}>
                {t("Tarieven")}
                <Chevron />
              </a>
              <div className="nav-dd-panel" aria-label={ta("Tarieven per dienst")}>
                <div className="nav-dd-feature">
                  <div>
                    <span className="nav-dd-feature-bar" aria-hidden="true"></span>
                    <p className="nav-dd-feature-title">{t("Vooraf weten waar je aan toe bent.")}</p>
                    <p className="nav-dd-feature-text">{t("Heldere vanaf-prijzen per dienst. In je voorstel zie je precies wat jouw traject kost.")}</p>
                  </div>
                  <a href="https://calendly.com/vrijblijvendgesprek/" className="nav-dd-feature-cta" target="_blank" rel="noopener">
                    {t("Plan je groeigesprek")}
                    <Arrow className="" />
                  </a>
                  {PRICE_GROUPS.flatMap((g) => g.items).map((p) => (
                    <div key={p.svc} className="nav-dd-media" data-svc={p.svc} aria-hidden="true">
                      <img src={`/media/nav/${p.img}.webp`} alt="" loading="lazy" decoding="async" />
                      <span className="nav-dd-media-label">{t(p.name)}</span>
                    </div>
                  ))}
                </div>
                <div className="nav-dd-grid nav-dd-groups">
                  {PRICE_GROUPS.map((g) => (
                    <div key={g.label} className="nav-dd-group" role="group" aria-label={ta(g.label)}>
                      <span className="nav-dd-group-label" aria-hidden="true">
                        {t(g.label)}
                      </span>
                      {g.items.map((p) => (
                        <a key={p.svc} href={p.page ? href(p.page, p.a) : href("Tarieven", p.a)} className="nav-dd-link" data-svc={p.svc}>
                          <span className="nav-dd-name">
                            {t(p.name)}
                            <Arrow className="nav-dd-arrow" />
                          </span>
                          <span className="nav-dd-desc">
                            {t("Vanaf")} <strong style={{ color: "#1F246C", fontWeight: "700" }}>{t(p.price)}</strong> {t("ex. btw")}
                          </span>
                        </a>
                      ))}
                    </div>
                  ))}
                </div>
              </div>
            </div>
            <a href={href("WerkenBij")} {...current("WerkenBij")} style={navLink}>
              {t("Werken bij")}
            </a>
            <a href={href("OverOns")} {...current("OverOns")} style={navLink}>
              {t("Over ons")}
            </a>
            <a href={href("Contact")} {...current("Contact")} style={navLink}>
              {t("Contact")}
            </a>
            <div style={{ position: "relative", marginLeft: "4px" }}>{langMenu}</div>
            <a
              href="https://calendly.com/vrijblijvendgesprek/"
              target="_blank"
              rel="noopener"
              className="glow"
              style={{
                background: "linear-gradient(90deg, #8639FA 0%, #0F8AE5 100%)",
                color: "#FFFFFF",
                textDecoration: "none",
                padding: "12px 24px",
                marginLeft: "8px",
                borderRadius: "8px",
                fontWeight: "700",
                fontSize: "19px",
                display: "inline-flex",
                alignItems: "center",
                gap: "12px",
              }}
            >
              {t("Plan je groeigesprek")}
            </a>
          </nav>
        </header>
      </div>
    </>
  );
}
