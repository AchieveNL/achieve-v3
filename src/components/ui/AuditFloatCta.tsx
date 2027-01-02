"use client";

import { useEffect, useId, useRef, useState, type FormEvent } from "react";
import { useTr } from "@/i18n/I18nProvider";
import { sendAuditRequest } from "@/lib/sendLead";
import { saveAuditRequest, subscribeToMails } from "@/lib/klaviyo";

const KEY = "achieve-audit-float-closed";
const SOURCE = "Mini-audit Brand Strategy";
/** Deborah makes the audit in these languages; visitors on other pages get it in English and are told so. */
const AUDIT_LOCALES = ["nl", "en", "fr"];

type State = "idle" | "busy" | "done" | "error";

/**
 * "Hoe sterk is jouw merkstrategie?" card on Brand Strategy, instead of the general FloatCta.
 * Same place and scroll behaviour; the button opens a short form in the card itself.
 * Every request goes to info@achieve.nl and to Klaviyo. Only people who tick the box are subscribed to the mailings.
 */
export function AuditFloatCta() {
  const { t, ta, href, locale } = useTr();
  const [closed, setClosed] = useState(true);
  const [inView, setInView] = useState(false);
  const [open, setOpen] = useState(false);
  const [state, setState] = useState<State>("idle");
  const [news, setNews] = useState(false);
  const firstField = useRef<HTMLInputElement>(null);
  const doneText = useRef<HTMLParagraphElement>(null);
  const id = useId();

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
      setInView(window.scrollY > 640 && !nearEnd);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  useEffect(() => {
    if (open) firstField.current?.focus({ preventScroll: true });
  }, [open]);
  useEffect(() => {
    if (state === "done") doneText.current?.focus({ preventScroll: true });
  }, [state]);

  if (closed) return null;
  // Once the form is open it stays put, so nobody loses what they typed by scrolling.
  const on = inView || open;
  const tab = on ? 0 : -1;

  const close = () => {
    setClosed(true);
    try {
      sessionStorage.setItem(KEY, "1");
    } catch {}
  };

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (state === "busy") return;
    const data = new FormData(e.currentTarget);
    const get = (k: string) => String(data.get(k) ?? "").trim();
    const req = { firstName: get("naam"), company: get("bedrijf"), link: get("link"), email: get("email") };
    setState("busy");
    const [mailed, saved] = await Promise.all([
      sendAuditRequest({ naam: req.firstName, bedrijf: req.company, link: req.link, email: req.email, taal: locale, nieuwsbrief: news ? "ja" : "nee", bron: window.location.pathname }),
      saveAuditRequest({ ...req, locale, source: SOURCE }),
    ]);
    // One of the two is enough: the request is kept, so the visitor should not be told it failed.
    const ok = mailed || saved;
    if (ok && news) await subscribeToMails({ email: req.email, firstName: req.firstName, locale, source: SOURCE });
    setState(ok ? "done" : "error");
  }

  return (
    <aside className={`cs-float af-card ${on ? "is-on" : ""} ${open ? "is-open" : ""}`} aria-label={ta("Gratis mini-audit")} aria-hidden={!on}>
      <button type="button" className="rev-close af-close" onClick={close} aria-label={ta("Sluiten")} tabIndex={tab}>
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
          <path d="M6 6l12 12M18 6L6 18"></path>
        </svg>
      </button>
      {state === "done" ? (
        <>
          <p className="af-title" ref={doneText} tabIndex={-1} role="status">
            {t("Bedankt voor je aanvraag!")}
          </p>
          <p className="af-text">{t("We gaan naar je merk kijken en mailen je de mini-audit.")}</p>
          {news && <p className="af-text">{t("Check ook je inbox om je aanmelding voor onze mails te bevestigen.")}</p>}
        </>
      ) : open ? (
        <form className="af-form" onSubmit={submit}>
          <p className="af-title">{t("Waar mogen we naar kijken?")}</p>
          <label htmlFor={`${id}n`}>{t("Voornaam")}</label>
          <input id={`${id}n`} ref={firstField} name="naam" type="text" autoComplete="given-name" required maxLength={80} />
          <label htmlFor={`${id}b`}>{t("Bedrijfsnaam")}</label>
          <input id={`${id}b`} name="bedrijf" type="text" autoComplete="organization" required maxLength={120} />
          <label htmlFor={`${id}l`}>{t("Website, Google of Instagram")}</label>
          <input id={`${id}l`} name="link" type="text" inputMode="url" autoCapitalize="none" required maxLength={300} />
          <label htmlFor={`${id}e`}>{t("E-mailadres")}</label>
          <input id={`${id}e`} name="email" type="email" autoComplete="email" required maxLength={160} />
          <label className="af-check">
            <input type="checkbox" checked={news} onChange={(e) => setNews(e.target.checked)} />
            <span>
              <b>{t("Mag ik je af en toe mailen?")}</b>
              {t("Alleen met een nieuwe kans, een inzicht of een tip die je meteen kunt gebruiken.")}
              <i translate="no" dir="ltr">Karim · Owner / Founder</i>
            </span>
          </label>
          <button type="submit" className="k1-bar af-btn" disabled={state === "busy"}>
            {t("Verstuur aanvraag")}
          </button>
          {state === "error" && (
            <p className="af-error" role="alert" ref={(el) => el?.scrollIntoView({ block: "nearest" })}>
              {t("Versturen lukt nu niet. Probeer het opnieuw of mail info@achieve.nl.")}
            </p>
          )}
          <p className="af-note">
            {t("Gratis en vrijblijvend. We mailen je de audit.")}
            {!AUDIT_LOCALES.includes(locale) && <> {t("Je ontvangt de audit in het Engels.")}</>}{" "}
            <a href={href("Privacy")} target="_blank" rel="noopener">
              {t("Privacyverklaring")}
            </a>
          </p>
        </form>
      ) : (
        <>
          <p className="af-title">{t("Hoe sterk is jouw merkstrategie?")}</p>
          <p className="af-text">{t("Vraag een gratis mini-audit aan. Je krijgt een eerlijke blik op je merk en één verbeterpunt waar je direct mee aan de slag kunt.")}</p>
          <button type="button" className="k1-bar af-btn" onClick={() => setOpen(true)} tabIndex={tab}>
            {t("Vraag je gratis audit aan")}
          </button>
          <a href="https://calendly.com/vrijblijvendgesprek/" target="_blank" rel="noopener" className="feat-link af-link" tabIndex={tab}>
            {t("Of plan een groeigesprek")}
            <svg className="l1-ar" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M5 12h14M13 6l6 6-6 6"></path>
            </svg>
          </a>
        </>
      )}
    </aside>
  );
}
