"use client";

import { useState, type FormEvent } from "react";

/** Klaviyo account and lists (Klanten NL / Klanten EN). Both lists use double opt-in. */
const KLAVIYO_COMPANY = "TVzgzw";
const LIST_NL = "WRw8tB";
const LIST_EN = "Sj8hss";

export type NewsletterText = {
  title: string;
  role: string;
  body: string;
  nameLabel: string;
  namePlaceholder: string;
  nameMissing: string;
  label: string;
  placeholder: string;
  button: string;
  note: string;
  done: string;
  invalid: string;
  error: string;
};

type State = "idle" | "busy" | "done" | "noname" | "invalid" | "error";

export function NewsletterSignup({ locale, text }: { locale: string; text: NewsletterText }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [state, setState] = useState<State>("idle");
  const dutch = locale === "nl";
  const failed = state === "noname" || state === "invalid" || state === "error";

  async function submit(e: FormEvent) {
    e.preventDefault();
    const firstName = name.trim();
    const value = email.trim();
    if (!firstName) {
      setState("noname");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
      setState("invalid");
      return;
    }
    setState("busy");
    try {
      const res = await fetch(`https://a.klaviyo.com/client/subscriptions?company_id=${KLAVIYO_COMPANY}`, {
        method: "POST",
        headers: { "Content-Type": "application/vnd.api+json", revision: "2025-01-15" },
        body: JSON.stringify({
          data: {
            type: "subscription",
            attributes: {
              custom_source: "achieve.nl footer",
              profile: {
                data: {
                  type: "profile",
                  attributes: {
                    email: value,
                    first_name: firstName,
                    properties: { taal: dutch ? "Nederlands" : "Engels", bron: "Website footer", websitetaal: locale },
                    subscriptions: { email: { marketing: { consent: "SUBSCRIBED" } } },
                  },
                },
              },
            },
            relationships: { list: { data: { type: "list", id: dutch ? LIST_NL : LIST_EN } } },
          },
        }),
      });
      setState(res.ok ? "done" : "error");
    } catch {
      setState("error");
    }
  }

  function reset() {
    if (failed) setState("idle");
  }

  return (
    <div className="foot-news">
      <div>
        <h2 className="foot-news-title">{text.title}</h2>
        <div className="foot-news-role" translate="no">
          <span dir="ltr">{text.role}</span>
        </div>
        <p className="foot-news-body">{text.body}</p>
      </div>
      <div>
        {state === "done" ? (
          <p className="foot-news-done" role="status">
            {text.done}
          </p>
        ) : (
          <form className="foot-news-form" onSubmit={submit} noValidate>
            <input
              type="text"
              name="given-name"
              autoComplete="given-name"
              required
              value={name}
              onChange={(e) => {
                setName(e.target.value);
                reset();
              }}
              placeholder={text.namePlaceholder}
              aria-label={text.nameLabel}
              aria-invalid={state === "noname" || undefined}
              aria-describedby="foot-news-msg"
            />
            <input
              type="email"
              name="email"
              autoComplete="email"
              required
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                reset();
              }}
              placeholder={text.placeholder}
              aria-label={text.label}
              aria-invalid={state === "invalid" || undefined}
              aria-describedby="foot-news-msg"
            />
            <button type="submit" className="social-btn" disabled={state === "busy"}>
              {text.button}
              <svg
                className="slide-arrow"
                width="14"
                height="14"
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
            </button>
          </form>
        )}
        {state !== "done" && (
          <small id="foot-news-msg" className={failed ? "foot-news-msg is-error" : "foot-news-msg"} role={failed ? "alert" : undefined}>
            {state === "noname" ? text.nameMissing : state === "invalid" ? text.invalid : state === "error" ? text.error : text.note}
          </small>
        )}
      </div>
    </div>
  );
}
