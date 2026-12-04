import json, pathlib
def edit(path, pairs, count=1):
    p = pathlib.Path(path); s = p.read_text(encoding="utf-8")
    for old, new in pairs:
        assert s.count(old) == count, (path, old[:60], s.count(old)); s = s.replace(old, new)
    p.write_text(s, encoding="utf-8")

# De Limes works in Noord-Holland, not Zuid-Holland
edit("src/components/cases/CaseDeLimesContent.tsx", [("Zuid-Holland", "Noord-Holland")], count=3)
NAMES = {"en": ("South Holland", "North Holland"), "de": ("Südholland", "Nordholland"), "fr": ("Hollande-Méridionale", "Hollande-Septentrionale"),
         "es": ("Holanda Meridional", "Holanda Septentrional"), "pl": ("Holandia Południowa", "Holandia Północna"),
         "tr": ("Güney Hollanda", "Kuzey Hollanda"), "ar": ("جنوب هولندا", "شمال هولندا")}
for loc, (old, new) in NAMES.items():
    f = pathlib.Path(f"src/i18n/dict/{loc}/CaseDeLimes.json"); d = json.loads(f.read_text(encoding="utf-8"))
    n = 0
    for sec in ("D", "A"):
        for k in [k for k in d.get(sec, {}) if "Zuid-Holland" in k]:
            v = d[sec].pop(k); assert old in v, (loc, v[:80])
            d[sec][k.replace("Zuid-Holland", "Noord-Holland")] = v.replace(old, new); n += 1
    assert n == 2, (loc, n)
    f.write_text(json.dumps(d, ensure_ascii=False, separators=(",", ":")), encoding="utf-8")

# Rotterdam page: De Limes is not a regional case
edit("src/components/pages/MarketingbureauRotterdamContent.tsx", [('''  {
    page: "CaseDeLimes",
    img: "de-limes-cover",
    place: "Zuid-Holland",
    name: "Huisartsenposten De Limes",
    text: "Twee wervingsvideo's voor triagisten.",
  },
''', ""), ('<div className="mr-grid">\n            {cases.map', '<div className="mr-grid mr-grid-2">\n            {cases.map')])
edit("src/styles/pages/marketingbureauRotterdam.css", [(".mr-card{", ".mr-grid-2{grid-template-columns:repeat(2,minmax(0,1fr))}\n.mr-card{"), (".mr-case img{display:block;width:100%;height:220px;", ".mr-case img{display:block;width:100%;height:300px;")])
print("ok")
