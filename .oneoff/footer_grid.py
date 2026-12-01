import pathlib, re
p=pathlib.Path("src/components/layout/Footer.tsx"); s=p.read_text(encoding="utf-8")
# 1. drop tagline (keep the logo wrapper)
ts=s.index('              <span\n                className="foot-tagline"')
te=s.index('              </span>\n',ts)+len('              </span>\n')
s=s[:ts]+s[te:]
# 2. cut the brand column out
bs=s.index('            <div className="foot-brand"')
be=s.index('\n            </div>\n',bs)+len('\n            </div>\n')
brand=s[bs:be]
s=s[:bs]+s[be:]
inner=brand[brand.index('\n')+1:brand.rindex('            </div>\n')]
inner=inner.replace('gap: "12px", marginTop: "0" }}','gap: "12px", marginTop: "16px" }}',1)
inner=inner.replace('<div className="foot-review-wrap" style={{ marginTop: "auto", paddingTop: "24px" }}>','<div className="foot-review-wrap" style={{ marginTop: "4px" }}>',1)
assert 'marginTop: "16px"' in inner and 'marginTop: "4px"' in inner
# 3. put it under Contact in the Menu column
ms=s.index('aria-label={ta("Menu")}')
cls=s.rindex('className="foot-col"',0,ms)
s=s[:cls]+'className="foot-col foot-menu"'+s[cls+len('className="foot-col"'):]
ms=s.index('aria-label={ta("Menu")}')
anchor='                </ul>\n              </nav>\n'
ai=s.index(anchor,ms)
s=s[:ai]+'                </ul>\n'+inner+'              </nav>\n'+s[ai+len(anchor):]
p.write_text(s,encoding="utf-8")
c=pathlib.Path("src/styles/achieve.css"); t=c.read_text()
for a,b in [
 (".foot-brand{flex:0 1 216px !important}\nfooter div:has(> .foot-brand){column-gap:32px !important}\n",""),
 ("grid-template-columns:minmax(0,194fr) minmax(0,280fr) minmax(0,280fr) minmax(0,198fr) !important","grid-template-columns:repeat(4,minmax(0,1fr)) !important"),
 (".foot-col.foot-about{display:flex !important}.foot-col.foot-about>ul{align-self:stretch}",".foot-col:is(.foot-about,.foot-menu){display:flex !important}.foot-col:is(.foot-about,.foot-menu)>ul{align-self:stretch}"),
]:
  assert t.count(a)==1,a; t=t.replace(a,b)
t=re.sub(r"/\* Desktop: the Menu column's divider stops above.*?\n@media \(min-width:1100px\)\{footer \.foot-cols>\.foot-col:first-child\{[^\n]*\n","",t)
t=t.replace("/* Desktop: FooterReview places the review card just below the Menu block (inline margin-top). */\n@media (min-width:1100px){.foot-review-wrap{padding-top:0 !important}}\n","")
assert "foot-line-cut" not in t and "foot-review-wrap" not in t
c.write_text(t)
