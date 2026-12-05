"""One-off: Marketingbureau Capelle. Turns the Rotterdam component into a shared LocalLandingContent and wires up the new route."""
import json
import os
import subprocess


def edit(path, pairs):
    s = open(path, encoding="utf-8").read()
    for a, b in pairs:
        assert s.count(a) == 1, (path, a[:60], s.count(a))
        s = s.replace(a, b)
    open(path, "w", encoding="utf-8").write(s)


def git(*a):
    subprocess.run(["git", *a], check=True)


# 1. Component: Rotterdam -> shared LocalLandingContent
old = "src/components/pages/MarketingbureauRotterdamContent.tsx"
new = "src/components/pages/LocalLandingContent.tsx"
git("mv", old, new)
s = open(new, encoding="utf-8").read()
i = s.index("/** Why a nearby agency")
j = s.index("export function MarketingbureauRotterdamContent")
s = s[:i] + s[j:]
i = s.index('<p className="mr-intro">')
j = s.index("</p>", i)
s = s[:i] + '<p className="mr-intro">{t(data.intro)}' + s[j:]
open(new, "w", encoding="utf-8").write(s)
edit(new, [
    ('import { rotterdamFaq } from "@/data/rotterdam";', 'import type { LocalPage } from "@/data/locations";'),
    ("export function MarketingbureauRotterdamContent() {",
     '/** Local landing page ("Marketingbureau <plaats>"); the text per city lives in data/locations.ts. */\nexport function LocalLandingContent({ data }: { data: LocalPage }) {'),
    ('{t("Marketingbureau voor Rotterdam,")}', "{t(data.h1)}"),
    ('{t("om de hoek.")}', "{t(data.h1Accent)}"),
    ("{reasons.map(", "{data.reasons.map("),
    ('{t("Een greep uit wat we deden voor ondernemers in en rond Rotterdam.")}', "{t(data.casesLead)}"),
    ("{cases.map(", "{data.cases.map("),
    ('{t("Rotterdam.")}', "{t(data.faqAccent)}"),
    ("{rotterdamFaq.map(", "{data.faq.map("),
])

# 2. CSS rename, old data file out
git("mv", "src/styles/pages/marketingbureauRotterdam.css", "src/styles/pages/localLanding.css")
edit("src/styles/pages/localLanding.css", [(
    "/* Marketingbureau Rotterdam (MarketingbureauRotterdamContent.tsx) */",
    "/* Local landing pages: Marketingbureau Rotterdam, Capelle (LocalLandingContent.tsx) */")])
git("rm", "-q", "src/data/rotterdam.ts")

# 3. Rotterdam page now uses the shared page
cap = open("src/app/[locale]/marketingbureau-capelle-aan-den-ijssel/page.tsx", encoding="utf-8").read()
open("src/app/[locale]/marketingbureau-rotterdam/page.tsx", "w", encoding="utf-8").write(cap.replace("capelle", "rotterdam"))

# 4. Route
a = '  MarketingbureauRotterdam: "marketingbureau-rotterdam",\n'
edit("src/i18n/config.ts", [(a, a + '  MarketingbureauCapelle: "marketingbureau-capelle-aan-den-ijssel",\n')])

# 5. Footer link under Over Achieve, after Rotterdam
p = "src/components/layout/Footer.tsx"
s = open(p, encoding="utf-8").read()
start = '                  <li>\n                    <a\n                      href={href("MarketingbureauRotterdam")}'
assert s.count(start) == 1
i = s.index(start)
j = s.index("</li>\n", i) + len("</li>\n")
blk = s[i:j].replace("MarketingbureauRotterdam", "MarketingbureauCapelle").replace("Marketingbureau Rotterdam", "Marketingbureau Capelle")
open(p, "w", encoding="utf-8").write(s[:j] + blk + s[j:])

# 6. Footer label in Main.json (7 languages)
TR = {
    "en": "Marketing agency Capelle",
    "es": "Agencia de marketing Capelle",
    "fr": "Agence marketing Capelle",
    "de": "Marketingagentur Capelle",
    "pl": "Agencja marketingowa Capelle",
    "tr": "Pazarlama ajansı Capelle",
    "ar": "وكالة تسويق كابيله",
}
dump = lambda x: json.dumps(x, ensure_ascii=False, separators=(",", ":"))
for lang, value in TR.items():
    path = f"src/i18n/dict/{lang}/Main.json"
    raw = open(path, encoding="utf-8").read()
    data = json.loads(raw)
    end = "\n" if raw.endswith("\n") else ""
    assert dump(data) + end == raw, lang
    D = {}
    for k, v in data["D"].items():
        D[k] = v
        if k == "Marketingbureau Rotterdam":
            D["Marketingbureau Capelle"] = value
    assert "Marketingbureau Capelle" in D, lang
    data["D"] = D
    open(path, "w", encoding="utf-8").write(dump(data) + end)
print("done")
