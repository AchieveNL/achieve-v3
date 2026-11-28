import json, sys
def edit(p, pairs):
    s = open(p, encoding="utf-8").read()
    for a, b in pairs:
        if s.count(a) != 1: sys.exit(f"{p}: not found {a[:60]!r}")
        s = s.replace(a, b)
    open(p, "w", encoding="utf-8").write(s)
edit("src/components/services/CROPricing.tsx", [
    ('pm: "per maand, looptijd 3 maanden, ex. btw",', 'pm: "eenmalig, ex. btw",'),
    ('''            <p style={{ margin: "0", fontSize: "17px", lineHeight: "1.65", color: "#3A4150" }}>
              {t("Basic kun je ook")} <strong style={{ color: "#1F246C" }}>{t("eenmalig")}</strong> {t("afnemen, als losse scan van je site.")}
            </p>
''', ''),
    ('per package (Basic 3, Advanced 6, Premium 12 months)', 'per package (Basic one-off, Advanced at least 3, Premium at least 6 months)'),
    ('  ["Basic", "3 maanden"],', '  ["Basic", "eenmalig"],'),
    ('{t(n)} <i>{t("looptijd")} {t(d)}</i>', '{t(n)} <i>{d === "eenmalig" ? t(d) : <>{t("looptijd")} {t(d)}</>}</i>'),
    ('''    ],
    v: [IN, IN, IN],
  },
  {
    when: "Maand 3",''', '''    ],
    v: ["Oplevering", IN, IN],
  },
  {
    when: "Maand 3",'''),
    ('v: ["Laatste maand", IN, IN],', 'v: [OUT, IN, IN],'),
    ('pm: "per maand, looptijd 6 maanden, ex. btw",', 'pm: "per maand, looptijd minimaal 3 maanden, ex. btw",'),
    ('  ["Advanced", "6 maanden"],', '  ["Advanced", "minimaal 3 maanden"],'),
    ('v: [OUT, "Laatste maand", IN],', 'v: [OUT, EXT, IN],'),
    ('pm: "per maand, looptijd 12 maanden, ex. btw",', 'pm: "per maand, looptijd minimaal 6 maanden, ex. btw",'),
    ('  ["Premium", "12 maanden"],', '  ["Premium", "minimaal 6 maanden"],'),
    ('    v: [OUT, EXT, IN],\n  },\n  {\n    when: "Maand 10 t/m 12",', '    v: [OUT, EXT, EXT],\n  },\n  {\n    when: "Maand 10 t/m 12",'),
    ('v: [OUT, EXT, "Laatste maand"],', 'v: [OUT, EXT, EXT],'),
])
edit("src/components/services/DienstCROContent.tsx", [
    ('{t("Vanaf €797")}</strong> {t("per maand, ex. btw")}', '{t("Vanaf €797")}</strong> {t("ex. btw")}'),
])
TR = {
    "eenmalig, ex. btw": ["one-off, excl. VAT", "pago único, sin IVA", "paiement unique, HT", "einmalig, zzgl. MwSt.", "jednorazowo, netto", "tek seferlik, KDV hariç", "لمرة واحدة، غير شامل الضريبة"],
    "per maand, looptijd minimaal 3 maanden, ex. btw": ["per month, minimum 3-month term, excl. VAT", "al mes, duración mínima 3 meses, sin IVA", "par mois, durée minimale 3 mois, HT", "pro Monat, Mindestlaufzeit 3 Monate, zzgl. MwSt.", "miesięcznie, minimalny okres 3 miesiące, netto", "aylık, en az 3 ay süreli, KDV hariç", "شهريًا، لمدة 3 أشهر على الأقل، غير شامل الضريبة"],
    "minimaal 3 maanden": ["minimum 3 months", "mínimo 3 meses", "3 mois minimum", "mindestens 3 Monate", "minimum 3 miesiące", "en az 3 ay", "3 أشهر على الأقل"],
    "per maand, looptijd minimaal 6 maanden, ex. btw": ["per month, minimum 6-month term, excl. VAT", "al mes, duración mínima 6 meses, sin IVA", "par mois, durée minimale 6 mois, HT", "pro Monat, Mindestlaufzeit 6 Monate, zzgl. MwSt.", "miesięcznie, minimalny okres 6 miesięcy, netto", "aylık, en az 6 ay süreli, KDV hariç", "شهريًا، لمدة 6 أشهر على الأقل، غير شامل الضريبة"],
    "minimaal 6 maanden": ["minimum 6 months", "mínimo 6 meses", "6 mois minimum", "mindestens 6 Monate", "minimum 6 miesięcy", "en az 6 ay", "6 أشهر على الأقل"],
    "Oplevering": ["Delivery", "Entrega", "Livraison", "Übergabe", "Oddanie", "Teslim", "التسليم"],
}
for i, l in enumerate(["en", "es", "fr", "de", "pl", "tr", "ar"]):
    for page in ("DienstCRO", "Tarieven"):
        f = f"src/i18n/dict/{l}/{page}.json"
        d = json.load(open(f, encoding="utf-8"))
        for k, v in TR.items():
            d["D"][k] = v[i]
        open(f, "w", encoding="utf-8").write(json.dumps(d, ensure_ascii=False, separators=(",", ":")))
print("basic is now one-off")
