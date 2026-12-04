"use client";

import { useEffect, useState } from "react";
import { useTr } from "@/i18n/I18nProvider";
import { readChoice, saveChoice, type Choice } from "@/lib/consent";

declare global {
  interface Window {
    achieveLoadGtm?: () => void;
  }
}

/** Event that reopens the banner, fired by the "Cookie-instellingen" link in the footer. */
export const OPEN_COOKIES = "achieve:cookies";

export function CookieBanner() {
  const { t, href } = useTr();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!readChoice()) setOpen(true);
    const reopen = () => setOpen(true);
    window.addEventListener(OPEN_COOKIES, reopen);
    return () => window.removeEventListener(OPEN_COOKIES, reopen);
  }, []);

  const choose = (v: Choice) => {
    const before = readChoice();
    saveChoice(v);
    setOpen(false);
    if (v === "granted") window.achieveLoadGtm?.();
    // Withdrawing consent after GTM has loaded: reload so no tag keeps running.
    else if (before === "granted") window.location.reload();
  };

  if (!open) return null;
  return (
    <div className="ck-banner" role="dialog" aria-labelledby="ck-title" aria-describedby="ck-text">
      <p id="ck-title" className="ck-title">
        {t("Cookies, even kort.")}
      </p>
      <p id="ck-text" className="ck-text">
        {t("We gebruiken cookies om te meten hoe onze site gebruikt wordt en om onze advertenties te verbeteren. Dat doen we alleen als jij akkoord gaat.")}{" "}
        <a href={href("Privacy")}>{t("Lees meer")}</a>
      </p>
      <div className="ck-btns">
        <button type="button" className="ck-btn ck-yes" onClick={() => choose("granted")}>
          {t("Accepteren")}
        </button>
        <button type="button" className="ck-btn ck-no" onClick={() => choose("denied")}>
          {t("Weigeren")}
        </button>
      </div>
    </div>
  );
}

/** Footer link that reopens the banner. */
export function CookieSettingsLink({ className, style }: { className?: string; style?: React.CSSProperties }) {
  const { t } = useTr();
  return (
    <button type="button" className={className} style={style} onClick={() => window.dispatchEvent(new Event(OPEN_COOKIES))}>
      {t("Cookie-instellingen")}
    </button>
  );
}
