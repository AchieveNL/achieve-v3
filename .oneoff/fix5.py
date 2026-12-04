import pathlib, re
MAPS = "https://www.google.com/maps/dir/?api=1&destination=Achieve,+Cypresbaan+3,+2908+LT+Capelle+aan+den+IJssel"
def edit(path, pairs=(), regex=None):
    p = pathlib.Path(path); s = p.read_text(encoding="utf-8")
    for old, new in pairs:
        assert s.count(old) == 1, (path, old[:60])
        s = s.replace(old, new)
    if regex:
        pat, rep = regex
        s, n = re.subn(pat, rep, s)
        assert n == 1, (path, n)
    p.write_text(s, encoding="utf-8")

# Footer contact bar
edit("src/components/layout/Footer.tsx", [(
 '<span style={{ fontSize: "18px", fontWeight: "600", color: "#FFFFFF", textDecoration: "none" }}>{t("Cypresbaan 3")}</span>\n                <span style={{ fontSize: "14px", color: "#B8BFCC" }}>{t("2908 LT Capelle aan den IJssel")}</span>',
 f'<a href="{MAPS}" target="_blank" rel="noopener" className="foot-link" style={{{{ fontSize: "18px", fontWeight: "600", color: "#FFFFFF", textDecoration: "none" }}}}>{{t("Cypresbaan 3")}}</a>\n                <a href="{MAPS}" target="_blank" rel="noopener" className="addr-link" style={{{{ fontSize: "14px", color: "#B8BFCC", textDecoration: "none" }}}}>{{t("2908 LT Capelle aan den IJssel")}}</a>')])

# Simple footer
edit("src/components/layout/SimpleFooter.tsx", [(
 '{t("Cypresbaan 3, 2908 LT Capelle aan den IJssel ·")}{" "}',
 f'<a href="{MAPS}" target="_blank" rel="noopener" className="addr-link" style={{{{ color: "inherit", textDecoration: "none" }}}}>{{t("Cypresbaan 3, 2908 LT Capelle aan den IJssel ·")}}</a>{{" "}}')])

# Map cards (Contact, Werken bij, vacatures, Over ons)
card = (r'<span translate="no" style=\{\{ fontSize: "15px", lineHeight: "1.5", color: "#3A4150" \}\}>(\s*)\{"Cypresbaan 3"\}(\s*)<br />(\s*)\{"2908 LT Capelle aan den IJssel"\}(\s*)</span>',
        r'<a href="' + MAPS + r'" target="_blank" rel="noopener" translate="no" className="addr-link" style={{ fontSize: "15px", lineHeight: "1.5", color: "#3A4150", textDecoration: "none" }}>\1{"Cypresbaan 3"}\2<br />\3{"2908 LT Capelle aan den IJssel"}\4</a>')
for f in ["ContactContent", "WerkenBijContent", "VacatureSalesContent", "VacatureContentContent", "OverOnsContent"]:
    edit(f"src/components/pages/{f}.tsx", regex=card)

# Voorwaarden: correspondence address
edit("src/components/pages/VoorwaardenContent.tsx", [(
 '              {t("Cypresbaan 3")}\n              <br />\n              {t("2908 LT, Capelle aan den IJssel")}\n',
 f'              <a href="{MAPS}" target="_blank" rel="noopener" className="addr-link" style={{{{ color: "inherit", textDecoration: "none" }}}}>\n                {{t("Cypresbaan 3")}}\n                <br />\n                {{t("2908 LT, Capelle aan den IJssel")}}\n              </a>\n')])

# Vacancies: location
for f in ["VacatureSalesContent", "VacatureContentContent"]:
    edit(f"src/components/pages/{f}.tsx", [(
     '{t("Cypresbaan 3, Capelle a/d IJssel")}',
     f'<a href="{MAPS}" target="_blank" rel="noopener" className="addr-link" style={{{{ color: "inherit", textDecoration: "none" }}}}>{{t("Cypresbaan 3, Capelle a/d IJssel")}}</a>')])

c = pathlib.Path("src/styles/achieve.css"); cs = c.read_text(encoding="utf-8")
cs = cs.rstrip("\n") + "\n/* Address links to Google Maps (route) */\n.addr-link{transition:color .2s ease}\n.addr-link:hover,.addr-link:focus-visible{text-decoration:underline !important;text-underline-offset:3px}\n"
c.write_text(cs, encoding="utf-8")
print("ok")
c = pathlib.Path("src/styles/achieve.css"); cs = c.read_text(encoding="utf-8")
old = "@media (max-width:899px){.foot-news{grid-template-columns:minmax(0,1fr)}}"
assert cs.count(old) == 1
c.write_text(cs.replace(old, "@media (max-width:1099px){.foot-news{grid-template-columns:minmax(0,1fr)}}"), encoding="utf-8")
print("media ok")
