"use client";

import { useEffect, useState } from "react";
import { useTr } from "@/i18n/I18nProvider";

const KEY = "achieve-float-closed";

/**
 * "Klaar voor de volgende stap?" card, bottom right. Shows once you scroll past the hero,
 * hides again near the contact block or the footer, and stays away for the rest of the visit once closed.
 * Hidden on phones (case.css), which have their own CTA bar.
 */
export function FloatCta() {
  const { t, ta } = useTr();
  const [closed, setClosed] = useState(true);
  const [on, setOn] = useState(false);

  useEffect(() => {
    let wasClosed = false;
    try {
      wasClosed = sessionStorage.getItem(KEY) === "1";
    } catch {}
    setClosed(wasClosed);
    if (wasClosed) return;
    const onScroll = () => {
      const end = document.getElementById("start") || document.querySelector("footer");
      const nearEnd = end ? end.getBoundingClientRect().top < window.innerHeight : false;
      setOn(window.scrollY > 640 && !nearEnd);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  if (closed) return null;
  const close = () => {
    setClosed(true);
    try {
      sessionStorage.setItem(KEY, "1");
    } catch {}
  };

  return (
    <aside
      className={`cs-float ${on ? "is-on" : ""}`}
      aria-label={ta("Groeigesprek")}
      aria-hidden={!on}
      style={{
        position: "fixed",
        right: "20px",
        bottom: "20px",
        zIndex: "40",
        width: "292px",
        maxWidth: "calc(100vw - 40px)",
        boxSizing: "border-box",
        background: "#FFFFFF",
        borderRadius: "16px",
        padding: "20px 20px 12px",
        boxShadow: "0 16px 40px rgba(31, 36, 108, 0.2)",
        display: "flex",
        flexDirection: "column",
        gap: "8px",
      }}
    >
      <button
        type="button"
        className="rev-close"
        onClick={close}
        aria-label={ta("Sluiten")}
        tabIndex={on ? 0 : -1}
        style={{
          position: "absolute",
          top: "4px",
          right: "4px",
          width: "44px",
          height: "44px",
          borderRadius: "999px",
          border: "none",
          background: "transparent",
          color: "#1F246C",
          display: "inline-flex",
          alignItems: "center",
          justifyContent: "center",
          cursor: "pointer",
          padding: "0",
        }}
      >
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
          <path d="M6 6l12 12M18 6L6 18"></path>
        </svg>
      </button>
      <p style={{ margin: "0", paddingRight: "32px", fontFamily: "var(--font-display)", fontSize: "19px", fontWeight: "700", lineHeight: "1.1", color: "#1F246C" }}>
        {t("Klaar voor de volgende stap?")}
      </p>
      <p style={{ margin: "0", fontSize: "13px", lineHeight: "1.5", color: "#3A4150" }}>{t("In een groeigesprek kijken we samen hoe je jouw ambitie waarmaakt.")}</p>
      <a
        href="https://calendly.com/vrijblijvendgesprek/"
        target="_blank"
        rel="noopener"
        className="k1-bar"
        tabIndex={on ? 0 : -1}
        style={{
          marginTop: "4px",
          minHeight: "44px",
          display: "inline-flex",
          alignItems: "center",
          justifyContent: "center",
          borderRadius: "8px",
          background: "linear-gradient(90deg, #8639FA 0%, #0F8AE5 100%)",
          color: "#FFFFFF",
          textDecoration: "none",
          fontWeight: "700",
          fontSize: "15px",
        }}
      >
        {t("Plan je groeigesprek")}
      </a>
      <a
        href="tel:+31854016590"
        className="feat-link"
        tabIndex={on ? 0 : -1}
        style={{ alignSelf: "center", display: "inline-flex", alignItems: "center", minHeight: "44px", fontSize: "14px", fontWeight: "600", color: "#1F246C", textDecoration: "none" }}
      >
        {t("Of neem contact op")}
        <svg className="l1-ar" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M5 12h14M13 6l6 6-6 6"></path>
        </svg>
      </a>
    </aside>
  );
}
