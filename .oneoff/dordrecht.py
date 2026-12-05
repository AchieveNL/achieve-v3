"""One-off: route, footer link and footer label for Marketingbureau Dordrecht."""
import json


def edit(path, a, b):
    s = open(path, encoding="utf-8").read()
    assert s.count(a) == 1, (path, s.count(a))
    open(path, "w", encoding="utf-8").write(s.replace(a, b))


a = '  MarketingbureauCapelle: "marketingbureau-capelle-aan-den-ijssel",\n'
edit("src/i18n/config.ts", a, a + '  MarketingbureauDordrecht: "marketingbureau-dordrecht",\n')

p = "src/components/layout/Footer.tsx"
s = open(p, encoding="utf-8").read()
start = '                  <li>\n                    <a\n                      href={href("MarketingbureauCapelle")}'
assert s.count(start) == 1
i = s.index(start)
j = s.index("</li>\n", i) + len("</li>\n")
blk = s[i:j].replace("MarketingbureauCapelle", "MarketingbureauDordrecht").replace("Marketingbureau Capelle", "Marketingbureau Dordrecht")
open(p, "w", encoding="utf-8").write(s[:j] + blk + s[j:])

TR = {
    "en": "Marketing agency Dordrecht",
    "es": "Agencia de marketing Dordrecht",
    "fr": "Agence marketing Dordrecht",
    "de": "Marketingagentur Dordrecht",
    "pl": "Agencja marketingowa Dordrecht",
    "tr": "Pazarlama ajansı Dordrecht",
    "ar": "وكالة تسويق دوردريخت",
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
        if k == "Marketingbureau Capelle":
            D["Marketingbureau Dordrecht"] = value
    assert "Marketingbureau Dordrecht" in D, lang
    data["D"] = D
    open(path, "w", encoding="utf-8").write(dump(data) + end)
print("done")
