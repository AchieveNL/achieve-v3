/**
 * Cookie consent + Google Tag Manager (GTM-M5FC6Z8).
 * GTM only loads after a visitor accepts cookies ("basic" consent mode), so no tag can set
 * cookies before that. The choice is kept in localStorage for 12 months.
 */
export const GTM_ID = "GTM-M5FC6Z8";
export const CONSENT_KEY = "achieve-consent";
export const CONSENT_MAX_AGE = 365 * 24 * 60 * 60 * 1000;
export type Choice = "granted" | "denied";

/** Inline script for <head>: Consent Mode defaults, and GTM straight away when the visitor already accepted. */
export const consentHeadScript = `
window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}
gtag('consent','default',{ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied',analytics_storage:'denied',functionality_storage:'granted',security_storage:'granted'});
window.achieveLoadGtm=function(){if(window.achieveGtm)return;window.achieveGtm=1;
gtag('consent','update',{ad_storage:'granted',ad_user_data:'granted',ad_personalization:'granted',analytics_storage:'granted'});
dataLayer.push({'gtm.start':new Date().getTime(),event:'gtm.js'});
var s=document.createElement('script');s.async=true;s.src='https://www.googletagmanager.com/gtm.js?id=${GTM_ID}';document.head.appendChild(s);};
try{var c=JSON.parse(localStorage.getItem('${CONSENT_KEY}')||'null');if(c&&c.v==='granted'&&Date.now()-c.t<${CONSENT_MAX_AGE})window.achieveLoadGtm();}catch(e){}
`;

export function readChoice(): Choice | null {
  try {
    const c = JSON.parse(localStorage.getItem(CONSENT_KEY) || "null") as { v: Choice; t: number } | null;
    if (!c || Date.now() - c.t > CONSENT_MAX_AGE) return null;
    return c.v;
  } catch {
    return null;
  }
}

export function saveChoice(v: Choice) {
  try {
    localStorage.setItem(CONSENT_KEY, JSON.stringify({ v, t: Date.now() }));
  } catch {
    /* storage blocked: the banner simply shows again next visit */
  }
}
