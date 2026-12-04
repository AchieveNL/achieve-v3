import json, pathlib, re, shutil
def edit(path, pairs):
    p = pathlib.Path(path); s = p.read_text(encoding="utf-8")
    for old, new in pairs:
        assert s.count(old) == 1, (path, old[:60]); s = s.replace(old, new)
    p.write_text(s, encoding="utf-8")

# 1. Decoration on the right of the hero
edit("src/components/pages/MarketingtermenContent.tsx", [
("const LETTERS = ", '''/** Two example cards floating on the right of the hero (decoration only). */
const DECO = [
  { term: "ROAS (return on ad spend)", short: "ROAS", cls: "mt-f1" },
  { term: "CTA (call-to-action)", short: "CTA", cls: "mt-f2" },
];
const LETTERS = '''),
('''        <div className="mt-wrap">
          <span className="mt-eyebrow">''', '''        <div className="mt-wrap">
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
          <span className="mt-eyebrow">'''),
])
edit("src/styles/pages/marketingtermen.css", [
(".mt-hero{background:#1F246C;color:#FFFFFF;padding:88px 40px 56px}", ".mt-hero{background:#1F246C;color:#FFFFFF;padding:88px 40px 56px;overflow:hidden}"),
(".mt-hero .mt-wrap{display:flex;flex-direction:column;gap:24px}", """.mt-hero .mt-wrap{position:relative;display:flex;flex-direction:column;gap:24px}
.mt-hero .mt-wrap>*:not(.mt-deco){position:relative;z-index:1}
.mt-deco{position:absolute;right:0;top:-24px;width:520px;height:360px;pointer-events:none}
.mt-ring{position:absolute;border-radius:50%;border:2px dashed rgba(255,255,255,.14)}
.mt-dot{position:absolute;width:8px;height:8px;border-radius:50%}
.mt-float{position:absolute;width:300px;box-sizing:border-box;background:#FFFFFF;border-radius:20px;padding:20px 22px;box-shadow:0 2px 4px rgba(0,0,0,.08),0 24px 48px rgba(10,12,50,.35);display:flex;flex-direction:column;gap:10px;align-items:flex-start}
.mt-float b{font-family:var(--font-display);font-size:28px;line-height:1;color:#1F246C;letter-spacing:-.02em}
.mt-float p{margin:0;font-size:14px;line-height:1.55;color:#3A4150}
.mt-f1{right:20px;top:0;transform:rotate(4deg)}
.mt-f2{right:250px;top:165px;transform:rotate(-5deg);background:#FAE84E}
.mt-float .mt-lbl{white-space:nowrap}
.mt-f2 p{color:#1F246C}
.mt-f2 .mt-lbl{background:#FFFFFF}"""),
("@media (max-width:1000px){.mt-grid", "@media (max-width:1359px){.mt-deco{display:none}}\n@media (max-width:1000px){.mt-grid"),
])

# 2. Translated explanations into Marketingtermen.json (keyed by the Dutch text)
src = pathlib.Path("src/data/marketingtermen.ts").read_text(encoding="utf-8")
rows = [json.loads('{"term":' + m.group(1) + ',"uitleg":' + m.group(2) + "}") for m in re.finditer(r'\{ term: ("(?:[^"\\]|\\.)*"), uitleg: ("(?:[^"\\]|\\.)*")', src)]
assert len(rows) == 215, len(rows)
for loc in ["en", "es", "fr", "de", "pl", "tr", "ar"]:
    tr = json.loads(pathlib.Path(f".oneoff/mt/{loc}.json").read_text(encoding="utf-8"))
    f = pathlib.Path(f"src/i18n/dict/{loc}/Marketingtermen.json"); d = json.loads(f.read_text(encoding="utf-8"))
    for r in rows:
        d["D"][r["uitleg"]] = tr[r["term"]]
    f.write_text(json.dumps(d, ensure_ascii=False, separators=(",", ":")), encoding="utf-8")
shutil.rmtree(".oneoff/mt")
print("ok")
