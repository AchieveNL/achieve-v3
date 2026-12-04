"use client";

import { useMemo, useState } from "react";
import { useTr } from "@/i18n/I18nProvider";
import { Accent } from "@/components/ui/Accent";
import { terms } from "@/data/marketingtermen";

/** Label colours per service, as in the design system (T1 brand, T2 website, T3 marketing, neutral). */
const TONE: Record<string, string> = {
  "Brand Strategy": "t1",
  "Brand Book": "t1",
  "Web Development": "t2",
  "Conversion Rate Optimization": "t2",
  Legal: "t0",
  Dashboard: "t0",
};
/** Two example cards floating on the right of the hero (decoration only). */
const DECO = [
  { term: "ROAS (return on ad spend)", short: "ROAS", cls: "mt-f1" },
  { term: "CTA (call-to-action)", short: "CTA", cls: "mt-f2" },
];
const LETTERS = ["#", ..."ABCDEFGHIJKLMNOPQRSTUVWXYZ"];
const letterOf = (term: string) => (/^[0-9]/.test(term) ? "#" : term[0].toUpperCase());

export function MarketingtermenContent() {
  const { t, ta, href } = useTr();
  const [query, setQuery] = useState("");
  const [letter, setLetter] = useState("");

  const q = query.trim().toLowerCase();
  const matches = useMemo(
    () => terms.filter((x) => !q || `${x.term} ${t(x.uitleg)} ${x.dienst}`.toLowerCase().includes(q)),
    [q, t],
  );
  const present = new Set(matches.map((x) => letterOf(x.term)));
  const shown = letter ? matches.filter((x) => letterOf(x.term) === letter) : matches;
  const groups: { letter: string; items: typeof terms }[] = [];
  for (const x of shown) {
    const l = letterOf(x.term);
    if (!groups.length || groups[groups.length - 1].letter !== l) groups.push({ letter: l, items: [] });
    groups[groups.length - 1].items.push(x);
  }
  const filtered = !!q || !!letter;
  const count = filtered
    ? `${shown.length} ${shown.length === 1 ? t("term gevonden") : t("termen gevonden")}`
    : `${terms.length} ${t("termen, en er komen er steeds meer bij")}`;

  return (
    <>
      <section className="mt-hero">
        <div className="mt-wrap">
          <div className="mt-deco" aria-hidden="true">
            <span className="mt-ring" style={{ width: 420, height: 420, right: -60, top: -90 }} />
            <span className="mt-ring" style={{ width: 220, height: 220, right: 380, top: 170 }} />
            <span className="mt-dot" style={{ right: 400, top: 20, background: "#5EC0FA" }} />
            <span className="mt-dot" style={{ right: 30, top: 250, background: "#FAE84E", width: 10, height: 10 }} />
            <span className="mt-dot" style={{ right: 200, top: 340, background: "#B48DFF", width: 6, height: 6 }} />
            {DECO.map((d) => {
              const x = terms.find((y) => y.term === d.term)!;
              return (
                <div key={d.term} className={`mt-float ${d.cls}`}>
                  <b translate="no">{d.short}</b>
                  <p>{t(x.uitleg)}</p>
                  <span className={`mt-lbl ${TONE[x.dienst] ?? "t3"}`} translate="no">{x.dienst}</span>
                </div>
              );
            })}
          </div>
          <span className="mt-eyebrow">{t("Marketingtermen")}</span>
          <h1>
            {t("Marketing in")}{" "}
            <Accent from="#B48DFF" to="#5EC0FA">
              <span className="mt-grad">{t("gewone taal.")}</span>
            </Accent>
          </h1>
          <p className="mt-intro">{t("Kom je een woord tegen op onze site dat je niet kent? Hier staat wat het betekent, kort en zonder vakjargon.")}</p>
          <label className="mt-search">
            <span className="mt-sr">{t("Zoek een term")}</span>
            <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
              <circle cx="11" cy="11" r="7" />
              <path d="M20 20l-3.5-3.5" />
            </svg>
            <input
              type="search"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setLetter("");
              }}
              placeholder={ta("Zoek een term, bijvoorbeeld ROAS of conversie")}
            />
          </label>
          <p className="mt-count" aria-live="polite">
            {count}
          </p>
          <nav className="mt-letters" aria-label={ta("Beginletter")}>
            <button
              type="button"
              className={!filtered ? "is-on" : undefined}
              onClick={() => {
                setLetter("");
                setQuery("");
              }}
            >
              {t("Alles")}
            </button>
            {LETTERS.map((l) => (
              <button
                key={l}
                type="button"
                className={letter === l ? "is-on mt-l" : "mt-l"}
                disabled={!present.has(l)}
                aria-pressed={letter === l}
                onClick={() => setLetter(letter === l ? "" : l)}
              >
                {l}
              </button>
            ))}
          </nav>
        </div>
      </section>

      <section className="mt-body">
        <div className="mt-wrap mt-list">
          {groups.length === 0 && (
            <div className="mt-empty">
              <p className="mt-empty-title">
                {t("Geen term gevonden voor")} ‘{query}’.
              </p>
              <p>
                {t("Mis je een woord? Mail het naar")} <a href="mailto:info@achieve.nl">info@achieve.nl</a>
                {t(", dan zetten we het erbij.")}
              </p>
            </div>
          )}
          {groups.map((g) => (
            <div key={g.letter} className="mt-group">
              <h2>{g.letter}</h2>
              <div className="mt-grid">
                {g.items.map((x) => (
                  <article key={x.term} className="mt-card" id={x.term.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "")}>
                    <h3 translate="no">{x.term}</h3>
                    <p>{t(x.uitleg)}</p>
                    <div className="mt-used">
                      <span>{t("Gebruikt bij")}</span>
                      <a href={href(x.page)} className={`mt-lbl ${TONE[x.dienst] ?? "t3"}`} translate="no">
                        {x.dienst}
                      </a>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
