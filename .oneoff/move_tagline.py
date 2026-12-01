import pathlib
p=pathlib.Path("src/components/layout/Footer.tsx"); s=p.read_text(encoding="utf-8")
# 1. take tagline out of the brand column
ts=s.index('              <span\n                className="foot-tagline"')
te=s.index('              </span>\n',ts)+len('              </span>\n')
s=s[:ts]+s[te:]
# 2. ratings block starts at the top of the brand column
a='              <div style={{ display: "flex", flexDirection: "column", gap: "12px", marginTop: "12px" }}>\n                <span style={{ fontSize: "12px", fontWeight: "600", letterSpacing: "0.1em", textTransform: "uppercase", color: "#B8BFCC" }}>\n                  {t("Wat klanten zeggen")}'
assert s.count(a)==1
s=s.replace(a,a.replace('marginTop: "12px"','marginTop: "0"'))
# 3. wrap the logo in the contact strip and put the tagline under it
ls=s.index('            <span\n              className="foot-logo"')
le=s.index('\n            </span>\n',ls)+len('\n            </span>\n')
logo=s[ls:le]
logo2=''.join('  '+l if l.strip() else l for l in logo.splitlines(True))
wrap=('            <div className="foot-logo-wrap" style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "16px" }}>\n'
 +logo2+
 '              <span\n'
 '                className="foot-tagline"\n'
 '                style={{ fontFamily: "var(--font-display)", fontSize: "18px", fontWeight: "700", fontStyle: "italic", color: "#FAE84E" }}\n'
 '              >\n'
 '                {t("Ambition, delivered.")}\n'
 '              </span>\n'
 '            </div>\n')
s=s[:ls]+wrap+s[le:]
p.write_text(s,encoding="utf-8")
c=pathlib.Path("src/styles/achieve.css"); t=c.read_text()
a="/* Desktop: the ratings and the review card form one group, centred in the free space below the tagline. */\n@media (min-width:1100px){.foot-tagline + div{margin-top:auto !important}.foot-review-wrap{margin-top:0 !important;padding-top:8px !important;margin-bottom:auto}}\n"
assert t.count(a)==1
t=t.replace(a,"/* Desktop: FooterReview places the review card just below the Menu block (inline margin-top). */\n@media (min-width:1100px){.foot-review-wrap{padding-top:0 !important}}\n@media (max-width: 600px){.foot-logo-wrap{margin-left:auto;margin-right:auto}}\n")
c.write_text(t)
