/** Klaviyo account and lists (Klanten NL / Klanten EN). Both lists use double opt-in, so new subscribers first get a confirmation email. */
const KLAVIYO_COMPANY = "TVzgzw";
const LIST_NL = "WRw8tB";
const LIST_EN = "Sj8hss";

/**
 * Subscribe someone to Karim's emails via Klaviyo's public client API (no secret key).
 * Dutch pages go to the Dutch list, all other languages to the English list.
 * klantstatus is left alone on purpose, so an existing client keeps their status.
 */
export async function subscribeToMails({
  email,
  firstName,
  locale,
  source,
}: {
  email: string;
  firstName?: string;
  locale: string;
  source: string;
}): Promise<boolean> {
  const dutch = locale === "nl";
  try {
    const res = await fetch(`https://a.klaviyo.com/client/subscriptions?company_id=${KLAVIYO_COMPANY}`, {
      method: "POST",
      headers: { "Content-Type": "application/vnd.api+json", revision: "2025-01-15" },
      body: JSON.stringify({
        data: {
          type: "subscription",
          attributes: {
            custom_source: `achieve.nl ${source}`,
            profile: {
              data: {
                type: "profile",
                attributes: {
                  email: email.trim(),
                  ...(firstName?.trim() ? { first_name: firstName.trim() } : {}),
                  properties: { taal: dutch ? "Nederlands" : "Engels", bron: source, websitetaal: locale },
                  subscriptions: { email: { marketing: { consent: "SUBSCRIBED" } } },
                },
              },
            },
          },
          relationships: { list: { data: { type: "list", id: dutch ? LIST_NL : LIST_EN } } },
        },
      }),
    });
    return res.ok;
  } catch {
    return false;
  }
}

/**
 * Keep a mini-audit request in Klaviyo: creates or updates the profile and logs "Mini-audit aangevraagd".
 * No list and no marketing consent here; subscribeToMails does that, only for people who tick the box.
 * klantstatus is left alone on purpose.
 */
export async function saveAuditRequest({
  email,
  firstName,
  company,
  link,
  locale,
  source,
}: {
  email: string;
  firstName: string;
  company: string;
  link: string;
  locale: string;
  source: string;
}): Promise<boolean> {
  try {
    const res = await fetch(`https://a.klaviyo.com/client/events?company_id=${KLAVIYO_COMPANY}`, {
      method: "POST",
      headers: { "Content-Type": "application/vnd.api+json", revision: "2025-01-15" },
      body: JSON.stringify({
        data: {
          type: "event",
          attributes: {
            properties: { bedrijf: company, link, websitetaal: locale, bron: source },
            metric: { data: { type: "metric", attributes: { name: "Mini-audit aangevraagd" } } },
            profile: {
              data: {
                type: "profile",
                attributes: {
                  email,
                  first_name: firstName,
                  organization: company,
                  properties: { taal: locale === "nl" ? "Nederlands" : "Engels", websitetaal: locale, mini_audit_link: link },
                },
              },
            },
          },
        },
      }),
    });
    return res.ok;
  } catch {
    return false;
  }
}
