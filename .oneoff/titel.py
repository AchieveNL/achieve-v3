import json, sys
p = "src/components/services/CROPricing.tsx"
s = open(p, encoding="utf-8").read()
for a, b in [('{t("Jouw eerste")}', '{t("Langere samenwerking,")}'), ('{t("12 maanden.")}', '{t("beter resultaat.")}'), ('/** "Jouw eerste 12 maanden":', '/** "Langere samenwerking, beter resultaat" (month 1-12 timeline):')]:
    if s.count(a) != 1: sys.exit("not found: " + a)
    s = s.replace(a, b)
open(p, "w", encoding="utf-8").write(s)
TR = {
    "Langere samenwerking,": ["Longer partnership,", "Más tiempo juntos,", "Une collaboration plus longue,", "Längere Zusammenarbeit,", "Dłuższa współpraca,", "Daha uzun iş birliği,", "شراكة أطول،"],
    "beter resultaat.": ["better results.", "mejores resultados.", "de meilleurs résultats.", "bessere Ergebnisse.", "lepsze wyniki.", "daha iyi sonuç.", "نتائج أفضل."],
}
for i, l in enumerate(["en", "es", "fr", "de", "pl", "tr", "ar"]):
    for page in ("DienstCRO", "Tarieven"):
        f = f"src/i18n/dict/{l}/{page}.json"
        d = json.load(open(f, encoding="utf-8"))
        for k, v in TR.items():
            d["D"][k] = v[i]
        open(f, "w", encoding="utf-8").write(json.dumps(d, ensure_ascii=False, separators=(",", ":")))
print("title changed")
