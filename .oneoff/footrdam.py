import json, pathlib
p = pathlib.Path("src/components/layout/Footer.tsx"); s = p.read_text(encoding="utf-8")
old = '''                      {t("Marketingtermen")}
                    </a>
                  </li>
'''
assert s.count(old) == 1
s = s.replace(old, old + '''                  <li>
                    <a
                      href={href("MarketingbureauRotterdam")}
                      aria-current={navSection(page) === "MarketingbureauRotterdam" ? "page" : undefined}
                      className="foot-link"
                      style={{ color: "#D5DAE3", textDecoration: "none", padding: "8px 0", display: "inline-block" }}
                    >
                      {t("Marketingbureau Rotterdam")}
                    </a>
                  </li>
''')
p.write_text(s, encoding="utf-8")
L = {"en": "Marketing agency Rotterdam", "de": "Marketingagentur Rotterdam", "fr": "Agence marketing Rotterdam", "es": "Agencia de marketing Rotterdam", "pl": "Agencja marketingowa Rotterdam", "tr": "Pazarlama ajansı Rotterdam", "ar": "وكالة تسويق روتردام"}
for loc, v in L.items():
    f = pathlib.Path(f"src/i18n/dict/{loc}/Main.json"); d = json.loads(f.read_text(encoding="utf-8"))
    d["D"]["Marketingbureau Rotterdam"] = v
    f.write_text(json.dumps(d, ensure_ascii=False, separators=(",", ":")), encoding="utf-8")
print("ok")
