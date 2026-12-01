import pathlib
p=pathlib.Path("src/components/layout/Footer.tsx"); s=p.read_text(encoding="utf-8")
st=s.index('              <div className="foot-social"')
i=s.index('\n              </div>\n',st)+len('\n              </div>\n')
block=s[st:i]; s=s[:st]+s[i:]
block2=''.join('  '+l if l.strip() else l for l in block.splitlines(True))
block2=block2.replace('maxWidth: "300px" }}','maxWidth: "300px", marginTop: "16px" }}',1)
anchor='                </ul>\n              </nav>\n            </div>\n          </div>'
assert s.count(anchor)==1
s=s.replace(anchor,'                </ul>\n'+block2+'              </nav>\n            </div>\n          </div>')
p.write_text(s,encoding="utf-8")
c=pathlib.Path("src/styles/achieve.css"); t=c.read_text()
a=".foot-social + div{margin-top:auto !important}"
assert t.count(a)==1
t=t.replace(a,".foot-tagline + div{margin-top:auto !important}").replace("centred in the free space below the social buttons","centred in the free space below the tagline")
c.write_text(t)
