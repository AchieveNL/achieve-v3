import { Fragment, type ReactNode } from "react";
import type { PageId } from "./config";
import "@/styles/autolink.css";

/** Internal links: service names in running text link to their page. Longest names first, so "Social Media Advertising" wins over shorter overlaps. */
const TERMS: [string, PageId][] = [
  ["Conversion Rate Optimization", "DienstCRO"],
  ["Search Engine Advertising", "DienstSEA"],
  ["Social Media Advertising", "DienstSMA"],
  ["Social Media Management", "DienstSMM"],
  ["AI-native advertising", "DienstAIA"],
  ["Web Development", "DienstWebDevelopment"],
  ["Email Marketing", "DienstEmailMarketing"],
  ["Video Marketing", "DienstVideoMarketing"],
  ["Brand Strategy", "DienstStrategy"],
  ["UGC Marketing", "DienstUGCMarketing"],
  ["Brand Book", "DienstBrandBook"],
];
const RE = new RegExp(`\\b(${TERMS.map(([w]) => w.replace(/-/g, "\\-")).join("|")})\\b`, "gi");

/**
 * Turns service names in a sentence into links (each name once per sentence, never to the page you are on).
 * Short texts (labels, buttons) are left alone.
 */
export function linkify(s: string, page: PageId, href: (p: PageId) => string): ReactNode {
  if (typeof s !== "string" || s.length < 40) return s;
  const seen = new Set<PageId>();
  const out: ReactNode[] = [];
  let last = 0;
  for (const m of s.matchAll(RE)) {
    const hit = TERMS.find(([w]) => w.toLowerCase() === m[0].toLowerCase());
    if (!hit || hit[1] === page || seen.has(hit[1])) continue;
    seen.add(hit[1]);
    out.push(
      s.slice(last, m.index),
      <a key={m.index} href={href(hit[1])} className="auto-link">
        {m[0]}
      </a>,
    );
    last = m.index! + m[0].length;
  }
  if (!out.length) return s;
  out.push(s.slice(last));
  return <Fragment>{out}</Fragment>;
}
