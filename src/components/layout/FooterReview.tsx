"use client";

import { useEffect, useRef, useState } from "react";
import { useTick } from "@/components/motion/MotionProvider";

export type FooterReviewItem = { quote: string; name: string; role: string; src: "google" | "trustpilot" };

const STAR =
  "M10.788 3.21c.448-1.077 1.976-1.077 2.424 0l2.082 5.006 5.404.434c1.164.093 1.636 1.545.749 2.305l-4.117 3.527 1.257 5.273c.271 1.136-.964 2.033-1.96 1.425L12 18.354 7.373 21.18c-.996.608-2.231-.29-1.96-1.425l1.257-5.273-4.117-3.527c-.887-.76-.415-2.212.749-2.305l5.404-.434 2.082-5.005Z";

/**
 * Review card at the bottom of the footer's brand column. Rotates every 6 s; stops on hover/focus and with reduced motion.
 * On desktop (>= 1100px) it widens to just short of the end of the Menu column, and starts just below the Menu block; the Menu column's divider stops at its last link
 * (via --foot-line-cut, see achieve.css).
 */
export function FooterReview({ items }: { items: FooterReviewItem[] }) {
  const [i, setI] = useState(0);
  const [fade, setFade] = useState(false);
  const [hold, setHold] = useState(false);
  const [wide, setWide] = useState(0);
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    const brand = el?.closest(".foot-brand");
    const menu = el?.closest("footer")?.querySelector<HTMLElement>(".foot-cols > .foot-col");
    if (!el || !brand || !menu) return;
    const mq = window.matchMedia("(min-width: 1100px)");
    const fit = () => {
      const wrap = el.parentElement;
      if (!mq.matches) {
        setWide(0);
        menu.style.removeProperty("--foot-line-cut");
        if (wrap) wrap.style.marginTop = "auto";
        return;
      }
      const b = brand.getBoundingClientRect();
      const m = menu.getBoundingClientRect();
      setWide(Math.max(264, Math.round(m.right - 24 - b.left)));
      // The divider ends at the last Menu link (Contact).
      const links = menu.querySelectorAll(".foot-link");
      const end = links[links.length - 1]?.getBoundingClientRect().bottom ?? el.getBoundingClientRect().top - 24;
      menu.style.setProperty("--foot-line-cut", `${Math.max(0, Math.round(m.bottom - end))}px`);
      // The card starts 32px below the Menu block (at least 24px below the ratings above it).
      const above = wrap?.previousElementSibling?.getBoundingClientRect().bottom;
      if (wrap && above !== undefined) wrap.style.marginTop = `${Math.max(24, Math.round(end + 32 - above))}px`;
    };
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(menu);
    ro.observe(el);
    mq.addEventListener("change", fit);
    return () => {
      ro.disconnect();
      mq.removeEventListener("change", fit);
      menu.style.removeProperty("--foot-line-cut");
    };
  }, []);

  useTick(
    6000,
    () => {
      setFade(true);
      window.setTimeout(() => {
        setI((n) => (n + 1) % items.length);
        setFade(false);
      }, 400);
    },
    items.length > 1 && !hold,
  );

  const r = items[i];
  if (!r) return null;

  return (
    <figure
      ref={ref}
      className="foot-review"
      onMouseEnter={() => setHold(true)}
      onMouseLeave={() => setHold(false)}
      onFocus={() => setHold(true)}
      onBlur={() => setHold(false)}
      style={{
        position: "relative",
        margin: "0",
        maxWidth: wide ? "none" : "264px",
        width: wide ? `${wide}px` : undefined,
        boxSizing: "border-box",
        padding: "20px 20px 16px",
        borderRadius: "16px",
        background: "rgba(255, 255, 255, 0.06)",
        border: "1px solid rgba(255, 255, 255, 0.14)",
        display: "flex",
        flexDirection: "column",
        gap: "12px",
        overflow: "hidden",
      }}
    >
      <span
        aria-hidden="true"
        style={{
          position: "absolute",
          right: "16px",
          top: "-4px",
          fontFamily: "var(--font-display)",
          fontWeight: "700",
          fontSize: "88px",
          lineHeight: "1",
          background: "linear-gradient(90deg, #B48DFF 0%, #5EC0FA 100%)",
          WebkitBackgroundClip: "text",
          backgroundClip: "text",
          WebkitTextFillColor: "transparent",
        }}
      >
        {"”"}
      </span>
      <span aria-hidden="true" style={{ display: "flex", gap: "2px" }}>
        {[0, 1, 2, 3, 4].map((k) => (
          <svg key={k} width="14" height="14" viewBox="0 0 24 24" aria-hidden="true">
            <path d={STAR} fill="#F2C811"></path>
          </svg>
        ))}
      </span>
      <div className="foot-review-body" style={{ display: "flex", flexDirection: "column", gap: "12px", minHeight: wide ? "120px" : "150px", opacity: fade ? 0 : 1, transition: "opacity .4s ease" }}>
        <blockquote style={{ margin: "0", fontFamily: "var(--font-display)", fontWeight: "700", fontSize: wide ? "18px" : "16px", lineHeight: "1.4", color: "#FFFFFF", paddingRight: wide ? "48px" : undefined }}>
          {r.quote}
        </blockquote>
        <figcaption style={{ marginTop: "auto", display: "flex", alignItems: "center", gap: "10px" }}>
          <img src={`/media/icons/${r.src}.svg`} alt="" style={{ width: "16px", height: "16px", display: "block" }} />
          <span style={{ display: "flex", flexDirection: "column", fontSize: "13px", lineHeight: "1.35" }}>
            <strong style={{ color: "#FFFFFF", fontWeight: "600" }}>{r.name}</strong>
            {r.role ? <span style={{ color: "#B8BFCC" }}>{r.role}</span> : null}
          </span>
        </figcaption>
      </div>
      {items.length > 1 ? (
        <span aria-hidden="true" style={{ display: "flex", gap: "6px" }}>
          {items.map((_, j) => (
            <span
              key={j}
              style={{
                height: "6px",
                width: j === i ? "18px" : "6px",
                borderRadius: "3px",
                background: j === i ? "#FAE84E" : "rgba(255, 255, 255, 0.3)",
                transition: "width .3s ease",
              }}
            ></span>
          ))}
        </span>
      ) : null}
    </figure>
  );
}
