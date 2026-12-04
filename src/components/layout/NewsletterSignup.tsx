"use client";

import { useId, useState, type FormEvent } from "react";
import { subscribeToMails } from "@/lib/klaviyo";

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

export function NewsletterSignup({
  locale,
  text,
  variant = "footer",
  source = "Website footer",
}: {
  locale: string;
  text: NewsletterText;
  variant?: "footer" | "card";
  source?: string;
}) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [state, setState] = useState<State>("idle");
  const msgId = useId();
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
    const ok = await subscribeToMails({ email: value, firstName, locale, source });
    setState(ok ? "done" : "error");
  }

  function reset() {
    if (failed) setState("idle");
  }

  return (
    <div className={variant === "card" ? "foot-news foot-news--card" : "foot-news"}>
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
              aria-describedby={msgId}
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
              aria-describedby={msgId}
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
          <small id={msgId} className={failed ? "foot-news-msg is-error" : "foot-news-msg"} role={failed ? "alert" : undefined}>
            {state === "noname" ? text.nameMissing : state === "invalid" ? text.invalid : state === "error" ? text.error : text.note}
          </small>
        )}
      </div>
    </div>
  );
}
