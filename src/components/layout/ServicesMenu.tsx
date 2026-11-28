"use client";

import { useTr } from "@/i18n/I18nProvider";
import type { PageId } from "@/i18n/config";
import { Tip } from "@/components/ui/Tip";
import "@/styles/nav-groups.css";

/** One service in the dropdown: page, key for the hover picture, name, short line, picture. */
type Item = { page: PageId; svc: string; name: string; desc: string; img: string; tip?: string };

/** The services, grouped by what they do for the entrepreneur. */
const GROUPS: { label: string; items: Item[] }[] = [
  {
    label: "Merk en website",
    items: [
      { page: "DienstStrategy", svc: "brand-strategy", name: "Brand Strategy", desc: "Positionering en merkrichting", img: "strategy" },
      { page: "DienstBrandBook", svc: "brand-book", name: "Brand Book", desc: "Huisstijl vastgelegd in één boek", img: "brand-book" },
      { page: "DienstLegal", svc: "legal", name: "Legal", desc: "Algemene voorwaarden en contracten", img: "legal" },
      { page: "DienstWebDevelopment", svc: "web-development", name: "Web Development", desc: "Websites en webshops die converteren", img: "web-development" },
    ],
  },
  {
    label: "Content en social",
    items: [
      { page: "DienstVideoMarketing", svc: "video-marketing", name: "Video Marketing", desc: "Video's die je verhaal vertellen", img: "video-marketing" },
      { page: "DienstUGCMarketing", svc: "ugc-marketing", name: "UGC Marketing", desc: "Echte content van echte mensen", img: "ugc-marketing" },
      {
        page: "DienstSMM",
        svc: "social-media-management",
        name: "Social Media Management",
        desc: "Content en community op je kanalen",
        img: "social-media-management",
      },
    ],
  },
  {
    label: "Adverteren",
    items: [
      { page: "DienstSEA", svc: "search-engine-advertising", name: "Search Engine Advertising", desc: "Gevonden worden in Google", img: "search-engine-advertising" },
      {
        page: "DienstSMA",
        svc: "social-media-advertising",
        name: "Social Media Advertising",
        desc: "Advertenties op Meta, TikTok en LinkedIn",
        img: "social-media-advertising",
      },
      { page: "DienstAIA", svc: "ai-advertising", name: "AI Advertising", desc: "Advertenties in ChatGPT", img: "ai-advertising" },
    ],
  },
  {
    label: "Converteren en meten",
    items: [
      { page: "DienstCRO", svc: "cro", name: "Conversion Rate Optimization", desc: "Meer klanten uit je bezoekers", img: "web-development" },
      {
        page: "DienstEmailMarketing",
        svc: "email-marketing",
        name: "Email Marketing",
        desc: "Nieuwsbrieven en automatische flows",
        img: "email-marketing",
        tip: "Flow: een reeks e-mails die automatisch verstuurd wordt na een actie, zoals een aankoop of inschrijving.",
      },
      { page: "DienstDashboard", svc: "dashboard", name: "Dashboard", desc: "Al je resultaten in één overzicht", img: "dashboard" },
    ],
  },
];

/** Left column: groups 1-2, right column: groups 3-4. */
const COLUMNS = [GROUPS.slice(0, 2), GROUPS.slice(2)];

function Arrow({ className }: { className?: string }) {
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

/** "Diensten" dropdown panel: the dark feature card (picture of the hovered service) and the grouped list. */
export function ServicesMenu() {
  const { t, ta, href } = useTr();
  return (
    <div className="nav-dd-panel" aria-label={ta("Alle diensten")}>
      <div className="nav-dd-feature">
        <div>
          <span className="nav-dd-feature-bar" aria-hidden="true"></span>
          <p className="nav-dd-feature-title">{t("Alles in huis om je ambitie waar te maken.")}</p>
          <p className="nav-dd-feature-text">{t("Van strategie tot advertenties: kies waar je wilt beginnen.")}</p>
        </div>
        <a href="https://calendly.com/vrijblijvendgesprek/" className="nav-dd-feature-cta" target="_blank" rel="noopener">
          {t("Plan je groeigesprek")}
          <Arrow />
        </a>
        {GROUPS.flatMap((g) => g.items).map((it) => (
          <div key={it.svc} className="nav-dd-media" data-svc={it.svc} aria-hidden="true">
            <img src={`/media/nav/${it.img}.webp`} alt="" loading="lazy" decoding="async" />
            <span className="nav-dd-media-label">{t(it.name)}</span>
          </div>
        ))}
      </div>
      <div className="nav-dd-grid nav-dd-groups">
        {COLUMNS.map((col, ci) => (
          <div key={ci} className="nav-dd-col">
            {col.map((g) => (
              <div key={g.label} className="nav-dd-group" role="group" aria-label={ta(g.label)}>
                <span className="nav-dd-group-label" aria-hidden="true">
                  {t(g.label)}
                </span>
                {g.items.map((it) => (
                  <a key={it.svc} href={href(it.page)} className="nav-dd-link" data-svc={it.svc}>
                    <span className="nav-dd-name">
                      {t(it.name)}
                      <Arrow className="nav-dd-arrow" />
                    </span>
                    <span className="nav-dd-desc">
                      {t(it.desc)}
                      {it.tip && (
                        <Tip label={ta("Uitleg")} plain>
                          {t(it.tip)}
                        </Tip>
                      )}
                    </span>
                  </a>
                ))}
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
